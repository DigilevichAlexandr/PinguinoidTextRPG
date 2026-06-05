import { test, expect } from '@playwright/test'

test.beforeEach(async ({ page }) => {
  await page.goto('/')
  await page.evaluate(() => {
    localStorage.clear()
  })
  await page.reload()
})

test('стартовый экран и три режима', async ({ page }) => {
  await expect(page.getByRole('heading', { name: 'Пингвиноид' })).toBeVisible()
  await expect(page.getByTestId('start-new-game')).toBeVisible()
  await expect(page.getByTestId('start-new-farm')).toBeVisible()
  await expect(page.getByTestId('start-new-business')).toBeVisible()
})

test('основная игра: сюжет и город', async ({ page }) => {
  await page.getByTestId('start-new-game').click()
  const scene = page.getByTestId('scene-view')
  await expect(scene).toBeVisible()
  await expect(scene.getByText('Пингвиноид открывает глаза')).toBeVisible()

  await page.getByTestId('choice-ch1-go-union').click()
  await expect(scene.getByRole('heading', { name: 'База Союза Мусорщиков' })).toBeVisible()

  await page.getByTestId('tab-explore').click()
  await expect(page.getByTestId('location-view')).toBeVisible()

  await page.getByTestId('tab-story').click()
  await expect(page.getByTestId('scene-view')).toBeVisible()
  await expect(scene.getByRole('heading', { name: 'База Союза Мусорщиков' })).toBeVisible()
})

test('бататная ферма открывается и возвращает в меню', async ({ page }) => {
  await page.getByTestId('start-new-farm').click()
  await expect(page.getByTestId('farm-screen')).toBeVisible()
  await expect(page.getByText('Бататная ферма')).toBeVisible()

  await page.getByRole('button', { name: '← В меню' }).click()
  await expect(page.getByTestId('start-new-game')).toBeVisible()
})

test('бизнес-симулятор открывается', async ({ page }) => {
  await page.getByTestId('start-new-business').click()
  await expect(page.getByTestId('business-screen')).toBeVisible()
  await expect(page.getByText('Бизнес-симулятор')).toBeVisible()
})

test('диалог персонажа возвращает в город', async ({ page }) => {
  await page.getByTestId('start-new-game').click()
  await page.getByTestId('choice-ch1-go-union').click()
  await page.getByTestId('choice-ch1-join').click()

  await page.getByTestId('tab-characters').click()
  await page.getByTestId('character-card-young-dima').click()
  await page.getByTestId('character-scene-young-dima').click()

  await expect(page.getByText('Доверие Димы')).toBeVisible()
  await page.getByTestId('choice-dima-promise').click()

  await expect(page.getByTestId('location-view')).toBeVisible()
  await expect(page.getByTestId('scene-view')).not.toBeVisible()

  await page.getByTestId('tab-story').click()
  await expect(
    page.getByTestId('scene-view').getByRole('heading', { name: 'Первая смена' }),
  ).toBeVisible()
})
