/**
 * Interfaces base para el Prompt Orchestrator
 * Implementa estas interfaces en tu solución
 */

/**
 * Interfaz para proveedores de LLM
 * @interface
 */
class LLMProvider {
  /**
   * Genera mensajes basados en un prompt
   * @param {string} prompt - El prompt para generar mensajes
   * @param {number} n - Número de mensajes a generar
   * @returns {Promise<string[]>} Array de mensajes generados
   */
  async generate(prompt, n) {
    throw new Error('Método generate no implementado - crea tu propio provider');
  }
}

/**
 * Interfaz para el motor principal
 * @interface
 */
class PromptOrchestratorInterface {
  /**
   * Función principal de generación de mensajes
   * @param {Object} params - Parámetros de entrada
   * @param {string} params.brand_context - Ruta al archivo de contexto de marca
   * @param {string} params.channel - Nombre del canal ("whatsapp", "push" o "email")
   * @param {Object} params.label_reason - Objeto con label y reason
   * @param {string} [params.prompt] - Prompt opcional del operador
   * @param {number} [params.count=1] - Número de mensajes a generar
   * @returns {Promise<Object>} Resultado con mensajes generados
   */
  async generateMessage(params) {
    throw new Error('Método generateMessage no implementado');
  }
}

module.exports = {
  LLMProvider,
  PromptOrchestratorInterface
};
