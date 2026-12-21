# AI Engineer Roadmap: Zero to Job-Ready in 154 Days

Days alternate: a **LEARN** day for one concept (intuition first), then a **BUILD** day where you make a project with it. After each major block you build a capstone that goes on your resume. Phases 1–4 learn on odd days; Phases 5–6 learn on even days.

| File | Phase | Days |
|---|---|---|
| [01-python-and-engineering.md](01-python-and-engineering.md) | Python, APIs, SQL, Docker, Git | 1–22 |
| [02-practical-ml.md](02-practical-ml.md) | Practical ML with scikit-learn, metrics, serving | 23–40 |
| [03-deep-learning-transformers.md](03-deep-learning-transformers.md) | How neural nets and LLMs work (visual, no math), PyTorch, Hugging Face, open models | 41–60 |
| [04-llm-engineering-rag.md](04-llm-engineering-rag.md) | LLM APIs, prompting, structured output, evals, RAG | 61–89 |
| [05-agents.md](05-agents.md) | Tool calling, LangGraph, MCP, multi-agent, safety | 90–116 |
| [06-finetuning-llmops-deploy.md](06-finetuning-llmops-deploy.md) | LoRA, vLLM, LLMOps, cloud, CI/CD, system design | 117–141 |
| [07-job-hunt.md](07-job-hunt.md) | Resume, interviews, applying | 142–154 |

---

## 1. Which job this roadmap targets

"AI Engineer" covers three different jobs. An analysis of 9,760 job descriptions from Feb–Nov 2026 ([Alexey Grigorev, AI Engineering Field Guide](https://github.com/alexeygrigorev/ai-engineering-field-guide/blob/main/role/README.md)) found:

- **AI-First (68.9%)**: builds RAG systems, agents, and LLM features. **This is the target.**
- **AI-Support (25.7%)**: builds platforms and infra for AI teams.
- **ML (4.5%)**: traditional ML under a new title.

Other roles this plan also prepares you for: **Applied AI Engineer, LLM Engineer, Forward Deployed Engineer (AI)**, and with extra work, **ML Engineer**.

### What the postings ask for

From an analysis of 390 AI engineer postings across 69 companies in July 2026 ([dev.to / LogicStack](https://dev.to/ali_82f3409ed625e8ba8515b/ai-engineer-roadmap-2026-what-390-job-postings-actually-require-3jdo)):

| Skill | % of postings | Where in this plan |
|---|---|---|
| LLMs | 63% | Phases 3–4 |
| Python | 59% | Phase 1 |
| Evals | 56% | Days 31, 67–68, 75–76, 106–107, plus every capstone |
| Agents | 50% | Phase 5 |
| PyTorch | 33% | Phase 3 |
| RAG | 26% | Phase 4 |
| Fine-tuning | 26% | Phase 6 |

The larger field-guide dataset adds:
- Python appears in 71.6% of jobs, AWS in 39.3%, RAG in 40.1%, CI/CD in 36.9%.
- 61.8% of AI-First roles explicitly require **evaluation skills** (rising to 69.3% by November 2026). Evals are what separate you from people who just built a chatbot.
- 71% of AI-First roles combine GenAI with production skills (Docker, Kubernetes, CI/CD).
- Only 3.2% of AI-First roles list fine-tuning as a main responsibility, so this plan teaches it late and briefly.
- 97.4% of roles are applied/production. Only 2.6% are research.

### Salaries (2026)

| Market | Level | Pay | Source |
|---|---|---|---|
| India | Entry | ₹8–15 LPA | [CloudsPress 2026](https://www.cloudspress.com/ai-engineer-salary-in-india-and-abroad-2026-edition/) |
| India | Mid | ₹18–30 LPA | same |
| India | Senior | ₹35–65+ LPA | same |
| India | ML Engineer median TC | ₹34.8 LPA | [HeroHunt, citing Levels.fyi](https://www.herohunt.ai/blog/hire-ai-engineers-in-india-2026-cost-sourcing-setup/) |
| India | AI Engineer median TC, New Delhi / Hyderabad | ~$19.2k / ~$17.6k | [Levels.fyi Delhi](https://www.levels.fyi/t/software-engineer/title/ai-engineer/locations/new-delhi-ind), [Levels.fyi Hyderabad](https://www.levels.fyi/t/software-engineer/title/ai-engineer/locations/hyderabad-ind) |
| US | Base salary | $150k–$250k (median ~$175k) | [dev.to analysis](https://dev.to/ali_82f3409ed625e8ba8515b/ai-engineer-roadmap-2026-what-390-job-postings-actually-require-3jdo) |
| US | Senior TC median | $380k | [Levels.fyi benchmark](https://www.levels.fyi/benchmark/roles/ai-engineer) |

The same analysis reports that agents, evals, and fine-tuning skills carry a 25–45% pay premium.

**Reality check.** In the 390-posting analysis only about 1% of roles were junior, and the median asked for 5 years of experience. A certificate won't get you hired. Shipped, deployed, measured projects plus a public trail (GitHub, blog posts) will. The best entry points are AI startups, GCCs in India, internships, Forward Deployed roles, and moving into AI from an existing SWE or data job. The capstones are designed around this.

### What this plan deliberately skips
- TensorFlow/Keras (18% of postings and falling)
- **Math beyond plain-word intuition.** No calculus, no linear algebra courses, no formulas to derive. The few ideas you need (vectors and similarity, probability and temperature, precision and recall) are explained as pictures inside practical days and used through libraries. Only 2.6% of roles are research, and that's where heavy math is needed. If you later want ML Engineer or research roles, add math then.
- Building neural networks, attention, or tokenizers from scratch
- Deep computer vision, reinforcement learning, GANs
- Training large models from scratch
- Learning five agent frameworks. You learn one (LangGraph) properly and know the others exist.

---

## 2. How each day works (~3–4 hours)

Six days a week. Take day 7 off or use it to catch up. 154 working days is about 6 months.

### LEARN day
1. **Intuition first (30 min):** watch the visual explanation and answer "what problem does this solve and why does it work?" in plain words.
2. **Core concept (60–90 min):** docs, chapter, or course section.
3. **Code-along (60 min):** type the small example yourself. Don't copy-paste.
4. **Feynman notes (20 min):** write a `notes/dayNN.md` explaining the concept to a 15-year-old in under 200 words, plus one diagram. If you can't, re-do step 1.

### BUILD day
1. **Spec (15 min):** write the features list and "done when" in the project README before coding.
2. **Build (2–2.5 h):** no tutorials open. Docs and search are allowed.
3. **Ship (30 min):** push to GitHub with a README covering what, how to run, a screenshot, and what you learned.
4. **Reflect (10 min):** one line on what broke and how you fixed it.

### Daily non-negotiables (from Day 17 on)
- **1 DSA problem** (20–30 min). Most AI engineer interviews still have a coding round.
- **Commit to GitHub every day.** Your contribution graph is part of your resume.

### Weekly habit
- Every Sunday, write one short LinkedIn or blog post about what you built. By Day 154 you'll have about 22 public posts, which brings recruiters to you.

---

## 3. Capstones (your resume)

| # | Day | Capstone | What it proves |
|---|---|---|---|
| 1 | 19–22 | **LinkVault**: read-later API (FastAPI, Postgres, async fetch, Docker, CI, deployed) | You are a real software engineer |
| 2 | 37–40 | **TicketTriage v1**: support ticket classifier, MLflow, served API, UI | ML fundamentals, metrics, serving |
| 3 | 57–60 | **LocalLens**: private search over your notes, PDFs, photos and voice memos on open models, with hybrid search, a recall eval, and a "how LLMs work without math" blog post | Embeddings, open models, and you can explain LLMs clearly |
| 4 | 85–89 | **DocuMind**: production RAG with hybrid search, reranking, citations, an eval suite in CI, caching, deployed | The #1 skill in postings |
| 5 | 112–116 | **AnalystAgent**: multi-agent text-to-SQL and analysis via MCP, with guardrails, tracing, and agent evals | Agents + evals + safety |
| 6 | 135–141 | **SupportCopilot (flagship)**: RAG + tool-using agent + fine-tuned small model + human approval + LLMOps on AWS | Everything, end to end, in production |

Several projects evolve across phases. TicketTriage goes TF-IDF → DistilBERT → LLM → fine-tuned SLM, and LinkVault gets semantic search and chat later. In interviews this gives you a strong story: "I solved the same problem four ways and here is the cost/quality table."

---

## 4. Core resources (all free unless marked)

| Topic | Resource |
|---|---|
| Python | Official Python tutorial; *Automate the Boring Stuff* (free online) |
| ML ideas in plain words | StatQuest (YouTube), short videos only |
| How LLMs work (no math) | Andrej Karpathy, *Intro to Large Language Models* and *Deep Dive into LLMs like ChatGPT* (YouTube) |
| Transformers visual | Jay Alammar, *The Illustrated Transformer*; 3Blue1Brown, *Neural Networks* series ch. 1–2 and 5–6 (watch for the pictures) |
| Hugging Face | huggingface.co/learn (NLP/LLM course) |
| LLM apps | DeepLearning.AI short courses; OpenAI, Anthropic, and Google cookbooks |
| Agents | Anthropic, *Building Effective Agents*; LangGraph docs / LangChain Academy |
| MCP | modelcontextprotocol.io |
| Evals | Hamel Husain's eval blog posts; RAGAS docs |
| Big-picture book (paid) | Chip Huyen, *AI Engineering* (O'Reilly). Read one chapter per week from Day 61 |
| DSA | NeetCode 150 |

---

## 5. Rules that make this work
1. **Don't skip build days.** Building is where the learning sticks.
2. **If a day overflows, carry it over, but never more than 2 days behind.** If you fall further behind, cut stretch goals.
3. **Measure everything from Phase 4 on.** Every project README needs a metrics table (accuracy/recall, latency, cost per query).
4. **Deploy every capstone** to Render, Railway, Fly.io, Hugging Face Spaces, or AWS. A live link beats a repo.
5. **Use AI coding assistants on build days, but understand every line.** Interviewers will ask about it.
