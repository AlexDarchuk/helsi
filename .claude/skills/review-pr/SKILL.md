---
name: review-pr
description: >
  Perform a structured code review of current branch or PR changes against project standards.
  Use when asked to review a PR, diff, or current changes before merging.
  Використовуй для code review гілки, PR або поточних змін перед мерджем.
  Тригери: review pr, code review, перевір зміни, рев'ю коду, рев'ю гілки.
allowed-tools: Bash(git diff *), Bash(git log *), Bash(git status *), Bash(npm run lint), Bash(npm test), Bash(npx tsc *), Read, Grep
---

## Code Review

### 1. Збери контекст

- Закомічені зміни гілки відносно `main`:
  !`git diff main...HEAD --stat`
- Незакомічені зміни (порожньо, якщо їх немає):
  !`git status --short`
- Детальний diff комітів отримай командою `git diff main...HEAD` (якщо файлів багато — читай частинами через `git diff main...HEAD -- <path>`).
- Якщо є незакомічені зміни, включи їх у рев'ю: `git diff HEAD` для відстежуваних файлів, а нові файли (`??`) прочитай напряму. У підсумку зазнач, що саме ще не закомічено.
- За потреби подивись історію комітів гілки через `git log main..HEAD --oneline`

### 2. Перевір проєктний чекліст

Прочитай `checklist.md` (поруч із цим скілом) і звіряй зміни з кожним пунктом під час аналізу.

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
