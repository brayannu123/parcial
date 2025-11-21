# RESPUESTAS — Parcial de Calidad de Software Avanzado

## Parte 1 – Estrategia

### 1. Diferencia entre CI y CD

**CI (Continuous Integration - Integración Continua):**
- Es la práctica de integrar cambios de código frecuentemente en un repositorio compartido
- Cada integración se verifica automáticamente mediante build y pruebas automatizadas
- Permite detectar errores rápidamente y mejorar la calidad del código
- Incluye: compilación, pruebas unitarias, análisis estático de código (linting), y reportes de cobertura

**CD (Continuous Delivery/Deployment - Entrega/Despliegue Continuo):**
- **Continuous Delivery:** Extensión de CI que asegura que el código esté siempre listo para ser desplegado a producción
- **Continuous Deployment:** Va un paso más allá, desplegando automáticamente cada cambio que pasa las pruebas a producción
- Automatiza el proceso de release y despliegue
- Incluye: despliegue a ambientes de staging/producción, rollback automático, monitoreo

**Diferencia clave:** CI se enfoca en la integración y validación del código, mientras que CD se enfoca en la entrega y despliegue automático del software.

### 2. Lenguaje, Linter y Herramienta de Cobertura

**Lenguaje seleccionado:** JavaScript (Node.js)

**Justificación:**
- Ampliamente usado en desarrollo web moderno
- Ecosistema rico de herramientas de testing y CI/CD
- Fácil integración con GitHub Actions
- Sintaxis accesible y rápida iteración

**Linter:** ESLint v9.39.1

**Justificación:**
- Estándar de facto para JavaScript
- Altamente configurable y extensible
- Detecta errores de sintaxis, problemas de estilo y malas prácticas
- Integración nativa con la mayoría de editores y CI/CD
- Comunidad activa y reglas actualizadas constantemente

**Herramienta de cobertura:** Jest (con coverage integrado)

**Justificación:**
- Framework de testing completo con cobertura incluida
- No requiere configuración adicional para cobertura básica
- Genera reportes en múltiples formatos (text, lcov, json, html)
- Excelente rendimiento con ejecución paralela de tests
- Ampliamente adoptado en la comunidad JavaScript

### 3. Umbral Mínimo de Cobertura

**Umbral seleccionado:** 80%

**Justificación:**
- **Balance entre calidad y practicidad:** 80% es un umbral que garantiza que la mayoría del código está probado sin ser excesivamente restrictivo
- **Industria estándar:** Muchas empresas y proyectos open-source usan 70-80% como mínimo
- **Cobertura de casos críticos:** Con 80% se asegura que las funcionalidades principales y casos de uso están cubiertos
- **Flexibilidad:** Permite código auxiliar o de configuración sin pruebas exhaustivas
- **Mejora continua:** Es un objetivo alcanzable que puede incrementarse gradualmente

**Aplicación en el proyecto:**
- Configurado en `jest.config.js` con umbrales para:
  - Branches: 80%
  - Functions: 80%
  - Lines: 80%
  - Statements: 80%

---

## Parte 2 – Workflow CI/CD

El workflow está implementado en `.github/workflows/ci-quality.yml` con las siguientes características:

### Disparadores
```yaml
on:
  push:
    branches: ["**"]
  pull_request:
    branches: ["**"]
```
Se activa en todos los push y pull requests a cualquier rama.

### Pasos del Pipeline

1. **Checkout:** Descarga el código del repositorio
2. **Setup Node.js:** Configura Node.js v20 con caché de npm para optimizar instalación
3. **Install dependencies:** Ejecuta `npm ci` para instalación limpia y reproducible
4. **Lint:** Ejecuta `npm run lint` para validar calidad de código
5. **Build:** Ejecuta `npm run build` para compilar con Babel
6. **Test with coverage:** Ejecuta `npm test` que incluye validación de umbral de cobertura
7. **Upload coverage report:** Sube el reporte lcov como artefacto (solo si todo es exitoso)

### Comportamiento ante Fallos

- Si **cualquier paso falla**, el workflow se detiene inmediatamente
- GitHub Actions marca el run como fallido (❌)
- No se ejecutan los pasos subsecuentes
- El artefacto de cobertura solo se sube si todos los pasos anteriores son exitosos

---

## Parte 3 – Uso de nektos/act

### ¿Qué es act?

`act` es una herramienta de línea de comandos que permite ejecutar GitHub Actions workflows localmente usando contenedores Docker. Simula el entorno de GitHub Actions en tu máquina local.

### Ventajas de usar act

- **Desarrollo rápido:** Prueba workflows sin hacer push al repositorio
- **Ahorro de recursos:** No consume minutos de GitHub Actions
- **Debugging:** Facilita la depuración de problemas en el pipeline
- **Privacidad:** Ejecuta workflows con datos sensibles localmente
- **Iteración rápida:** Ciclo de feedback inmediato

### Requisitos

1. **Docker:** act usa Docker para crear contenedores que simulan los runners de GitHub
   - Docker Desktop (Windows/Mac)
   - Docker Engine (Linux)
   - Docker debe estar corriendo antes de ejecutar act

2. **act instalado:**
   - Windows: `choco install act-cli`
   - macOS: `brew install act`
   - Linux: `curl https://raw.githubusercontent.com/nektos/act/master/install.sh | sudo bash`

### Comandos para ejecutar el workflow localmente

**Ejecutar workflow en evento push:**
```bash
act push -W .github/workflows/ci-quality.yml
```

**Ejecutar workflow en evento pull_request:**
```bash
act pull_request -W .github/workflows/ci-quality.yml
```

**Especificar imagen de Docker (recomendado):**
```bash
act push -W .github/workflows/ci-quality.yml -P ubuntu-latest=catthehacker/ubuntu:act-latest
```

**Modo verbose para debugging:**
```bash
act push -W .github/workflows/ci-quality.yml -v
```

### Limitaciones de act

- Algunas actions específicas de GitHub pueden no funcionar
- Secretos deben configurarse manualmente con `-s`
- Puede haber diferencias menores con el entorno real de GitHub Actions

---

## Parte 4 – Validación y Logs

### Cómo identificar fallos en los logs

#### 1. Fallos de Linter

**Indicadores en logs:**
- Mensaje de error de ESLint con ubicación exacta del problema
- Código de salida no-cero del comando `npm run lint`
- Formato típico: `archivo.js:línea:columna - error/warning - descripción`

**Ejemplo:**
```
src/passwordValidator.js
  15:1  error  'unused' is defined but never used  no-unused-vars
  
✖ 1 problem (1 error, 0 warnings)
```

**Solución:** Corregir los errores de estilo/sintaxis señalados por ESLint

#### 2. Fallos de Pruebas

**Indicadores en logs:**
- Jest muestra tests fallidos con ❌ o FAIL
- Stack trace del error
- Valores esperados vs recibidos
- Código de salida no-cero

**Ejemplo:**
```
FAIL tests/passwordValidator.test.js
  ● Password Validator › hasMinLength › returns true for password with minimum length

    expect(received).toBe(expected)

    Expected: true
    Received: false
```

**Solución:** Corregir la lógica del código o ajustar las expectativas del test

#### 3. Fallos de Cobertura

**Indicadores en logs:**
- Jest muestra tabla de cobertura con porcentajes en rojo
- Mensaje: "Jest: Coverage threshold for X (Y%) not met: Z%"
- Código de salida no-cero

**Ejemplo:**
```
--------------------|---------|----------|---------|---------|
File                | % Stmts | % Branch | % Funcs | % Lines |
--------------------|---------|----------|---------|---------|
passwordValidator.js|   65.21 |    50.00 |   71.42 |   65.21 |
--------------------|---------|----------|---------|---------|

Jest: Coverage threshold for branches (80%) not met: 50%
```

**Solución:** Agregar más tests para cubrir branches/funciones no probadas

### Diferencia entre Run Exitoso y Run Fallido

#### Run Exitoso ✅

**Características:**
- Todos los pasos muestran ✓ (check verde)
- Linter: "0 problems"
- Build: Compilación exitosa sin errores
- Tests: Todos los tests pasan
- Cobertura: Todos los umbrales superan el 80%
- Artefacto de cobertura se sube correctamente
- Status final: Success

**Log típico:**
```
✓ Checkout
✓ Setup Node.js
✓ Install dependencies
✓ Lint
✓ Build
✓ Test with coverage
  PASS tests/passwordValidator.test.js
  Test Suites: 1 passed, 1 total
  Tests:       20 passed, 20 total
  Coverage:    100% Stmts, 100% Branch, 100% Funcs, 100% Lines
✓ Upload coverage report
```

#### Run Fallido ❌

**Características:**
- Al menos un paso muestra ✗ (X roja)
- El workflow se detiene en el primer error
- Los pasos posteriores se marcan como "skipped"
- Status final: Failure
- No se sube el artefacto de cobertura

**Escenarios comunes:**

1. **Fallo en Lint:**
```
✓ Checkout
✓ Setup Node.js
✓ Install dependencies
✗ Lint
  Error: Process completed with exit code 1
⊘ Build (skipped)
⊘ Test with coverage (skipped)
⊘ Upload coverage report (skipped)
```

2. **Fallo en Tests:**
```
✓ Checkout
✓ Setup Node.js
✓ Install dependencies
✓ Lint
✓ Build
✗ Test with coverage
  FAIL tests/passwordValidator.test.js
  Error: Process completed with exit code 1
⊘ Upload coverage report (skipped)
```

3. **Fallo en Cobertura:**
```
✓ Checkout
✓ Setup Node.js
✓ Install dependencies
✓ Lint
✓ Build
✗ Test with coverage
  Coverage threshold not met
  Error: Process completed with exit code 1
⊘ Upload coverage report (skipped)
```

### Generación de Runs Fallidos y Exitosos

Para demostrar ambos escenarios:

1. **Run exitoso:** Código actual con todas las pruebas y cobertura adecuada
2. **Run fallido por linting:** Introducir error de estilo (ej: variable no usada)
3. **Run fallido por test:** Modificar lógica para que un test falle
4. **Run fallido por cobertura:** Comentar algunos tests para bajar cobertura

Las capturas de pantalla de estos runs se adjuntan en la entrega del parcial.

---

## Conclusión

Este proyecto demuestra la implementación completa de un pipeline CI/CD con:
- ✅ Linting automático con ESLint
- ✅ Pruebas unitarias exhaustivas con Jest
- ✅ Cobertura de código del 100% (superando el umbral del 80%)
- ✅ Compilación con Babel
- ✅ Ejecución local con nektos/act
- ✅ Documentación completa

El validador de contraseñas implementado es un ejemplo práctico y útil que demuestra buenas prácticas de desarrollo, testing y CI/CD.