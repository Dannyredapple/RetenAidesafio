const PromptOrchestrator = require('../src/promptOrchestrator');

/**
 * EJEMPLO de uso del PromptOrchestrator
 *
 * Este archivo muestra cómo usar la clase una vez implementada.
 * NO es una implementación funcional - solo demuestra la API.
 */

async function main() {
  console.log('🚀 Prompt Orchestrator MVP - Reten');

  // Crear instancia del orchestrator
  const orchestrator = new PromptOrchestrator();

  try {
    // Ejemplo 1: Mensaje de bienvenida para nuevos usuarios en WhatsApp
    console.log('\n📱 Ejemplo 1: Bienvenida a nuevos usuarios - WhatsApp');
    const result1 = await orchestrator.generateMessage({
      brand_context: 'data/brands/sushi_delight_mx.md',
      channel: 'whatsapp',
      label_reason: {
        label: 'new-user',
        reason: 'welcome',
        description: 'Dar la bienvenida a nuevos usuarios registrados.'
      },
      prompt: 'Enfatiza la experiencia culinaria única'
    });

    console.log('Resultado esperado:', JSON.stringify(result1, null, 2));

    // Ejemplo 2: Mensaje de retención para usuarios recurrentes en Push
    console.log('\n📲 Ejemplo 2: Retención de usuarios recurrentes - Push');
    const result2 = await orchestrator.generateMessage({
      brand_context: 'data/brands/sushi_delight_mx.md',
      channel: 'push',
      label_reason: {
        label: 'recurrent-user',
        reason: 'retention',
        description: 'Evitar que usuarios recurrentes se fuguen o mostrar indicios de fuga.'
      }
    });

    console.log('Resultado esperado:', JSON.stringify(result2, null, 2));

  } catch (error) {
    console.error('❌ Error:', error.message);
  }
}

// Ejecutar solo si se llama directamente
if (require.main === module) {
  main();
}

module.exports = { main };
