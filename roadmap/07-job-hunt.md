# Phase 7: Job Hunt (Days 142–154)

**Context from the data:** in the 390-posting analysis only about 1% of AI engineer roles were junior, and the median asked for 5 years of experience ([source](https://dev.to/ali_82f3409ed625e8ba8515b/ai-engineer-roadmap-2026-what-390-job-postings-actually-require-3jdo)). So you can't win on years. You win on **proof**: deployed systems with measured results, public writing, and sharp interviews. You've been building that proof for 141 days. Now package it and go after the right openings.

**Where to aim (highest odds first):**
1. **AI-first startups** (seed to Series C): they care about shipped work more than years. Find them via YC's Work at a Startup, Wellfound, LinkedIn, and founders on X/LinkedIn.
2. **GCCs and product companies in India** hiring "AI Engineer / GenAI Engineer / Applied AI Engineer". Larger volume, structured interviews.
3. **Forward Deployed Engineer (AI)** roles: a fast-growing title that blends customer work and building. Your end-to-end capstones fit it well.
4. **Remote roles at US/EU startups**: highest pay (US base $150k–$250k per the analysis above), hardest to get. Open source contributions and a strong blog help a lot here.
5. **Internal moves**: if you already have a SWE or data job, volunteer for the AI project at your company. This is often the fastest route of all.

---

### Day 142 · Resume & portfolio
- **One-page resume.** Order: Projects (SupportCopilot, AnalystAgent, DocuMind, LocalLens), Skills, Experience, Education.
- Every project bullet follows **what you built + tech + measured result**. Use the templates at the end of the Phase 4–6 files with your real numbers.
- Skills section mirrors job-posting words: Python, LLMs, RAG, Agents (LangGraph), MCP, Evals (LLM-as-judge, RAGAS), PyTorch, Hugging Face, fine-tuning (LoRA/QLoRA), vLLM, FastAPI, Postgres/pgvector, Docker, Kubernetes, AWS, Terraform, CI/CD, Langfuse.
- **Portfolio site** (one page): a 2-line intro, 4 project cards (demo link, GitHub, video, metrics), blog links.
- **GitHub:** pin the 6 capstones; a profile README; every pinned repo has a demo GIF and a metrics table at the top.
- **Done when:** 3 people (ideally one working engineer) have reviewed the resume and you've fixed their comments.

### Day 143 · LinkedIn & public presence
- Headline: "AI Engineer | RAG, Agents, Evals | Built production LLM systems on AWS".
- Featured section: SupportCopilot video, DocuMind blog, "How LLMs work without math" blog (Capstone 3).
- Review your ~22 weekly posts; write a "154 days to AI engineer: what I built and measured" post with links.
- Turn on "Open to work" (visible to recruiters only, if you prefer).
- **Done when:** your profile tells your story in 10 seconds of scrolling.

### Day 144 · Interview prep: ML & deep learning fundamentals
Prepare crisp 1–2 minute answers (write them down, then say them out loud):
- Bias-variance; overfitting and how to detect and fix it; precision vs recall with examples; cross-validation; data leakage.
- How a model learns, in plain words: loss, gradient descent ("walk downhill"), what backpropagation is for. You won't be asked to derive anything in an AI engineer interview; explaining the idea is enough.
- Embeddings and cosine similarity; attention (Query/Key/Value) as a picture; transformer block as boxes and arrows; tokenization quirks; KV cache; temperature/top-p.
- Pretraining → SFT → RLHF/DPO; why LLMs hallucinate; quantization; LoRA.
- **Done when:** you can answer 30 of these questions without notes. Record yourself for 5 of them.

### Day 145 · Interview prep: LLM, RAG, agents, evals
- RAG: chunking choices, hybrid search, reranking, eval metrics, "RAG gives wrong answers, how do you debug it?" (retrieval vs generation), long context vs RAG, multi-tenant security.
- Agents: workflow vs agent, tool design, memory, human-in-the-loop, MCP vs A2A, the compounding-error math, agent evals, pass^k.
- Evals: golden sets, LLM-as-judge and validating it, online vs offline, eval gates in CI.
- Production: cost reduction levers, latency (TTFT), caching, routing, fallbacks, observability, prompt injection defenses.
- Fine-tuning: when and when not; your 4-way TicketTriage table.
- **Done when:** for each topic you have a "here's what I did in project X" story with a number.

### Day 146 · Mock AI system design #1
- Do 2 designs out loud with a timer (45 min each), ideally with a peer (find one in AI Discord/LinkedIn communities, or practice with an LLM acting as interviewer, then self-review against your Day 133 framework).
- Topics: "Design a customer-support chatbot for a bank" and "Design enterprise search over Google Drive + Slack with permissions".
- **Done when:** you've written down what you missed and fixed it in your framework notes.

### Day 147 · Coding round prep
- You've done about 130 DSA problems since Day 17. Today, do a timed mock: 2 mediums in 60 minutes.
- Also practice **AI-flavored coding**, which is now common: "implement cosine top-k search", "implement BM25", "write a retry with backoff decorator", "implement an LRU cache", "parse and validate LLM JSON output", "write an async function that calls an API for 100 items with max 10 concurrent".
- **Done when:** you solve both mediums in time and can write the 6 AI-flavored snippets from memory.

### Day 148 · Take-home simulation
- Set a 4-hour timer: "Build a RAG Q&A API over these 50 PDFs with an evaluation report." Use a fresh doc set.
- Submit to yourself as if it were real: README, run instructions, eval table, tradeoffs, next steps.
- **Done when:** finished within 4 hours. Review what slowed you down and save reusable templates (a project skeleton, eval script, Docker setup).

### Day 149 · Mock system design #2 + behavioral
- System design: "Design an AI agent that processes 10k invoices/day into an ERP" and "Design a voice agent for clinic appointment booking".
- Behavioral: write 6 **STAR stories** from your projects: a hard bug, a tradeoff decision, a failure and what you learned, an improvement backed by data, a time you chose the simpler solution, learning something fast.
- Prepare "why AI engineering", "walk me through your best project" (2-minute and 10-minute versions), and questions to ask interviewers (for example "how do you evaluate your AI features today?").
- **Done when:** you can tell the SupportCopilot story in exactly 2 minutes.

### Day 150 · Targeting & outreach system
- Build a tracker (spreadsheet or Notion) with company, role, link, contact, date applied, status, and next step.
- List **60 target companies** across the 5 categories above. For each, read 1–2 of their AI job descriptions and note what they build.
- Write outreach templates:
  - **Referral ask** (to an engineer at the company): 4 lines covering who you are, the one project that matches their product, a link, and a specific ask.
  - **Founder/hiring manager note**: 5 lines plus a *tailored* mini-demo idea ("I built X; here's how it could apply to your Y").
- **Done when:** the tracker has 60 companies and the templates are ready.

### Days 151–154 · Apply, contribute, iterate (and continue past Day 154)
Daily routine until you're hired:
- **Applications:** 5–10 quality applications a day, each with a resume adjusted to match that job description's keywords. Quality beats spraying.
- **Outreach:** 5 referral or founder messages a day.
- **Open source (1 hour/day):** contribute to projects you've used, such as LangGraph, LlamaIndex, vLLM, RAGAS, Langfuse, MCP servers, or Unsloth. Start with docs, examples, and "good first issue" bugs. A merged PR to a well-known AI repo is a strong resume line and gets you noticed by maintainers who hire.
- **Keep building in public:** one post a week; an optional small feature on SupportCopilot each week ("added voice support", "cut cost 30% with prompt caching").
- **After every interview:** write down each question you were asked and improve your answer bank the same day.
- **Weekly review:** what's your response rate? If it's under 5% after 50 applications, the resume or targeting is the problem; get it reviewed again. If you get interviews but no offers, do more mocks.

---

## Salary negotiation basics
- Research bands first on Levels.fyi for the company and city. India ranges for reference: entry ₹8–15 LPA, mid ₹18–30 LPA, senior ₹35–65+ LPA ([CloudsPress 2026](https://www.cloudspress.com/ai-engineer-salary-in-india-and-abroad-2026-edition/)). Top product companies and well-funded AI startups pay above these bands.
- Don't give a number first if you can avoid it. If pushed, give a researched range with your target near the bottom of it.
- Competing offers are the strongest lever, so time your interview processes to finish close together.
- Negotiate total compensation (base, bonus, equity, joining bonus, learning budget), not just base.

---

## After you're hired
The field changes every few months. Keep one habit: **every month, build one small thing with a new model, tool, or technique and measure it against your old approach.** The skills from this roadmap (evals, measurement, production thinking) are what let you judge new tools quickly.
