import { useEffect, useRef, useState } from "react";
import ReactMarkdown from "react-markdown";

const API_URL = (import.meta.env.VITE_API_URL || "http://127.0.0.1:8000").replace(
  /\/+$/,
  ""
);

const INITIAL_MESSAGE = {
  id: "welcome",
  role: "assistant",
  content:
    "Hi! I'm the AI assistant for Vishesh. Ask me about his skills, projects, experience, or background.",
};

const STARTER_QUESTIONS = [
  {
    label: "Technical skills",
    prompt: "What are his main technical skills?",
  },
  {
    label: "Projects",
    prompt: "Tell me about the projects he has built",
  },
  {
    label: "Background",
    prompt: "What is his background and experience?",
  },
];

const SOCIAL_LINKS = [
  { label: "GitHub", href: "https://github.com/vishesh-git-account" },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/vishesh-kumar-58098a328",
  },
  { label: "Resume", href: "/resume.pdf" },
];

const MARKDOWN_COMPONENTS = {
  a: ({ href, children }) => (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  ),
};

function linkifyMarkdown(text) {
  const parts = text.split(/(```[\s\S]*?```|`[^`\n]+`)/g);

  return parts
    .map((part) => {
      if (part.startsWith("```") || part.startsWith("`")) {
        return part;
      }

      // Preserve existing markdown links, otherwise linkify bare URLs
      return part.replace(
        /(\[[^\]]+\]\([^)]+\))|(https?:\/\/[^\s<]+[^<.,:;"')\]\s])/g,
        (match, existingLink, rawUrl) => {
          if (existingLink) return existingLink;
          return `[${rawUrl}](${rawUrl})`;
        }
      );
    })
    .join("");
}

export default function App() {
  const [messages, setMessages] = useState([INITIAL_MESSAGE]);
  const [question, setQuestion] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [copiedId, setCopiedId] = useState(null);

  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  useEffect(() => {
    if (!isLoading) {
      inputRef.current?.focus();
    }
  }, [isLoading]);

  useEffect(() => {
    const controller = new AbortController();

    fetch(`${API_URL}/`, {
      method: "GET",
      signal: controller.signal,
      cache: "no-store",
    }).catch(() => {
      // Ignore background wake-up errors; chat requests report real failures
    });

    return () => controller.abort();
  }, []);

  async function sendQuestion(rawText) {
    const trimmed = rawText.trim();
    if (!trimmed || isLoading) return;

    const userMessage = {
      id: `${Date.now()}-user`,
      role: "user",
      content: trimmed,
    };

    setMessages((prev) => [...prev, userMessage]);
    setQuestion("");
    if (inputRef.current) {
      inputRef.current.style.height = "auto";
    }
    setIsLoading(true);

    const assistantId = `${Date.now()}-assistant`;

    const history = messages
      .filter((msg) => msg.id !== "welcome" && !msg.isError)
      .slice(-6)
      .map(({ role, content }) => ({ role, content }));

    try {
      const response = await fetch(`${API_URL}/chat/stream`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: trimmed, history }),
      });

      if (!response.ok) {
        const data = await response.json().catch(() => ({}));
        const message =
          typeof data.detail === "string"
            ? data.detail
            : `Request failed (${response.status})`;
        throw new Error(message);
      }

      if (!response.body) {
        throw new Error("Streaming is not supported in this browser.");
      }

      // Add an empty assistant bubble that we'll append chunks into
      setMessages((prev) => [
        ...prev,
        { id: assistantId, role: "assistant", content: "" },
      ]);

      const reader = response.body.getReader();
      const decoder = new TextDecoder();

      while (true) {
        const { value, done } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value, { stream: true });
        setMessages((prev) =>
          prev.map((msg) =>
            msg.id === assistantId
              ? { ...msg, content: msg.content + chunk }
              : msg
          )
        );
      }
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          id: `${Date.now()}-error`,
          role: "assistant",
          content: `Error: ${err instanceof Error ? err.message : "Could not reach backend."}`,
          isError: true,
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  }

  function handleQuestionChange(e) {
    setQuestion(e.target.value);
    e.target.style.height = "auto";
    e.target.style.height = `${Math.min(e.target.scrollHeight, 140)}px`;
  }

  function handleKeyDown(e) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendQuestion(question);
    }
  }

  function handleSubmit(e) {
    e.preventDefault();
    sendQuestion(question);
  }

  function handleReset() {
    if (isLoading) return;
    setMessages([INITIAL_MESSAGE]);
    setQuestion("");
    if (inputRef.current) {
      inputRef.current.style.height = "auto";
    }
    setCopiedId(null);
    inputRef.current?.focus();
  }

  async function handleCopy(id, text) {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1500);
    } catch {
      // Clipboard may be unavailable in some contexts
    }
  }

  const isFreshChat = messages.length === 1 && !isLoading;

  return (
    <div className="app-shell">
      <main className="chat-card">
        <header className="chat-header">
          <div className="brand">
            <span className="brand__badge" aria-hidden="true">
              V
            </span>
            <div>
              <div className="brand__title-row">
                <h1>Vishesh&apos;s Assistant</h1>
                <span className="status-dot" title="Online" />
              </div>
              <p>Ask anything about his work, projects, and skills</p>
            </div>
          </div>

          <div className="header-actions">
            <nav className="social-links" aria-label="Profile links">
              {SOCIAL_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-link"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            {messages.length > 1 && (
              <button
                type="button"
                className="reset-btn"
                onClick={handleReset}
                disabled={isLoading}
              >
                New chat
              </button>
            )}
          </div>
        </header>

        <section className="messages" aria-live="polite">
          {isFreshChat ? (
            <div className="welcome-hero">
              <div className="welcome-hero__avatar" aria-hidden="true">
                AI
              </div>
              <h2>Get to know Vishesh</h2>
              <p>{INITIAL_MESSAGE.content}</p>

              <div className="mobile-links" aria-label="Profile links">
                {SOCIAL_LINKS.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-link"
                  >
                    {link.label}
                  </a>
                ))}
              </div>

              <div className="starter-grid">
                {STARTER_QUESTIONS.map((item) => (
                  <button
                    key={item.prompt}
                    type="button"
                    className="starter-card"
                    onClick={() => sendQuestion(item.prompt)}
                  >
                    <span className="starter-card__label">{item.label}</span>
                    <span className="starter-card__prompt">{item.prompt}</span>
                  </button>
                ))}
              </div>
            </div>
          ) : (
            messages.map((msg) => (
              <div
                key={msg.id}
                className={`message message--${msg.role} ${msg.isError ? "message--error" : ""}`}
              >
                <div className="message__meta">
                  <span className="message__label">
                    {msg.role === "user" ? "Visitor" : "Assistant"}
                  </span>
                  {msg.role === "assistant" && !msg.isError && (
                    <button
                      type="button"
                      className="copy-btn"
                      onClick={() => handleCopy(msg.id, msg.content)}
                    >
                      {copiedId === msg.id ? "Copied" : "Copy"}
                    </button>
                  )}
                </div>
                {msg.role === "assistant" && !msg.isError ? (
                  <div className="message__content message__markdown">
                    <ReactMarkdown components={MARKDOWN_COMPONENTS}>
                      {linkifyMarkdown(msg.content)}
                    </ReactMarkdown>
                  </div>
                ) : (
                  <p className="message__content">{msg.content}</p>
                )}
              </div>
            ))
          )}

          {isLoading && messages[messages.length - 1]?.role === "user" && (
            <div className="message message--assistant">
              <div className="message__meta">
                <span className="message__label">Assistant</span>
              </div>
              <div className="typing" aria-label="Thinking">
                <span />
                <span />
                <span />
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </section>

        <footer className="composer-wrap">
          {!isFreshChat && (
            <div className="quick-pills" aria-label="Suggested questions">
              {STARTER_QUESTIONS.map((item) => (
                <button
                  key={item.label}
                  type="button"
                  className="quick-pill"
                  onClick={() => sendQuestion(item.prompt)}
                  disabled={isLoading}
                >
                  {item.label}
                </button>
              ))}
            </div>
          )}
          <form className="composer" onSubmit={handleSubmit}>
            <textarea
              ref={inputRef}
              rows={1}
              value={question}
              onChange={handleQuestionChange}
              onKeyDown={handleKeyDown}
              placeholder="Ask about his skills, projects, or experience..."
              disabled={isLoading}
              aria-label="Ask a question"
            />
            <button
              type="submit"
              disabled={isLoading || !question.trim()}
              aria-label="Send message"
            >
              <span>Send</span>
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M22 2 11 13" />
                <path d="m22 2-7 20-4-9-9-4 20-7Z" />
              </svg>
            </button>
          </form>
          <p className="composer-hint">
            Powered by Vishesh&apos;s profile data · Press Enter to send
          </p>
        </footer>
      </main>
    </div>
  );
}