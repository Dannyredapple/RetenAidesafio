"""
EJEMPLO de uso del PromptOrchestrator en Python

Este archivo muestra cómo usar la clase una vez implementada.
NO es una implementación funcional - solo demuestra la API.
"""
import asyncio
from prompt_orchestrator import PromptOrchestrator
from interfaces import LabelReason


async def main():
    """
    Función principal con ejemplos de uso
    """
    print('🚀 Prompt Orchestrator MVP - Reten')

    # Crear instancia del orchestrator
    orchestrator = PromptOrchestrator()

    try:
        # Ejemplo 1: Mensaje de bienvenida para nuevos usuarios en WhatsApp
        print('\n📱 Ejemplo 1: Bienvenida a nuevos usuarios - WhatsApp')
        result1 = await orchestrator.generate_message(
            brand_context='../../data/brands/sushi_delight_mx.md',
            channel='whatsapp',
            label_reason=LabelReason(
                label='new-user',
                reason='welcome',
                description='Dar la bienvenida a nuevos usuarios registrados.'
            ),
            prompt='Enfatiza la experiencia culinaria única'
        )

        print('Resultado esperado:', result1)

        # Ejemplo 2: Mensaje de retención para usuarios recurrentes en Push
        print('\n📲 Ejemplo 2: Retención de usuarios recurrentes - Push')
        result2 = await orchestrator.generate_message(
            brand_context='../../data/brands/sushi_delight_mx.md',
            channel='push',
            label_reason=LabelReason(
                label='recurrent-user',
                reason='retention',
                description='Evitar que usuarios recurrentes se fuguen o mostrar indicios de fuga.'
            )
        )

        print('Resultado esperado:', result2)

    except Exception as error:
        print(f'❌ Error: {error}')


if __name__ == '__main__':
    asyncio.run(main())
