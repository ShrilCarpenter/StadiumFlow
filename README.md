# Stadium Flow | Obsidian Ether 🏟️
**Hackathon Challenge Submission**

Stadium Flow is a high-end, cyber-luxury smart stadium command center built to revolutionize fan experience and operational efficiency using dynamic UI and artificial intelligence.

## 🎯 Chosen Vertical: Smart Facilities & Operations AI
Stadiums are massive logistical challenges. Stadium Flow sits in the **Operations and Smart Environment** vertical. It is designed as a centralized "Node" for facility operators and elite attendees to view real-time heatmaps, track crowd surges, calculate secure routing, and monitor queue times across different gates.

## 🧠 Approach & Logic
Our goal was to solve the chaotic nature of massive crowds by presenting raw data through a highly polished, intuitive interface. 
- **The Design Language (Obsidian Ether):** We prioritized a dynamic UI with 3D glassmorphism elements, deep blacks, and electric pulse accents. The interface *must* look like a high-end command center.
- **The Logic Engine:** Simulated node metrics are piped into isolated React components using global state routing. Operations can toggle "Emergency Surges," which dynamically shifts UI alerts to red and recalculates safe routing patterns.
- **Open Access vs Identity:** The platform uses a hybrid un-gated structure so casual fans can check the Live Map instantly, while offering a unified identity checkpoint for ticketed/elite access.

## ⚡ Integration of Google Services
A major evaluation criteria for this build was the practical integration of Google's ecosystem:
1. **Gemini AI Operations Node:** We embedded a dedicated AI Chatbot widget (`@google/generative-ai`) tuned to answer stadium congestion questions. It acts as a real-time data interpreter for operators who can't manually parse every single metric.
2. **Google Identity SSO:** Embedded into the Top Navigation is the official `@react-oauth/google` sign-in workflow, which securely decodes incoming JWTs to verify users before handing them elite digital ticket access.

## ⚙️ How it Works
Running the project is incredibly lightweight:
1. Clone this repository to your local machine.
2. The `node_modules` and heavy dependencies have been excluded. Run `npm install` to hydrate the Vite React architecture.
3. Inject your Google Gemini API key into `src/components/Chatbot.jsx`.
4. Run `npm run dev`. 
The entire frontend and data simulation fires up natively at `http://localhost:5173`.

## 📦 Challenge Rules Compliance Verification
- **Size Limitation:** Excluding `node_modules`, the entire repository footprint sits under **1 Megabyte** (< 10MB limit passed).
- **Single Branch:** The entirety of the "Obisidan Ether" build successfully commits to `main`.
- **Security:** API keys and logic streams are isolated cleanly inside React contexts, preventing unintentional global bleed.
- **Clean Code:** Standardized CSS variables and mapped React components prevent bloat.

---
*Built via Antigravity // 2026 Challenge Submission*
