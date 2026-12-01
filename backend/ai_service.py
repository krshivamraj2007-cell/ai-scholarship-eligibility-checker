
import os
import requests

# Local Ollama by default; hosted URL can be configured during deployment
OLLAMA_URL = os.getenv(
    "OLLAMA_URL",
    "http://localhost:11434/api/generate"
)

MODEL_NAME = os.getenv("MODEL_NAME", "llama3.2:3b")


def ask_ai(prompt: str) -> str:
    """
    Send a prompt to the configured Ollama model.
    """

    try:
        response = requests.post(
            OLLAMA_URL,
            json={
                "model": MODEL_NAME,
                "prompt": prompt,
                "stream": False
            },
            timeout=120
        )

        response.raise_for_status()

        result = response.json()

        return result.get(
            "response",
            "Sorry, I couldn't generate a response."
        )

    except requests.exceptions.ConnectionError:
        return "AI service is currently unavailable."

    except requests.exceptions.Timeout:
        return "The AI model took too long to respond. Please try again."

    except requests.exceptions.RequestException as error:
        print("Ollama API Error:", error)
        return "Something went wrong while communicating with the AI model."
