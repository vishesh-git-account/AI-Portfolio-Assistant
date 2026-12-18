import os
from pathlib import Path
from dotenv import load_dotenv
from groq import Groq

# Load backend/.env
ENV_PATH = Path(__file__).resolve().parent / ".env"
load_dotenv(ENV_PATH)

# Root README.md (one level above backend/)
README_PATH = Path(__file__).resolve().parent / "README.md"


def load_about_me(readme_path: Path) -> str:
    if not readme_path.exists():
        raise FileNotFoundError(f"Could not find README at: {readme_path}")
    return readme_path.read_text(encoding="utf-8").strip()


def ask_about_me(question: str, about_me_text: str) -> str:
    api_key = os.getenv("GROQ_API_KEY")
    if not api_key:
        raise RuntimeError("GROQ_API_KEY is missing in backend/.env")

    client = Groq(api_key=api_key)

    system_prompt = (
        "You answer questions about a person using ONLY the provided profile text. "
        "If an answer is not in the text, say you don't have that information.\n\n"
        f"--- ABOUT ME ---\n{about_me_text}\n--- END ABOUT ME ---"
    )

    completion = client.chat.completions.create(
        model="openai/gpt-oss-120b",
        messages=[
            {"role": "system", "content": system_prompt},
            {"role": "user", "content": question},
        ],
        temperature=0.3,
    )
    return completion.choices[0].message.content or ""


if __name__ == "__main__":
    about_me = load_about_me(README_PATH)
    answer = ask_about_me("Summarize who this person is and their main skills.", about_me)
    print(answer)