import { expect, test } from '@playwright/test'

const views = [
  ['North', 'Salt clings to the gates above your head.'],
  ['East', 'A wet thumbprint marks the last jar.'],
  ['South', 'Someone has left fresh water for the dead.'],
  ['West', 'A bell sounds beyond the reef.'],
]

for (const viewport of [
  { width: 1440, height: 900 },
  { width: 1280, height: 720 },
]) {
  test(`turn in place at ${viewport.width}px`, async ({ page }) => {
    await page.setViewportSize(viewport)
    await page.goto('/')
    await page.evaluate(() => document.fonts.ready)
    const scene = page.locator('#scene')
    const captures: Buffer[] = []

    for (const [heading, observation] of views) {
      await expect(page.locator('strong')).toHaveText(heading)
      await expect(page.locator('p')).toHaveText(observation)
      await expect(page.locator('h1')).toHaveText('Lastshore · Courtyard')
      for (const part of ['#scene', 'section', 'footer', 'p'])
        await expect(page.locator(part)).toBeInViewport({ ratio: 1 })
      await expect(scene).toHaveJSProperty('width', heading === 'North' ? 1512 : 360)
      await expect(scene).toHaveJSProperty('height', heading === 'North' ? 1040 : 248)
      const capture = await scene.screenshot()
      expect(captures.some((previous) => previous.equals(capture))).toBe(false)
      captures.push(capture)
      await page.keyboard.down('ArrowRight')
      await page.keyboard.down('ArrowRight') // repeat while held
      await page.keyboard.up('ArrowRight')
    }
    expect((await scene.screenshot()).equals(captures[0])).toBe(true)
    for (const i of [3, 2, 1, 0]) {
      await page.keyboard.press('ArrowLeft')
      await expect(page.locator('strong')).toHaveText(views[i][0])
      expect((await scene.screenshot()).equals(captures[i])).toBe(true)
    }
    expect(await page.evaluate(() => document.documentElement.scrollHeight)).toBe(viewport.height)
  })
}
