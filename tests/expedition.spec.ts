import { test, expect } from '@playwright/test'

for (const viewport of [{ width: 1440, height: 900 }, { width: 1280, height: 720 }]) {
  test(`explore with six adventurers at ${viewport.width}px`, async ({ page }) => {
    await page.setViewportSize(viewport)
    await page.goto('/')
    await expect(page.locator('strong')).toHaveText('North')
    await page.evaluate(() => document.fonts.ready)
    await page.context().setOffline(true)
    const capture = async (label: string) => {
      if (process.env.EVIDENCE)
        await page.screenshot({ path: `docs/evidence/lastshore/${viewport.width}-${label}.png` })
    }
    const click = (name: string) => page.getByRole('button', { name, exact: true }).click()
    await click('Roll six adventurers')
    const members = page.locator('.member')
    await expect(members).toHaveCount(6)
    await expect(members.last()).toBeInViewport({ ratio: 1 })
    await capture('gate')
    for (let i = 0; i < 6; i++) {
      await members.nth(i).click()
      await expect(page.locator('#origin')).toContainText('Roll ' + (i + 1))
      await expect(page.locator('tbody tr')).toHaveCount(7)
      await expect(page.locator('#skills')).toBeInViewport({ ratio: 1 })
      await click('Done')
    }
    const face = () => members.first().locator('.face').evaluate(el => getComputedStyle(el).backgroundPosition)
    const first = await face()
    await members.first().click()
    const strength = page.locator('tbody tr').first()
    await expect(strength.locator('td')).toHaveText(['1 1 1 3', '5'])
    await expect(strength.locator('s')).toHaveText(['1'])
    const intelligence = page.locator('tbody tr').filter({ hasText: 'INT' })
    await expect(intelligence.locator('td')).toHaveText(['6 + 4 6 5', '17'])
    await expect(intelligence.locator('s')).toHaveText(['4'])
    await click('Search 45%')
    await expect(page.locator('#results')).toHaveText('Search 45% · rolled 79 · Failure')
    await capture('sheet')
    await page.locator('#name').fill('Ana')
    await click('Move down')
    await click('Done')
    await expect(members.nth(1)).toContainText('Ana')
    await expect(members.nth(1).locator('.face')).toHaveCSS('background-position', first)
    expect(await face()).not.toBe(first)
    const press = async (...keys: string[]) => {
      for (const key of keys) await page.keyboard.press('Arrow' + key)
    }
    await press('Up')
    await capture('far')
    await click('Map')
    const squares = page.locator('.square')
    await expect(squares).toHaveCount(2)
    await expect(page.locator('.gate')).toHaveCount(2)
    const note = page.locator('#note')
    await note.fill('Rope')
    await press('Right', 'Up')
    await expect(page.locator('strong')).toHaveText('North')
    await expect(squares).toHaveCount(2)
    await note.blur()
    await press('Right', 'Left', 'Up')
    await expect(note).toHaveValue('')
    await press('Down')
    await expect(note).toHaveValue('Rope')
    await note.fill('Cord')
    await note.blur()
    await press('Down', 'Up')
    await expect(note).toHaveValue('Cord')
    await click('Erase note')
    await expect(note).toHaveValue('')
    await expect(squares).toHaveCount(3)
    await click('Close map')
    await press('Up')
    await capture('near')
    await press('Up', 'Right', 'Up', 'Up')
    await click('Map')
    await expect(squares).toHaveCount(6)
    await expect(page.locator('[aria-current]')).toContainText('▤▶')
    await note.fill('Stairs below the tower')
    await note.blur()
    await capture('map')
    if (process.env.EVIDENCE && viewport.width === 1440) {
      await page.evaluate(() => {
        const lineup = document.createElement('div')
        lineup.id = 'lineup'
        lineup.style.cssText = 'display:flex;width:fit-content;position:fixed;top:0;left:0;z-index:5'
        const faces = document.querySelectorAll<HTMLElement>('.member .face')
        for (const index of [4,2,1,5,0,3]) {
          const clone = faces[index].cloneNode() as HTMLElement
          clone.style.width = getComputedStyle(faces[index]).width
          lineup.append(clone)
        }
        document.body.append(lineup)
      })
      await page.locator('#lineup').screenshot({ path: 'docs/evidence/lastshore/lineup.png' })
    }
  })
}

test('recruit one at a time', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('strong')).toHaveText('North')
  await page.getByRole('button', { name: 'Roll one' }).click()
  await expect(page.locator('.member')).toHaveCount(1)
  for (let i = 1; i < 6; i++) await page.getByText('+ Roll one').click()
  await expect(page.locator('.member')).toHaveText(['Taru','Iska','Neri','Belan','Ossa','Ketu'])
})
