# Пингвиноид

Текстовая RPG о безработном антропоморфном пингвине в вымышленном Морозинске.

## Стек

- React + TypeScript
- Vite
- Tailwind CSS
- LocalStorage для сохранений

## Играть онлайн

**https://digilevichalexandr.github.io/PinguinoidTextRPG/**

## Запуск локально

```bash
npm install
npm run dev
```

## Сборка

```bash
npm run build
```

## Тесты

```bash
npm run test          # проверка данных и логики
npm run test:all      # сборка + проверка данных
npm run test:e2e      # UI-тесты Playwright (нужен Chromium)
npm run test:full     # всё вместе
```

Первый запуск E2E:

```bash
npx playwright install chromium
```

## Архитектура

```
src/
├── components/
│   ├── audio/         # Фоновая музыка
│   ├── game/          # UI игрового процесса
│   └── screens/       # Экраны (старт, игра)
├── constants/         # Начальные значения, лимиты статов
├── data/
│   ├── chapters/      # Главы с массивом сцен (TypeScript)
│   └── scenes/        # Реестр всех сцен
├── hooks/             # Логика состояния игры
├── services/          # LocalStorage
├── types/             # TypeScript-типы
└── utils/             # Применение эффектов к статам
```

## Глава 1

«Пингвиноид выходит на охоту за работой» — 39 связанных сцен. Старт: пробуждение в квартире. Ветки: почта, «Работа.лед», холодильник, звонок Гусиноиду, Центр занятости.

## Расширение сюжета

1. Создайте `src/data/chapters/chapter2.ts` с объектом `Chapter`
2. Подключите в `src/data/chapters/index.ts`
3. Свяжите сцены через `nextSceneId` в выборах
