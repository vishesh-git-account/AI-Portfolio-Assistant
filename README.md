# Hi, I'm Vishesh Kumar 👋

### Computer Science Undergraduate @ IIEST Shibpur

I enjoy building software systems and solving challenging algorithmic problems.

My interests include **Software Engineering, Full Stack Development, and Data Structures & Algorithms**.

- 🎓 B.Tech in Computer Science @ IIEST Shibpur
- 📊 CGPA: **8.43/10.0**
- 🧠 LeetCode **Knight** — Max Rating **1972**
- 💻 **1000+** algorithmic problems solved
- 🏆 Codeforces **Specialist** — Max Rating **1424**
- ⭐ CodeChef **3-Star**

---

## 🛠️ Technical Skills

**Languages**

C/C++ · Python · JavaScript · SQL

**Software Engineering**

Data Structures & Algorithms · Object-Oriented Programming · Operating Systems ·
System Design · Database Management · REST APIs · Computer Networks

**Backend Development**

Node.js · Express.js · MongoDB · Socket.io · FastAPI

**Frontend**

React.js · HTML5 · CSS3 · Tailwind CSS

**AI / LLM & Libraries**

Groq API · Pydantic · Chart.js · Web Audio API · pypdf · python-docx

**Tools**

Git · GitHub · Linux · VS Code · uv

---

## 🚀 Featured Projects

### 💳 [Real-Time P2P Payment Engine](https://github.com/vishesh-git-account/P2P-FinTech-Payment-Engine)

A full-stack peer-to-peer payment system focused on transactional consistency,
real-time updates, and scalable data access.

**Engineering Highlights**

- ACID-compliant transactions using MongoDB/Mongoose sessions
- MongoDB Atlas Replica Set for transaction reliability
- Event-driven architecture using Socket.io
- Real-time transaction and ledger updates across concurrent clients
- Redis caching and MongoDB aggregation pipelines
- Rate limiting, debounced queries, and automated cleanup jobs
- Stripe API integration for payment workflows

**Tech:** MERN · Stripe API · Socket.io · MongoDB · Node-Cache

---

### 🧠 [AcademiX — AI-Powered Edge-Computing Attendance System](https://github.com/vishesh-git-account/AcademiX)

A full-stack attendance system that performs facial recognition directly in the browser using edge computing, enabling real-time face matching while reducing server-side ML processing.

**Engineering Highlights**

- Implemented **browser-side facial recognition** using face-api.js and TensorFlow.js to extract 128-dimensional facial descriptors.
- Built a **real-time webcam processing pipeline** using HTML5 Canvas for continuous face detection and Euclidean-distance matching.
- Engineered **real-time attendance notifications** using Socket.IO to update student dashboards immediately after attendance is recorded.
- Implemented **JWT authentication and role-based access control** for Admin, Professor, and Student workflows.
- Added **idempotent attendance logging** to prevent duplicate attendance records within a defined time window.
- Optimized recognition by caching enrolled student embeddings in browser memory for **O(1) lookups**.

**Tech:** JavaScript · HTML5 Canvas · CSS3 · face-api.js · TensorFlow.js · Node.js · Express.js · Socket.IO · MongoDB · Mongoose · JWT · Bcrypt.js

---

### 💬 [Chattrix — Real-Time Chat Application](https://github.com/vishesh-git-account/Chattrix---A-chatting-app)

A full-stack real-time chat application built with React, Node.js, Express, MongoDB, and Socket.IO, featuring instant messaging, authentication, and real-time user presence.

**Engineering Highlights**

- Implemented **real-time messaging** using Socket.IO for instant communication between connected users.
- Built **JWT-based authentication** with login, signup, and logout workflows.
- Implemented **persistent chat history** using MongoDB/Mongoose for storing and retrieving messages.
- Added **online user indicators** and message timestamps for real-time conversation state.
- Developed a modular **React frontend** with components for the sidebar, chat window, and authentication views.
- Structured the application into separate **client and server layers** using React, Node.js, and Express.

**Tech:** React.js · Node.js · Express.js · Socket.IO · MongoDB · Mongoose · JWT · Axios

---

### 🤖 [AI Resume Screener — LLM-Powered Resume & Job Matcher](https://github.com/vishesh-git-account/AI-Resume-Screener)

A Python candidate-screening pipeline that extracts text from PDF and DOCX resumes, parses job descriptions and resumes into structured Pydantic schemas via the Groq API, and scores and ranks candidate fit.

**Engineering Highlights**

- Enforced **structured LLM outputs** using **Pydantic** models (`JobD`, `Resume`, `Experience`, `MatchResult`) and JSON schema prompting with Groq (`openai/gpt-oss-120b`).
- Built a **multi-format document parser** supporting `.pdf` files via `pypdf` and `.docx` paragraphs and tables via `python-docx`.
- Designed **semantic resume extraction** to normalize varying section headings (work history, employment, internships) and aggregate skills across experience and projects without fabricating missing fields.
- Implemented **automated candidate scoring and ranking** on a `0–100` scale with matching/missing skills, experience-fit evaluation, and top-2 / lowest-2 candidate reporting.
- Added **rate-limit throttling** between API requests and reproducible dependency management with **`uv`** (`pyproject.toml` / `uv.lock`) and `python-dotenv`.

**Tech:** Python · Groq API · Pydantic · pypdf · python-docx · python-dotenv · uv

---

### ⌨️ [TypingPulse — Full-Stack Touch Typing & Analytics Platform](https://github.com/vishesh-git-account/TypingPulse)

A full-stack touch-typing practice and performance-tracking web application featuring guided typing modes, an interactive virtual keyboard, JWT-authenticated session persistence, and historical WPM analytics.

**Engineering Highlights**

- Built a **real-time typing engine** supporting **Lessons**, **Stories**, and **Quotes** modes, configurable durations (`30s`, `60s`, `120s`), **Strict Mode** (disabling backspace), continuous paragraph loading, and live Gross/Net WPM, CPM, Accuracy, and Error tracking.
- Implemented an **interactive virtual keyboard** with Shift-aware next-key highlighting, per-keystroke correct/incorrect visual feedback, dark/light theme toggling, and synthesized keystroke audio via the **Web Audio API** (`AudioContext`).
- Developed a **Node.js/Express REST backend** with **MongoDB/Mongoose** (`User` and `Test` schemas), **`bcryptjs`** password hashing, and **JWT middleware** for user registration, login, saving test results, fetching user stats/history, and querying top-10 leaderboard records.
- Built a **user performance dashboard** displaying Average WPM, Best WPM, and Total Tests Taken alongside a **Chart.js** line chart tracking WPM progression over time.

**Tech:** JavaScript · HTML5 · CSS3 · Chart.js · Web Audio API · Node.js · Express.js · MongoDB · Mongoose · JWT · Bcrypt.js

---

## 🧠 Competitive Programming

| Platform | Achievement |
|----------|-------------|
| **LeetCode** | Knight · 1972 · 750+ problems |
| **Codeforces** | Specialist · 1424 · 250+ problems |
| **CodeChef** | 3-Star · 200+ problems|

---

## 🎓 Education

**Indian Institute of Engineering Science and Technology, Shibpur**

B.Tech in Computer Science  
2024 – 2028 · **CGPA: 8.43/10**

**Hansraj College, University of Delhi**

B.Sc. (Hons.) Mathematics  
2023 – 2024

---

## 🌟 Leadership & Extracurriculars

**Peer Mentor – Data Structures & Competitive Programming**

- Mentored a cohort of **40+ peers and junior students** in Data Structures, Object-Oriented Programming, and algorithmic problem-solving.
- Communicated complex programming concepts through systematic explanations and collaborated with peers in **CodeIIEST** to analyze, debug, and optimize **C++** solutions for computational challenges.

**Fitness & Sports**

- Passionate about **gym training** and **running** to stay active and build strength and endurance.
- Enjoy playing competitive and recreational sports including **cricket**, **sprint racing**, **table tennis**, and **volleyball**.

---

## 📫 Connect With Me

[LinkedIn](https://www.linkedin.com/in/vishesh-kumar-58098a328) ·
[LeetCode](https://leetcode.com/u/vishesh004/) ·
[Codeforces](https://codeforces.com/profile/IronMindY)
[GitHub](https://github.com/vishesh-git-account)