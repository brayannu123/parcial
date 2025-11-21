# Parcial — CI/CD con Calidad en Node.js

## Descripción del Proyecto

Este proyecto implementa un **Validador de Contraseñas** en JavaScript con un pipeline completo de CI/CD que incluye linting, pruebas automatizadas y análisis de cobertura de código.

El validador de contraseñas permite:
- Validar longitud mínima de contraseñas
- Verificar presencia de letras mayúsculas
- Verificar presencia de números
- Verificar presencia de caracteres especiales
- Calcular la fortaleza de una contraseña
- Validar contraseñas con opciones personalizables

## Requisitos

- Node.js 18+ y npm
- Docker instalado y corriendo
- `act` (nektos/act) para ejecutar GitHub Actions localmente

## Instalación

```bash
npm install
```

## Scripts Disponibles

- `npm run lint` — Ejecuta ESLint sobre el repositorio
- `npm run build` — Compila `src` a `dist` con Babel
- `npm test` — Ejecuta Jest con cobertura y umbral global (80%)

## Pipeline en GitHub Actions

### Configuración del Workflow

- **Archivo:** `.github/workflows/ci-quality.yml`
- **Disparadores:** `push` y `pull_request` en todas las ramas
- **Pasos del pipeline:**
  1. **Checkout** — Descarga el código del repositorio
  2. **Setup Node.js** — Configura Node.js v20 con caché de npm
  3. **Install dependencies** — Instala dependencias con `npm ci`
  4. **Lint** — Ejecuta ESLint para verificar calidad de código
  5. **Build** — Compila el código con Babel
  6. **Test with coverage** — Ejecuta pruebas con Jest y genera reporte de cobertura
  7. **Upload coverage report** — Sube el reporte de cobertura como artefacto

### Condiciones de Fallo

El pipeline falla si:
- **Linter** encuentra errores de estilo o calidad
- **Pruebas** unitarias fallan
- **Cobertura** global es menor al 80% (configurada en `jest.config.js`)

## Ejecutar Localmente con `act`

### ¿Qué es act?

`act` es una herramienta que permite ejecutar GitHub Actions localmente usando Docker. Esto permite:
- Probar workflows antes de hacer push
- Depurar problemas de CI/CD localmente
- Ahorrar tiempo y recursos de GitHub Actions

### Requisitos para act

- Docker instalado y corriendo
- `act` instalado (ver [nektos/act](https://github.com/nektos/act))

### Instalación de act

**Windows (con Chocolatey):**
```bash
choco install act-cli
```

**macOS (con Homebrew):**
```bash
brew install act
```

**Linux:**
```bash
curl https://raw.githubusercontent.com/nektos/act/master/install.sh | sudo bash
```

### Comandos para ejecutar el workflow

Desde la raíz del repositorio:

```bash

act push -W .github/workflows/ci-quality.yml


act pull_request -W .github/workflows/ci-quality.yml


act push -W .github/workflows/ci-quality.yml -P ubuntu-latest=catthehacker/ubuntu:act-latest
```

## Cobertura y Umbral

- **Umbral global:** 80% para branches, functions, lines y statements
- **Configuración:** Definida en `jest.config.js`
- **Reportes generados:**
  - `coverage/` — Directorio con reportes en múltiples formatos
  - `text` — Salida en consola
  - `lcov` — Para herramientas de análisis
  - `json-summary` — Resumen en JSON

### Ver reporte de cobertura

Después de ejecutar `npm test`, puedes ver el reporte HTML:

```bash

```

## Solución de Problemas en Windows

Si PowerShell bloquea la ejecución de scripts npm, usa:

```powershell
& "C:\\Program Files\\nodejs\\npm.cmd" run lint
& "C:\\Program Files\\nodejs\\npm.cmd" run build
& "C:\\Program Files\\nodejs\\npm.cmd" test
```

O cambia la política de ejecución (como administrador):

```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

## Estructura del Proyecto

```
.
├── .github/
│   └── workflows/
│       └── ci-quality.yml    # Configuración del pipeline CI/CD
├── src/
│   └── passwordValidator.js  # Código fuente del validador
├── tests/
│   └── passwordValidator.test.js  # Pruebas unitarias
├── coverage/                 # Reportes de cobertura (generado)
├── dist/                     # Código compilado (generado)
├── eslint.config.js          # Configuración de ESLint
├── babel.config.js           # Configuración de Babel
├── jest.config.js            # Configuración de Jest
├── package.json              # Dependencias y scripts
├── README.md                 # Este archivo
└── RESPUESTAS.md             # Respuestas al parcial
```

## Tecnologías Utilizadas

- **Node.js** — Runtime de JavaScript
- **Jest** — Framework de pruebas
- **ESLint** — Linter para JavaScript
- **Babel** — Transpilador de JavaScript
- **GitHub Actions** — CI/CD
- **nektos/act** — Ejecución local de GitHub Actions

## Autor

Proyecto desarrollado para el Parcial de Calidad de Software Avanzado