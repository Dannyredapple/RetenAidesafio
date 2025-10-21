# 🧠 Prompt Orchestrator MVP - Prueba Técnica Reten

## 🎯 Objetivo

Diseñar e implementar un motor de generación de mensajes que combine:
- Un contexto de marca
- Una tupla {label, reason}
- Y (opcionalmente) un prompt libre del operador

Para generar mensajes coherentes con la marca y el canal, no repetidos, y parametrizables con variables tipo `%%variable%%`.

**No buscamos un producto terminado, sino una arquitectura sólida y bien razonada, con código claro y un flujo de generación funcional.**

## 📋 Requerimientos Funcionales

### 1. Motor Base
Implementa una función o clase principal `generateMessage()` que:

- **Entrada:**
  ```javascript
  generateMessage({
    brand_context,  // ruta al archivo .md de marca
    channel,        // "whatsapp", "push" o "email"
    label_reason,   // objeto con label y reason
    prompt          // opcional - prompt del operador
  })
  ```

- **Salida:**
  ```json
  {
    "messages": [
      { "text": "texto final", "channel": "whatsapp", "valid": true }
    ]
  }
  ```

### 2. Proveedor de Generación
- **Real:** API de OpenAI, Anthropic, Gemini, etc.
- **Mock:** Provider falso que simule variabilidad con plantillas

Debe implementar la interfaz:
```javascript
interface LLMProvider {
  generate(prompt: string, n: number): Promise<string[]>;
}
```

### 3. Validación de Canal
Cada mensaje debe validarse según `data/channels.json`:
- WhatsApp: máx 500 chars, emojis ✅, links ✅
- Push: máx 100 chars, emojis ✅, links ✅
- Email: máx 1000 chars, emojis ✅, links ✅

## 🚀 Cómo Empezar

### Prerrequisitos
- Tu lenguaje de programación preferido
- Framework de testing (opcional pero recomendado)

### Instalación
```bash
# Clona el repositorio
git clone <url-del-repo>
cd <nombre-del-repo-clonado>

# Configura tu entorno según el lenguaje elegido
# Ver secciones específicas abajo
```

## 📁 Estructura del Proyecto

```
.
├── data/
│   ├── brands/
│   │   ├── mercadopago_business_ar.md  # Contexto de marca (proporcionado)
│   │   ├── sushi_delight_mx.md         # Contexto de marca (proporcionado)
│   │   └── vetpro_chile_cl.md          # Contexto de marca (proporcionado)
│   ├── channels.json                   # Configuración de canales (proporcionado)
│   └── label_reason.json               # Tipos de mensajes (proporcionado)
├── templates/
│   └── pseudocode.md                   # Lógica general del sistema
├── src/
│   ├── interfaces.js                   # Interfaces base para JavaScript
│   └── promptOrchestrator.js           # Skeleton - ¡IMPLEMENTA ESTO!
├── examples/
│   ├── javascript/
│   │   └── example.js                  # Ejemplo de uso en JavaScript
│   └── python/
│       ├── interfaces.py               # Interfaces para Python
│       ├── prompt_orchestrator.py      # Skeleton Python - ¡IMPLEMENTA ESTO!
│       └── example.py                  # Ejemplo de uso en Python
└── README.md
```

## 🚀 Cómo Empezar - Elige tu Lenguaje

### Opción 1: JavaScript/Node.js
```bash
# Ver el skeleton que debes implementar
cat src/promptOrchestrator.js

# Ver ejemplo de uso
cat examples/javascript/example.js

# Configura tu proyecto (opcional)
# node --version  # verifica que tienes Node.js
# Crea package.json con: npm init -y
# Instala testing framework: npm install --save-dev jest

# Implementa la clase PromptOrchestrator en src/promptOrchestrator.js
```

### Opción 2: Python
```bash
# Ir al directorio Python
cd examples/python

# Ver el skeleton que debes implementar
cat prompt_orchestrator.py

# Ver ejemplo de uso
cat example.py

# Implementa la clase PromptOrchestrator en prompt_orchestrator.py
```

### Opción 3: Otro Lenguaje
- Usa `templates/pseudocode.md` como guía
- Implementa las interfaces equivalentes en tu lenguaje
- Asegúrate de leer los archivos de `data/` correctamente

## 🎯 Lo Que DEBES Implementar

**NO entregues el código tal como está.** Implementa completamente:

1. **`PromptOrchestrator.generateMessage()`** - La función principal
2. **`LLMProvider.generate()`** - Al menos un provider mock
3. **Validación de canales** - Longitud, emojis, links
4. **Anti-repetición** - Evitar mensajes muy similares
5. **Carga de datos** - Leer archivos JSON y Markdown

## 📊 Datos de Entrada

### Contexto de Marca (`data/brands/sushi_delight_mx.md`)
- **Tono:** divertido, cordial, sabor Nikkei, español neutro MX
- **No usar:** tecnicismos, "engagement/frecuencia/hábito"
- **Sí usar:** emojis de comida, cercanía
- **CTA:** "Pide aquí", "Descubre el nuevo roll", "¿Se te antoja?"

### Labels y Reasons (`data/label_reason.json`)
```json
[
  {
    "label": "new-user",
    "reason": "welcome",
    "description": "Dar la bienvenida a nuevos usuarios registrados."
  },
  {
    "label": "recurrent-user",
    "reason": "retention",
    "description": "Evitar que usuarios recurrentes se fuguen o mostrar indicios de fuga."
  },
  {
    "label": "recurrent-user",
    "reason": "repeat-purchase",
    "description": "Fomentar compras adicionales en usuarios recurrentes."
  },
  {
    "label": "at-risk-user",
    "reason": "re-activate",
    "description": "Intentar reactivar usuarios que muestran señales de abandono."
  },
  {
    "label": "churned",
    "reason": "re-activate",
    "description": "Recuperar usuarios que ya han abandonado el servicio."
  },
  {
    "label": "casual",
    "reason": "promote",
    "description": "Promocionar upgrades o productos premium a usuarios casuales."
  }
]
```

### Canales (`data/channels.json`)
```json
[
  {
    "name": "whatsapp",
    "constraints": { "max_chars": 500, "allow_emojis": true, "allow_links": true }
  },
  {
    "name": "push",
    "constraints": { "max_chars": 100, "allow_emojis": true, "allow_links": true }
  },
  {
    "name": "email",
    "constraints": { "max_chars": 1000, "allow_emojis": true, "allow_links": true }
  }
]
```

## ✨ Funcionalidades Opcionales (Bonus)

| Nivel | Descripción |
|-------|-------------|
| 🧱 UI mínima | Interfaz web o CLI para seleccionar opciones |
| 🧩 Variables | Soporte para placeholders `%%variable%%` con diccionario |
| 📦 Batch Generation | Generar N mensajes distintos y filtrar duplicados |
| 🧠 Anti-repetición | Similitud semántica avanzada |
| 🔄 Templates | Sistema de templates reutilizables y versionado |
| ⚡ Caché Inteligente | Sistema de caché con invalidación LRU y optimización |
| 🔄 Pipeline Asíncrono | Procesamiento en cola con workers y manejo de concurrencia |
| 🌍 Multi-idioma | Soporte para generación en múltiples idiomas |
| 🧪 Tests | Tests unitarios sobre validaciones |


## ⚠️ Importante: No Copies el Código

Este repositorio proporciona:
- ✅ **Datos de entrada** (archivos en `data/`)
- ✅ **Interfaces** que debes implementar
- ✅ **Ejemplos** de uso esperado
- ✅ **Pseudocódigo** como guía
- ❌ **NO una implementación completa**

**Evaluarás mejor si demuestras:**
- Tu capacidad para implementar algoritmos desde cero
- Tu diseño de arquitectura
- Tu manejo de edge cases
- Tu capacidad de debugging y testing

## 🎯 Demo y Evaluación

### API Key para Demo
- Se proveerá una API key de OpenAI para la demostración
- Configura tu implementación para usar `process.env.OPENAI_API_KEY`

### Alcance y Priorización
- No hay problemas si no se alcanza a implementar todo
- Se debe **justificar qué se priorizó y por qué**
- El foco debe estar en la calidad de lo implementado vs cantidad de features

### Uso de IA y Herramientas
- **Se fomenta** el uso de IA y agentes de código
- Sin embargo, se debe **documentar detalladamente**:
  - Qué herramientas/IA se utilizaron
  - Si hay sub-agentes y workflows
  - Rules y prompts utilizados
  - Cómo se integraron en el desarrollo
- La documentación debe ir en el README o archivo separado

## 🔧 Desarrollo

### Agregar un Provider Real
```javascript
const { LLMProvider } = require('./interfaces');

class OpenAIProvider extends LLMProvider {
  async generate(prompt, n) {
    // Implementación con OpenAI API
  }
}

// Usar en el orchestrator
const orchestrator = new PromptOrchestrator(new OpenAIProvider());
```

### Ejecutar Tests
```bash
npm test
```

## 🧾 Entrega

1. **Código:** Tu implementación completa (no copies código existente)
2. **README:** Explica tus decisiones de diseño, trade-offs y cómo ejecutar
3. **Entrevista:** Prepárate para explicar tu arquitectura y mostrar ejemplos ejecutándose

**Plazo: [definir fecha]**

## ❓ Preguntas Frecuentes

**¿Puedo usar otro lenguaje?**
Sí, este starter kit incluye skeletons para JavaScript y Python. Para otros lenguajes, usa `templates/pseudocode.md` como guía.

**¿Necesito API keys?**
No para la implementación básica. Implementa un provider mock funcional.

**¿Qué tan completo debe ser?**
Implementa completamente las funciones marcadas como "TODO". Enfócate en arquitectura sólida sobre features completas.

**¿Cómo manejo errores?**
Implementa manejo robusto de errores en todas las capas (IO, validación, API calls).

**¿Debo implementar todo desde cero?**
Sí, este es un starter kit con interfaces y datos. Tu implementación debe ser original.

---

*Esta prueba evalúa tu capacidad para diseñar sistemas, tomar decisiones técnicas y comunicar soluciones.*
