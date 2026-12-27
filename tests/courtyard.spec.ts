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
    await expect(scene).toHaveAttribute('aria-label', 'Lastshore courtyard facing North')
    await page.context().setOffline(true)
    const captures: Buffer[] = []

    for (const [heading, observation] of views) {
      await expect(page.locator('strong')).toHaveText(heading)
      await expect(page.locator('p')).toHaveText(observation)
      await expect(page.locator('h1')).toHaveText('Lastshore · Courtyard')
      for (const part of ['#scene', 'section', 'footer', 'p'])
        await expect(page.locator(part)).toBeInViewport({ ratio: 1 })
      await expect(scene).toHaveJSProperty('width', heading === 'East' ? 1510 : 1512)
      await expect(scene).toHaveJSProperty('height', heading === 'East' ? 1041 : 1040)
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

test('rapid offline turns update the painting and observation in the same event', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('strong')).toHaveText('North')
  await page.context().setOffline(true)

  const mismatches = await page.evaluate((views) => {
    const scene = document.querySelector<HTMLCanvasElement>('#scene')!
    const sample = document.createElement('canvas')
    sample.width = 32
    sample.height = 24
    const context = sample.getContext('2d')!
    function snapshot() {
      context.clearRect(0, 0, sample.width, sample.height)
      context.drawImage(scene, 0, 0, sample.width, sample.height)
      return sample.toDataURL()
    }

    const paintings: string[] = [snapshot()]
    const errors: number[] = []
    let index = 0
    for (let i = 0; i < 64; i++) {
      const right = i % 16 < 8
      window.dispatchEvent(new KeyboardEvent('keydown', { key: right ? 'ArrowRight' : 'ArrowLeft' }))
      index = (index + (right ? 1 : 3)) % 4
      const [heading, observation] = views[index]
      const pixels = snapshot()
      paintings[index] ??= pixels
      if (
        paintings[index] !== pixels ||
        document.querySelector('strong')!.textContent !== heading ||
        document.querySelector('p')!.textContent !== observation
      ) errors.push(i)
    }
    return { errors, distinct: new Set(paintings).size }
  }, views)
  expect(mismatches).toEqual({ errors: [], distinct: 4 })
})
