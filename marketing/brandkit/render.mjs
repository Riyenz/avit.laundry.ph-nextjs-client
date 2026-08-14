/// Renders brandkit.html to a print-ready PDF plus one PNG preview per page.
///
///   npm run brandkit:render
///
/// Output lands in marketing/output/brandkit/ and is gitignored — commit the
/// source (brandkit.html), not the renders. Needs a Chromium binary:
/// npx playwright install chromium.

import { mkdirSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { chromium } from '@playwright/test'

const here = dirname(fileURLToPath(import.meta.url))
const htmlUrl = pathToFileURL(join(here, 'brandkit.html')).href
const outDir = resolve(here, '../output/brandkit')

mkdirSync(outDir, { recursive: true })

const browser = await chromium.launch()
const page = await browser.newPage({ deviceScaleFactor: 2 })

try {
  await page.goto(htmlUrl, { waitUntil: 'networkidle' })
  await page.waitForFunction(function () {
    return Array.from(document.images).every(function (image) { return image.complete })
  })
  await page.evaluate(function () { return document.fonts.ready })
  await page.waitForTimeout(400)

  await page.pdf({
    path: join(outDir, 'AVIT-Laundry-Brand-Kit.pdf'),
    width: '210mm',
    height: '297mm',
    printBackground: true,
    preferCSSPageSize: true
  })

  /// Previews come from the screenshot renderer, which is more forgiving than the
  /// PDF one — always check the PDF itself before shipping.
  const pages = await page.$$('.page')
  for (let i = 0; i < pages.length; i += 1) {
    await pages[i].screenshot({ path: join(outDir, `preview-${String(i + 1).padStart(2, '0')}.png`) })
  }

  console.log(`Wrote AVIT-Laundry-Brand-Kit.pdf + ${pages.length} previews →`, outDir)
}
finally {
  await browser.close()
}
