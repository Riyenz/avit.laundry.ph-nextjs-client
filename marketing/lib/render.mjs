/// Renders a marketing post's frames to PNG.
///
///   node marketing/lib/render.mjs opening-promo
///   node marketing/lib/render.mjs --all
///
/// Frames come from posts/<slug>/frames.json. Each frame names an HTML file, which
/// resolves from the post's own folder first and falls back to lib/templates/ — so a
/// post only carries markup that is genuinely bespoke.
///
/// Output lands in marketing/output/<slug>/ and is gitignored. Captures of the running
/// site live there too, and frames reference them by bare filename.

import { existsSync, mkdirSync, readFileSync, readdirSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { chromium } from '@playwright/test'

const here = dirname(fileURLToPath(import.meta.url))
const marketingDir = resolve(here, '..')
const postsDir = join(marketingDir, 'posts')
const templatesDir = join(here, 'templates')
const outputRoot = join(marketingDir, 'output')

const DEFAULT_SIZE = { width: 1080, height: 1080 }
const DEVICE_SCALE_FACTOR = 2

function readConfig(slug) {
  const configPath = join(postsDir, slug, 'frames.json')

  if (!existsSync(configPath)) {
    throw new Error(`No frames.json in marketing/posts/${slug}`)
  }

  return JSON.parse(readFileSync(configPath, 'utf8'))
}

function resolveFrameHtml(slug, name) {
  const local = join(postsDir, slug, name)
  if (existsSync(local)) return local

  const shared = join(templatesDir, name)
  if (existsSync(shared)) return shared

  throw new Error(`Frame "${name}" is in neither posts/${slug}/ nor lib/templates/`)
}

function buildChips(chips) {
  return chips
    .map(function (chip) {
      const isPlain = typeof chip === 'string'
      const label = isPlain ? chip : chip.label
      const isHot = isPlain ? false : Boolean(chip.hot)
      return `<div class="chip${isHot ? ' hot' : ''}">${label}</div>`
    })
    .join('')
}

/// Bare filenames referenced by frames resolve against the output folder, which is
/// where site captures are kept.
function collectCaptures(outDir) {
  if (!existsSync(outDir)) return {}

  const captures = {}

  for (const file of readdirSync(outDir)) {
    if (/\.(png|jpe?g|webp)$/i.test(file)) {
      captures[file] = pathToFileURL(join(outDir, file)).href
    }
  }

  return captures
}

function applyFrame({ slots, chips, vars, captures, light }) {
  for (const [name, value] of Object.entries(vars)) {
    document.documentElement.style.setProperty(name, value)
  }

  /// The night shells hardcode the white lockups, which vanish on Cloud Lilac.
  /// Both marks ship a colour twin under the same name minus the _WHITE suffix.
  if (light) {
    document.body.classList.add('light')

    for (const image of document.querySelectorAll('img')) {
      const source = image.getAttribute('src') ?? ''
      if (source.includes('_WHITE')) {
        image.setAttribute('src', source.replace('_WHITE', ''))
      }
    }
  }

  if (chips) {
    const host = document.querySelector('[data-slot="chips"]')
    if (host) host.innerHTML = chips
  }

  for (const [name, value] of Object.entries(slots)) {
    const element = document.querySelector(`[data-slot="${name}"]`)
    if (!element) continue

    if (element.tagName === 'IMG') {
      element.setAttribute('src', captures[value] ?? value)
    }
    else {
      element.innerHTML = value
    }
  }

  for (const image of document.querySelectorAll('img')) {
    const source = image.getAttribute('src') ?? ''
    const file = source.split('/').pop()

    if (!source.startsWith('file://') && captures[file]) {
      image.setAttribute('src', captures[file])
    }
  }
}

async function renderPost(browser, slug) {
  const config = readConfig(slug)
  const size = { ...DEFAULT_SIZE, ...config.size }
  const outDir = join(outputRoot, slug)

  mkdirSync(outDir, { recursive: true })

  const captures = collectCaptures(outDir)
  const context = await browser.newContext({
    deviceScaleFactor: DEVICE_SCALE_FACTOR,
    viewport: size
  })
  const page = await context.newPage()

  try {
    for (const frame of config.frames) {
      await page.goto(pathToFileURL(resolveFrameHtml(slug, frame.html)).href)

      await page.evaluate(applyFrame, {
        captures,
        chips: frame.chips ? buildChips(frame.chips) : null,
        light: Boolean(frame.light),
        slots: frame.slots ?? {},
        vars: {
          '--canvas-w': `${size.width}px`,
          '--canvas-h': `${size.height}px`,
          ...config.vars,
          ...frame.vars
        }
      })

      await page.waitForFunction(function () {
        return Array.from(document.images).every(function (image) { return image.complete })
      })
      await page.evaluate(function () { return document.fonts.ready })
      await page.waitForTimeout(300)

      await page.screenshot({ path: join(outDir, frame.out) })
      console.log('  ✓', frame.out)
    }
  }
  finally {
    await context.close()
  }
}

const args = process.argv.slice(2)

const slugs = args.includes('--all')
  ? readdirSync(postsDir).filter(function (entry) {
      return existsSync(join(postsDir, entry, 'frames.json'))
    })
  : args.filter(function (arg) { return !arg.startsWith('--') })

if (slugs.length === 0) {
  console.error('Usage: node marketing/lib/render.mjs <slug> [<slug>...] | --all')
  process.exit(1)
}

const browser = await chromium.launch()

try {
  for (const slug of slugs) {
    console.log(slug)
    await renderPost(browser, slug)
  }
}
finally {
  await browser.close()
}

console.log('\nDone →', outputRoot)
