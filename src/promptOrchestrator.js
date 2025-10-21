const { LLMProvider, PromptOrchestratorInterface } = require('./interfaces');

/**
 * Motor principal de generación de mensajes - IMPLEMENTA ESTA CLASE
 *
 * Esta es la clase principal que debes implementar.
 * Sigue la interfaz PromptOrchestratorInterface.
 */
class PromptOrchestrator extends PromptOrchestratorInterface {
  constructor(provider = null) {
    super();
    this.provider = provider || new MockLLMProvider(); // TODO: Implementar MockLLMProvider
    this.seenMessages = new Set(); // Para evitar repeticiones
  }

  /**
   * IMPLEMENTA: Carga datos desde archivos JSON
   * @param {string} filePath - Ruta del archivo
   * @returns {Promise<Object|Array>} Datos parseados
   */
  async loadData(filePath) {
    // TODO: Implementar carga de JSON
    // Usa fs.promises.readFile y JSON.parse
    throw new Error('Método loadData no implementado');
  }

  /**
   * IMPLEMENTA: Carga contexto de marca desde archivo markdown
   * @param {string} brandFile - Ruta del archivo de marca
   * @returns {Promise<string>} Contenido del archivo
   */
  async loadBrandContext(brandFile) {
    // TODO: Implementar carga de archivo markdown
    // Usa fs.promises.readFile
    throw new Error('Método loadBrandContext no implementado');
  }

  /**
   * IMPLEMENTA: Valida un mensaje según las restricciones del canal
   * @param {string} message - Mensaje a validar
   * @param {Object} constraints - Restricciones del canal
   * @returns {boolean} true si es válido
   */
  validateMessage(message, constraints) {
    // TODO: Implementar validación
    // - Longitud máxima
    // - Presencia de emojis si no están permitidos
    // - Presencia de links si no están permitidos
    return true; // Placeholder
  }

  /**
   * IMPLEMENTA: Construye el prompt efectivo
   * @param {Object} params - Parámetros para construir el prompt
   * @returns {string} Prompt completo
   */
  buildPrompt({ brandContext, channel, labelReason, prompt = '' }) {
    // TODO: Implementar construcción de prompt
    // Combinar brandContext, channel, labelReason y prompt opcional
    return ''; // Placeholder
  }

  /**
   * IMPLEMENTA: Función principal - este es el método más importante
   * @param {Object} params - Parámetros de entrada
   * @returns {Promise<Object>} Resultado con mensajes generados
   */
  async generateMessage({
    brand_context,
    channel,
    label_reason,
    prompt = '',
    count = 1
  }) {
    try {
      // TODO: Implementar lógica completa
      // 1. Cargar datos (channels.json, brand_context)
      // 2. Construir prompt
      // 3. Generar mensajes con provider
      // 4. Validar y filtrar mensajes
      // 5. Retornar resultado estructurado

      // Placeholder - reempleaza con tu implementación
      return {
        messages: [
          {
            text: "Mensaje de ejemplo - reemplaza con tu implementación",
            channel: channel,
            valid: true
          }
        ],
        metadata: {
          channel: channel,
          label: label_reason.label,
          reason: label_reason.reason,
          generated_count: 1,
          requested_count: count
        }
      };

    } catch (error) {
      throw new Error(`Error generando mensaje: ${error.message}`);
    }
  }
}

/**
 * IMPLEMENTA: Provider mock que simula generación de mensajes
 */
class MockLLMProvider extends LLMProvider {
  async generate(prompt, n = 1) {
    // TODO: Implementar provider mock
    // - Analizar el prompt para determinar tipo de mensaje
    // - Retornar mensajes simulados apropiados
    // - Agregar variabilidad

    // Placeholder
    return [
      "Mensaje simulado - implementa tu lógica aquí"
    ];
  }
}

module.exports = PromptOrchestrator;
