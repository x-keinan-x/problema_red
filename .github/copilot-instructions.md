# 🤖 GitHub Copilot Instructions

## 🧠 Purpose

These are the review guidelines for GitHub Copilot when analyzing pull requests in this repository.
Copilot should automatically **add PR comments** when it detects any of the following issues or patterns.

This repository is a **Next.js** project.
These conventions ensure consistency, maintainability, and clarity across all feature and use-case implementations.

---

## 🚨 Review Rules

### 1. File Name vs. Function Name Mismatch

- **Rule:** If a file defines a main function or default export, the name of that function **must match** the file name (excluding extension).
- **Example:**

  ```ts
  // ❌ file: calculate-total.ts
  export function sumTotal() { ... }

  // ✅ file: calculate-total.ts
  export function calculateTotal() { ... }
  ```

### 2. Duplicate function definitions

- **Rule:** Detect if the same (or nearly identical) code blocks appear in multiple files.

### 3. Barrel file export order

- **Rule:** In any `index.ts` (barrel file), all exports must be ordered alphabetically.
- **Example:**

  ```ts
  // ❌ file: index.ts
  export * from './zebra'
  export * from './apple'

  // ✅ file: index.ts
  export * from './apple'
  export * from './zebra'
  ```

### 4. Multiple unnecessary loops

- **Rule:** If multiple array loops are chained when they could be merged (e.g. .map().filter().map()), comment to suggest combining them for better performance.
- **Example:**

  ```ts
  // ❌ file: index.ts
  const result = array
    .map((item) => item.value)
    .filter((value) => value > 10)
    .map((value) => value * 2)

  // ✅ file: index.ts
  const result = []
  for (const item of array) {
    if (item.value > 10) {
      result.push(item.value * 2)
    }
  }
  ```

### 5. Variable names in camelCase

- **Rule:** Variable names should be in camelCase.
- **Example:**

  ```ts
  // ❌ file: index.ts
  const MY_VARIABLE = 'hello'
  const myvariable = 'hello'
  const my_variable = 'hello'

  // ✅ file: index.ts
  const myVariable = 'hello'
  ```

### 6. Class names in PascalCase

- **Rule:** Class names should be in PascalCase.
- **Example:**

  ```ts
  // ❌ file: index.ts
  class myClass { ... }
  class my_class { ... }

  // ✅ file: index.ts
  class MyClass { ... }
  ```

### 7. Constant names in UPPER_CASE

- **Rule:** Constant names should be in UPPER_CASE.
- **Example:**

  ```ts
  // ❌ file: index.ts
  const my_constant = 'hello'
  const myConstant = 'hello'

  // ✅ file: index.ts
  const MY_CONSTANT = 'hello'
  ```

### 8. Magic numbers

- **Rule:** Avoid using magic numbers. Use constants instead.
- **Example:**

  ```ts
  // ❌ file: index.ts
  const area = 10 * 2

  // ✅ file: index.ts
  const area = DEFAULT_WIDTH * DEFAULT_HEIGHT
  ```

### 9. File names in kebab-case

- **Rule:** File names should be in kebab-case.
- **Example:**

  ```ts
  // ❌
  ;(userController.ts, user_controller.ts)

  // ✅
  user - controller.ts
  ```

### 10. Migration file names in snake_case

- **Rule:** Migration file (.sql) names should be in snake_case.
- **Example:**

  ```ts
  // ❌
  20250707151418_unique-client-contact-email.sql

  // ✅
  20250707151418_unique_client_contact_email.sql
  ```

### 11. Use Case file convention

- **Rule:** Use Case files should be in use-cases/ directory and have the suffix .use-case.ts.
- **Example:**

  ```ts
  // ❌
  migrate-historic-data.ts

  // ✅
  use-cases/migrate-historic-data.use-case.ts
  ```

### 12. Unused functions

- **Rule:** If a new function/method is added to the project but is not used in any file of the PR, comment to suggest removing it.

### 13. Empty files

- **Rule:** If a file is empty, comment to suggest removing it.
