"""
Interfaces base para el Prompt Orchestrator en Python
Implementa estas interfaces en tu solución
"""
from abc import ABC, abstractmethod
from typing import List, Dict, Any, Optional
from dataclasses import dataclass


@dataclass
class LabelReason:
    """Estructura para label y reason"""
    label: str
    reason: str
    description: str


@dataclass
class ChannelConstraints:
    """Restricciones de un canal"""
    max_chars: int
    allow_emojis: bool
    allow_links: bool


@dataclass
class ChannelConfig:
    """Configuración completa de un canal"""
    name: str
    constraints: ChannelConstraints


@dataclass
class Message:
    """Mensaje generado"""
    text: str
    channel: str
    valid: bool


@dataclass
class GenerationResult:
    """Resultado de la generación"""
    messages: List[Message]
    metadata: Dict[str, Any]


class LLMProvider(ABC):
    """
    Interfaz para proveedores de LLM
    """

    @abstractmethod
    async def generate(self, prompt: str, n: int = 1) -> List[str]:
        """
        Genera mensajes basados en un prompt

        Args:
            prompt: El prompt para generar mensajes
            n: Número de mensajes a generar

        Returns:
            Lista de mensajes generados
        """
        pass


class PromptOrchestratorInterface(ABC):
    """
    Interfaz para el motor principal de generación de mensajes
    """

    @abstractmethod
    async def generate_message(
        self,
        brand_context: str,
        channel: str,
        label_reason: LabelReason,
        prompt: Optional[str] = None,
        count: int = 1
    ) -> GenerationResult:
        """
        Función principal de generación de mensajes

        Args:
            brand_context: Ruta al archivo de contexto de marca
            channel: Nombre del canal ("whatsapp", "push" o "email")
            label_reason: Objeto con label y reason
            prompt: Prompt opcional del operador
            count: Número de mensajes a generar

        Returns:
            Resultado con mensajes generados y metadata
        """
        pass
