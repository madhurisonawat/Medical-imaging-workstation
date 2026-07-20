# Clinical Intelligence Workstation (RAG-Augmented Decision Support Portal)

A high-performance, real-time clinical decision support portal built using a **Retrieval-Augmented Generation (RAG)** pipeline. The application accepts complex clinical symptom prompts, queries a localized medical dialogue vector space using **LlamaIndex**, and leverages an asynchronous **WebSocket tunnel** to stream contextual, translated English clinical evaluations back to a responsive, dark-themed React workspace.

![React Workspace Dark Theme](https://img.shields.io/badge/UI-React_JS-61dafb?style=for-the-badge&logo=react)
![FastAPI Worker Architecture](https://img.shields.io/badge/Backend-FastAPI-009688?style=for-the-badge&logo=fastapi)
![LlamaIndex Core Ecosystem](https://img.shields.io/badge/RAG-LlamaIndex-6f42c1?style=for-the-badge&logo=python)
![Local LLM Inference Engine](https://img.shields.io/badge/Local_AI-Ollama-white?style=for-the-badge)

---

## 🏗️ Architecture Blueprint & Core Design Patterns

The architecture utilizes a strict decoupling of layers to achieve high performance and maintainable state management:

1. **Persistent WebSocket Communications Async Channel:** Instead of high-overhead REST polling loops, communication runs over a persistent WebSocket session (`ws://localhost:8000/ws/chat`), minimizing streaming latency.
2. **Decoupled Client UI Design & State Preservation:** The React workspace operates independently of the data source structures. It handles real-time chunk aggregation using isolated mutable references (`useRef`), completely bypassing classic React state race conditions and stale variable closure stutters.
3. **Intent Routing and Context Thresholding Guardrails:** The backend features a semantic router. Simple pleasantries (e.g., "Hi", "Hello") bypass the database vector search completely to prevent hallucinations. Real clinical queries are evaluated against a cosine similarity score threshold (set to `> 0.4`); weak matches gracefully fall back to general medical knowledge.
4. **Dedicated Embedding vs. Generation Models split:** To avoid common 501 vector errors in local environments, the system splits workloads: it utilizes `nomic-embed-text` exclusively for lightning-fast high-dimensional array math, while reserving `llama3.2` for text synthesis and real-time Chinese-to-English translation.

---

## 🛠️ Technology Stack & Dependencies

### Frontend Layer
* **React JS (ES6+)** — Component-driven client architecture.
* **Persistent Web Storage (`localStorage`)** — Session management tracking for past multi-turn consult histories natively in-browser.
* **Pure Inline Glassmorphism UI Components** — Styled viewport featuring reactive UI button lockouts during active stream buffers.

### Backend Pipeline
* **FastAPI (Python)** — High-performance ASGI framework handling asynchronous lifespan events.
* **LlamaIndex Core** — Context extraction framework managing data parsing and vector cache persistence (`./storage`).
* **Hugging Face Datasets** — Integrated with `AngelWarmSmile123/deep-medical-health-dialogue-zh` for rich clinical domain knowledge.
* **Ollama Client Async** — Local non-blocking endpoint connecting generation pipelines directly to local hardware.

---

### demo link
medical-imagining-workstation.netlify.app
<img width="1672" height="836" alt="image" src="https://github.com/user-attachments/assets/601d264d-f6bf-4bc5-85e6-ab0c46cad05d" />
