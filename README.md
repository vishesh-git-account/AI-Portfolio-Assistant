# Vishesh's AI Portfolio Assistant

An interactive, streaming AI portfolio assistant built with **FastAPI** and **React (Vite)**. It answers questions from recruiters, interviewers, and visitors about Vishesh's skills, projects, background, and links—strictly grounded in his profile data (`backend/README.md`) and speaking consistently in the third person.

## Features

- **Real-time streaming responses** powered by FastAPI `StreamingResponse` and the Groq API (`ReadableStream` on the frontend)
- **Strict factual grounding** using a third-person system prompt backed by `backend/README.md`
- **Multi-turn conversation memory** (sends the last 6 messages for contextual follow-ups)
- **Rich Markdown rendering** with automatic URL linkification (`target="_blank" rel="noopener noreferrer"`) and one-click copy buttons
- **Responsive dark UI** with starter question cards, persistent quick-reply pills, auto-growing textarea, and mobile-friendly social/resume links
- **SEO & sharing metadata** with Open Graph tags and an inline SVG favicon

## Tech Stack

- **Backend:** Python, FastAPI, Uvicorn, Groq SDK, Pydantic, python-dotenv
- **Frontend:** React, Vite, `react-markdown`, CSS3
- **Deployment:** Render (backend) & Vercel (frontend)

## Project Structure

```text
AI-PORTFOLIO-WEBSITE/
├── backend/
│   ├── main.py              # FastAPI app (/chat and /chat/stream endpoints)
│   ├── README.md            # Vishesh's profile data loaded at startup
│   ├── requirements.txt     # Python dependencies
│   └── .env                 # Local secrets (gitignored)
├── frontend/
│   ├── public/
│   │   └── resume.pdf       # Resume served directly from /resume.pdf
│   ├── src/
│   │   ├── App.jsx          # Chat UI, streaming reader, markdown & links
│   │   └── index.css        # Styling and responsive breakpoints
│   └── index.html           # Page title, favicon, and Open Graph tags
├── .gitignore
└── README.md
