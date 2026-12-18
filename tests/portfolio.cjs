const assert = require('node:assert/strict')
const { readdirSync, existsSync } = require('node:fs')
const { resolve } = require('node:path')
const { pathToFileURL } = require('node:url')
const { webkit } = require('playwright-core')

async function run() {
  const browser = await webkit.launch()
  try {
    const page = await browser.newPage()
    const errors = []
    page.on('pageerror', error => errors.push(error.message))
    const ids = {}
    const links = []
    for (const file of readdirSync('.').filter(name => name.endsWith('.html'))) {
      await page.goto(pathToFileURL(resolve(file)).href)
      await page.evaluate(() => document.fonts.ready)
      const names = await page.locator('[id]').evaluateAll(nodes => nodes.map(n => n.id))
      ids[file] = new Set(names)
      assert.equal(names.length, ids[file].size, file)
      assert.equal(await page.locator('h1').count(), 1)
      const targets = await page.evaluate(() => Array.from(document.querySelectorAll('[href],[src],[poster]'))
        .flatMap(node => ['href','src','poster'].map(key => node.getAttribute(key))).filter(Boolean))
      for (const target of targets) {
        if (/^(https?:|mailto:)/.test(target)) continue
        const [path, hash] = target.replace(/^\/Wong-Coding-Portfolio\//, '').split('#')
        const dest = path || (target.startsWith('#') ? file : 'index.html')
        assert.ok(existsSync(dest), target)
        if (hash) links.push([dest,hash])
      }
      if (file === '404.html') continue // Absolute GitHub Pages paths require hosting.
      for (const width of [320,390,768,1024,1440]) {
        await page.setViewportSize({width,height:900})
        assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), file+' '+width)
        if (file !== 'index.html') continue
        assert.equal(await page.locator('.featured video').count(),3)
        assert.equal(await page.locator('video').count(),8)
        assert.ok(await page.locator('video').evaluateAll(nodes => nodes.every(v => v.paused && v.controls && !v.autoplay)))
        if (process.env.PREVIEW) await page.screenshot({path:'/tmp/wong-'+width+'.png'})
      }
      if (file === 'index.html') {
        for (const summary of await page.locator('summary').all()) await summary.click()
        assert.equal(await page.locator('details[open]').count(),3)
        await page.locator('video source').first().dispatchEvent('error')
        assert.equal(await page.locator('.card-media img').count(),1)
      }
    }
    for (const [dest,hash] of links) assert.ok(ids[dest]?.has(hash),dest+'#'+hash)
    assert.deepEqual(errors,[])
    console.log('Passed local links, page structure, responsive layouts, project details and demo fallback')
  } finally {
    await browser.close()
  }
}
run().catch(error => { console.error(error); process.exitCode = 1 })
