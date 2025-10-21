# Prompt Orchestrator - Pseudocódigo General

Este archivo muestra la lógica general del sistema, independiente del lenguaje.

## Función Principal: generateMessage

```pseudocode
function generateMessage(params):
    # 1. Validar parámetros de entrada
    validateParams(params)

    # 2. Cargar datos necesarios
    brandContext = loadBrandContext(params.brand_context)
    channelConfig = loadChannelConfig(params.channel)
    labelReason = findLabelReason(params.label_reason)

    # 3. Construir prompt efectivo
    prompt = buildPrompt(brandContext, channelConfig, labelReason, params.prompt)

    # 4. Generar mensajes usando provider
    rawMessages = llmProvider.generate(prompt, params.count or 1)

    # 5. Procesar y validar mensajes
    messages = []
    for each message in rawMessages:
        # Evitar duplicados
        if not isDuplicate(message):
            # Validar según canal
            isValid = validateForChannel(message, channelConfig)
            messages.add({
                text: message,
                channel: params.channel,
                valid: isValid
            })

    return {
        messages: messages,
        metadata: {
            channel: params.channel,
            label: labelReason.label,
            reason: labelReason.reason,
            generated_count: messages.length,
            requested_count: params.count
        }
    }
```

## Interfaz LLMProvider

```pseudocode
interface LLMProvider:
    method generate(prompt: string, count: int) -> array<string>
        # Debe retornar array de strings con los mensajes generados
```

## Funciones Auxiliares

```pseudocode
function validateForChannel(message, channelConfig):
    # Validar longitud máxima
    if length(message) > channelConfig.max_chars:
        return false

    # Validar emojis
    if not channelConfig.allow_emojis and containsEmojis(message):
        return false

    # Validar links
    if not channelConfig.allow_links and containsLinks(message):
        return false

    return true

function isDuplicate(message):
    # Implementar lógica de deduplicación
    # Implementar lógica para evitar mensajes similares/duplicados
    return false  # Por ahora
```


## Consideraciones de Implementación

1. **Provider Strategy**: Permitir diferentes providers (Mock, OpenAI, etc.)
2. **Error Handling**: Manejar errores de IO, API, validación
3. **Caching**: Evitar regenerar mensajes similares
4. **Extensibilidad**: Fácil agregar nuevos canales, labels, providers
