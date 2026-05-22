# Flight-Agent-Intelligence ✈️🤖
> **Generative AI Travel Agent & Natural Language Booking Orchestrator**

An advanced functional prototype designed to showcase how **Product Managers** can leverage Agentic AI workflows to dramatically shorten customer search journeys, validate travel-agent requirements, and gather immediate feedback on automated booking pipelines. 

This repository consolidates a Python-based background agent powered by the **Google Gemini SDK** and **SerpApi (Google Flights)**, along with a modern, responsive React-based **Vite dashboard UI** for natural language search validation.

---

## 🧭 PMT Architecture & Design Vision

As a Product Manager, the goal of this prototype was to test a critical hypothesis: **Can natural language interfaces replace complex, multi-field search forms in travel booking without introducing friction or losing query precision?**

By building a functional end-to-end prototype, we were able to:
1. **Accelerate Requirement Gathering**: Define precise data payloads required for API-level booking integrations before committing core engineering resources.
2. **Validate LLM Extraction Accuracy**: Test the rate at which Gemini successfully extracts unstructured user prompts into structured flight search parameters (e.g. converting *"cheap flight from NYC to London next Friday"* into discrete dates and airport codes).
3. **Map AI Fallback Behaviors**: Define user experience constraints when external APIs are rate-limited or return empty availability.

### 🧬 Agentic Workflow Architecture

```mermaid
graph TD
    User([User Prompt: Unstructured Text]) -->|1. Submit Request| WebUI[React Agent Dashboard]
    WebUI -->|2. Natural Language| AgentCore[Agentic core: flight_agent.py]
    AgentCore -->|3. Extraction Instruction| Gemini[Google Gemini LLM SDK]
    
    subgraph LLM Processing (Model Fallback Cascade)
        Gemini -->|Primary: gemini-2.0-flash| SuccessParse{Parsed JSON?}
        SuccessParse -->|No: Try Fallback| Gemini15F[gemini-1.5-flash]
        Gemini15F --> SuccessParse
    end
    
    SuccessParse -->|Yes: Structured Payload| SerpApi[SerpApi: Google Flights Engine]
    SerpApi -->|4. Real-time Search| GoogleFlights[Google Flights API]
    GoogleFlights -->|5. Flight Results & Pricing| SerpApi
    SerpApi -->|6. Aggregate & Filter| AgentCore
    
    AgentCore -->|7. Check Budget Limit| BudgetCheck{Within Max Budget?}
    BudgetCheck -->|Yes: Trigger Alert| EmailAlert[SMTP Email Deal Alert]
    BudgetCheck -->|No: Log & Idle| LocalScheduler[Local Schedule Daemon: Run 6h]
    LocalScheduler -->|8. Periodic Sync| SerpApi
    
    AgentCore -->|9. Render Results| WebUI
```

---

## 🛠️ Portfolio Structure

The repository is structured into two clean, self-contained modules designed for rapid prototyping and validation:

```
Flight-Agent-Intelligence/
├── agent-core/              # Python GenAI Agent Engine
│   ├── flight_agent.py      # Core execution loop, Gemini extraction, & scheduling
│   ├── app.py               # Flask microserver for internal testing
│   ├── list_models.py       # LLM capability & API diagnostic utility
│   └── templates/           # Flask local validation pages
├── agent-dashboard/         # React-Vite UI Prototype
│   ├── src/
│   │   ├── components/      # UI components (SearchBar, FlightCard)
│   │   ├── lib/             # Mock flight search & parsing validation logic
│   │   └── App.tsx          # Main interactive demo console
│   ├── package.json         # Dashboard dependencies & scripts
│   └── vite.config.ts       # React-Vite tooling configuration
├── .env.example             # Standard template for API keys & credentials
└── .gitignore               # Multi-environment staging protections
```

---

## 🚀 Key PMT Focus Areas & Accomplishments

### 1. Robust Cascade Fallback Design (AI Resilience)
In real-world production systems, model availability and API quotas fluctuate. To prevent user-facing downtime, the agent-core implements a **Cascade Model Fallback** strategy. If the primary model `gemini-2.0-flash` fails or hits rate limits, the agent seamlessly cascades to `gemini-1.5-flash` or `gemini-1.5-flash-001` to parse the user's intent, ensuring a robust user experience.

### 2. Conversational Intent Translation
Instead of forcing users through multiple calendars, dropdowns, and checkboxes, the core uses targeted prompt engineering instructions to translate conversational prompts into strict JSON API contracts:
* **Input**: *"I want a flight from New York to London on 2025-05-10. My budget is $600."*
* **Output**:
```json
{
  "departure_id": "JFK",
  "arrival_id": "LHR",
  "outbound_date": "2025-05-10",
  "return_date": null,
  "max_price": 600
}
```

### 3. Asynchronous Deal Monitoring (Loop Optimization)
Designed an integrated automated agent loop using Python's `schedule` library. Once the user's intent is parsed, the agent operates in the background, checking prices every 6 hours and dynamically triggering a high-priority SMTP email alert ONLY when flight prices drop within the user's validated budget constraint.

---

## 🏁 Setup & Deployment Instructions

### Agent Core (Python Backend Engine)
1. Navigate to the core directory:
   ```bash
   cd agent-core
   ```
2. Create and activate a Python virtual environment:
   ```bash
   python -m venv .venv
   .venv\Scripts\activate  # Windows
   source .venv/bin/activate  # macOS/Linux
   ```
3. Install required agent dependencies:
   ```bash
   pip install google-genai google-search-results python-dotenv schedule
   ```
4. Copy the `.env.example` file to `.env` in the root folder, and fill in your keys:
   * `GOOGLE_API_KEY`: Get from Google AI Studio.
   * `SERPAPI_KEY`: Get from SerpApi.
5. Run the background agent:
   ```bash
   python flight_agent.py
   ```

### Agent Dashboard (React Frontend)
1. Navigate to the dashboard directory:
   ```bash
   cd agent-dashboard
   ```
2. Install npm dependencies:
   ```bash
   npm install
   ```
3. Launch the development server locally:
   ```bash
   npm run dev
   ```

---

## 🎨 Design & Aesthetic Excellence

The **FlightBot** frontend is crafted using a custom, high-end Tailwind layout. It features:
* **Glassmorphic Search Console**: Modern blurred borders and smooth shadows that float over the backdrop.
* **Animated Cascade Cards**: Searched flight results load with a subtle micro-animation transition.
* **Active Status Feedback**: Interactive search-bar loading indicators that simulate deep "AI reasoning" to delight the user.

---

## 🔒 Confidentiality & Privacy

> [!NOTE]
> All sensitive user credentials, personal email logins, and live production API keys have been fully stripped from this repository and migrated into non-staged `.env` variables to align with corporate security guidelines.
