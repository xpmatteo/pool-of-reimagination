import { expect, test } from '@playwright/test'

for (const viewport of [
  { width: 1440, height: 900 },
  { width: 1280, height: 720 },
]) {
  test(`walk the causeway offline at ${viewport.width}px`, async ({ page }) => {
    await page.setViewportSize(viewport)
    await page.goto('/')
    await expect(page.locator('strong')).toHaveText('North')
    await page.context().setOffline(true)
    const scene = page.locator('#scene')
    const note = page.locator('p')
    const press = async (...keys: string[]) => {
      for (const key of keys) await page.keyboard.press('Arrow' + key)
    }
    const gate = await scene.screenshot()
    await page.keyboard.down('ArrowUp')
    await page.keyboard.down('ArrowUp')
    await page.keyboard.up('ArrowUp')
    await expect(note).toContainText('A broken column')
    const north = await scene.screenshot()
    expect(north.equals(gate)).toBe(false)
    await press('Up')
    await expect(note).toContainText('rope fibres')
    await press('Up')
    const bend = await scene.screenshot()
    await press('Up')
    await expect(note).toContainText('cannot')
    expect((await scene.screenshot()).equals(bend)).toBe(true)
    await press('Right')
    await expect(note).toContainText('stair lies ahead')
    const tower = await scene.screenshot()
    await press('Up', 'Up')
    await expect(page.locator('h1')).toHaveText('Watchtower · Stair')
    await expect(note).toBeInViewport({ ratio: 1 })
    expect((await scene.screenshot()).equals(tower)).toBe(false)
    await press('Right', 'Right', 'Up', 'Up', 'Left')
    await expect(page.locator('strong')).toHaveText('South')
    await expect(note).toContainText('A broken column')
    expect((await scene.screenshot()).equals(north)).toBe(false)
    await press('Up', 'Up', 'Up', 'Right', 'Right')
    await expect(page.locator('h1')).toHaveText('Lastshore · Courtyard')
    expect((await scene.screenshot()).equals(gate)).toBe(true)

    // Look west down the parallel lane. The partition conceals the column.
    await press('Up', 'Right', 'Up', 'Up', 'Left', 'Up', 'Left')
    await expect(note).not.toContainText('column')
    await press('Up')
    await expect(note).toContainText('wall')
    await press('Down')
    await expect(note).toContainText('kelp')
  })
}
