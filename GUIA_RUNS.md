# Guía para Generar Runs Fallidos y Exitosos

## Run Exitoso ✅

El código actual ya genera un run exitoso. Para verificarlo:

```bash
npm run lint
npm run build
npm test
```

Todos los comandos deben completarse sin errores.

## Generar Run Fallido por Linting ❌

Para generar un fallo de linting, agrega un error de estilo en `src/passwordValidator.js`:

### Opción 1: Variable no usada
Agrega esta línea al inicio de cualquier función:
```javascript
const unusedVariable = 'test';
```

### Opción 2: Usar == en lugar de ===
Cambia alguna comparación de `===` a `==`:
```javascript
// Línea 71 - cambiar de:
if (score <= 1) {
// a:
if (score == 1) {
```

### Opción 3: Quitar punto y coma
Elimina un punto y coma al final de cualquier línea:
```javascript
// Línea 14 - cambiar de:
return password.length >= minLength;
// a:
return password.length >= minLength
```

Luego ejecuta:
```bash
npm run lint
```

Debería fallar con el error de ESLint.

## Generar Run Fallido por Tests ❌

Para generar un fallo en tests, modifica la lógica en `src/passwordValidator.js`:

### Opción 1: Cambiar lógica de hasMinLength
```javascript

return password.length >= minLength;

return password.length > minLength; 
```

### Opción 2: Cambiar regex de mayúsculas
```javascript

return /[A-Z]/.test(password);

return /[a-z]/.test(password);  
```

Luego ejecuta:
```bash
npm test
```

Debería fallar con tests que no pasan.

## Generar Run Fallido por Cobertura ❌

Para generar un fallo de cobertura, comenta varios tests en `tests/passwordValidator.test.js`:



Debería fallar con mensaje de cobertura insuficiente (menos del 80%).

## Restaurar Código Original

Después de generar los runs fallidos, simplemente deshaz los cambios usando git:

```bash
git checkout src/passwordValidator.js
git checkout tests/passwordValidator.test.js
```

O restaura manualmente los archivos a su estado original.

## Capturar Logs

Para capturar los logs de cada run:

### En GitHub Actions:
1. Ve a la pestaña "Actions" en tu repositorio
2. Selecciona el workflow run
3. Haz clic en el job "quality"
4. Captura pantalla de cada paso (especialmente los que fallan)

### Localmente:
```bash

npm run lint > logs/lint-output.txt 2>&1
npm run build > logs/build-output.txt 2>&1
npm test > logs/test-output.txt 2>&1
```

### Con act (local):
```bash
act push -W .github/workflows/ci-quality.yml > logs/act-run.txt 2>&1
```

## Ejemplos de Logs

### Log Exitoso:
```
✓ Checkout
✓ Setup Node.js
✓ Install dependencies
✓ Lint
✓ Build
✓ Test with coverage
  PASS tests/passwordValidator.test.js
  Test Suites: 1 passed, 1 total
  Tests:       26 passed, 26 total
  Coverage:    100% Stmts, 98.14% Branch, 100% Funcs, 100% Lines
✓ Upload coverage report
```

### Log Fallido (Lint):
```
✓ Checkout
✓ Setup Node.js
✓ Install dependencies
✗ Lint
  src/passwordValidator.js
    7:9  error  'unusedVariable' is assigned a value but never used  no-unused-vars
  ✖ 1 problem (1 error, 0 warnings)
  Error: Process completed with exit code 1
⊘ Build (skipped)
⊘ Test with coverage (skipped)
⊘ Upload coverage report (skipped)
```

### Log Fallido (Test):
```
✓ Checkout
✓ Setup Node.js
✓ Install dependencies
✓ Lint
✓ Build
✗ Test with coverage
  FAIL tests/passwordValidator.test.js
    ● Password Validator › hasMinLength › returns true for password with minimum length
      expect(received).toBe(expected)
      Expected: true
      Received: false
  Error: Process completed with exit code 1
⊘ Upload coverage report (skipped)
```

### Log Fallido (Cobertura):
```
✓ Checkout
✓ Setup Node.js
✓ Install dependencies
✓ Lint
✓ Build
✗ Test with coverage
  PASS tests/passwordValidator.test.js
  -------------------|---------|----------|---------|---------|
  File               | % Stmts | % Branch | % Funcs | % Lines |
  -------------------|---------|----------|---------|---------|
  passwordValidator.js|   65.21 |    50.00 |   71.42 |   65.21 |
  -------------------|---------|----------|---------|---------|
  Jest: Coverage threshold for statements (80%) not met: 65.21%
  Error: Process completed with exit code 1
⊘ Upload coverage report (skipped)
```
