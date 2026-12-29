---
name: review-pr
description: >
  Perform a structured code review of current branch or PR changes against project standards.
  Use when asked to review a PR, diff, or current changes before merging.
  Використовуй для code review гілки, PR або поточних змін перед мерджем.
  Тригери: review pr, code review, перевір зміни, рев'ю коду, рев'ю гілки.
allowed-tools: Bash(git diff *), Bash(git log *), Bash(npm run lint), Bash(npm test), Bash(npx tsc *), Read, Grep
---

## Code Review

### 1. Збери контекст

- !`git diff main...HEAD --stat` — список змінених файлів відносно `main`
- !`git diff main...HEAD` — детальний diff змін у гілці
- За потреби подивись історію комітів гілки через `git log main..HEAD --oneline`

### 2. Перевір проєктний чекліст

Прочитай `checklist.md` (поруч із цим скілом або в корені проєкту) і звіряй зміни з кожним пунктом під час аналізу.

### 3. Автоматичні перевірки

Запусти перевірки та зафіксуй результат (якщо є помилки — обов'язково вкажи файл і номер рядка):

- `npx tsc --noEmit`
- `npm run lint`
- `npm test`

### 4. Ручний аналіз по категоріях

- 🔴 **Блокери** — баги, проблеми безпеки, зламаний API, критичні порушення правил із `checklist.md` (наприклад, `any` або відсутні ключі перекладів)
- 🟡 **Покращення** — порушення конвенцій, складна логіка, дублювання, неповні assertions у тестах
- 🟢 **Нітпіки** — стиль, неймінг, дрібні покращення (необов'язково виправляти)

### 5. Підсумок

Оціни готовність змін у форматі:

`✅ APPROVE` / `🔄 NEEDS CHANGES` / `❌ REJECT`

Коротко підсумуй ключові знахідки та статус автоматичних перевірок.
