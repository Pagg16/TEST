# README — Тестовое задание: Paywall + Онбординг

## 📌 Описание

Мобильное приложение с онбордингом, экраном подписки (Paywall) и основным контентом.
Реализовано на **React Native** с использованием:

- Навигации: `@react-navigation/native-stack`
- Управления состоянием: React Context (`SubscriptionContext`)
- Сохранения состояния подписки: `AsyncStorage`

Приложение минималистичное, с имитацией покупки подписки и сохранением выбора пользователя.

---

## 🏗 Архитектура

- **Состояние подписки**
  Управляется через контекст `SubscriptionContext`, хранится в `AsyncStorage`.
  Поддерживается тип подписки (`month` / `year`) для переиспользования.

- **Навигация**
  Стековая навигация через `createNativeStackNavigator`.
  Стартовый экран — `RedirectAuthorization`, который проверяет состояние подписки:
  - Подписан → сразу `HomeScreen`
  - Не подписан → онбординг → paywall

- **UI/UX**
  - Минималистичный интерфейс
  - Карточки подписки с визуальным выделением и галочкой
  - Анимация загрузки через `ActivityIndicator`
  - Логика выбора и сохранения подписки

---

## 📂 Структура проекта

```
/src
├── features/
│   ├── home/                      # HomeScreen.tsx
│   ├── onboarding/                # OnboardingScreen.tsx + redirectAuthorization.tsx
│   └── paywall/                   # PaywallScreen.tsx + SubscriptionCard.tsx, ContinueButton.tsx
├── shared/
│   ├── context/                   # SubscriptionContext.tsx
│   ├── storage/                   # subscriptionStorage.ts
│   └── ui/                        # Button.tsx, Spacer.tsx, GoToHomeButton.tsx
├── navigation/
│   └── RootNavigator.tsx          # Конфигурация навигации
├── types/
│   └── subscription.ts            # Типы подписки
└── constants/
    └── routes.ts                  # Маршруты приложения

App.tsx                              # Корневой компонент с провайдером подписки
```

---

## ✅ Реализованный функционал

1. **Онбординг** — 2 экрана с текстом/иллюстрацией и кнопкой «Продолжить».
2. **Paywall** — выбор подписки (месяц/год), визуальная галочка на выбранной, кнопка «Продолжить» эмулирует покупку.
3. **Главный экран** — список премиум-контента.
4. **Сохранение состояния** — подписка и выбранный план сохраняются, при повторном запуске сразу открывается главный экран.
5. **Загрузочный экран** — `ActivityIndicator` при проверке состояния подписки.

---

## 🤖 Использование нейросетей

В процессе разработки активно использовались LLM/AI:

- Генерация шаблонного кода (`SubscriptionContext`, `RootNavigator`, типы)
- Рефакторинг кода и переиспользуемых компонентов (`Button`, `Spacer`, `SubscriptionCard`)
- Проверка и исправление ошибок типизации, логики навигации и состояния
- Автогенерация README и структуры проекта для ускорения работы

---

## 🔧 Что можно улучшить (при большем времени)

- Анимации переходов и микроинтеракции
- Вынести логику подписки в отдельные хуки (`useSubscriptionLogic`)
- Реальный In-App Purchase через `react-native-iap`
- Unit и E2E тесты (Jest + Detox)
- Локализация и поддержка нескольких языков
- Поддержка темной темы (Dark Mode)

---

## 🚀 Скрипты запуска

```json
"start": "expo start --localhost",
"reset-project": "node ./scripts/reset-project.js",
"android": "expo start --android",
"ios": "expo start --ios",
"web": "expo start --web",
"lint": "expo lint"
```
