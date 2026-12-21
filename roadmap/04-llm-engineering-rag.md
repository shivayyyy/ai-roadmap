# Phase 4: LLM Engineering, Evals & RAG (Days 61–89)

**Why this phase exists:** this is the core of the job. LLMs appear in 63% of postings, evals in 56%, and RAG in 40.1% of all AI jobs. Every domain (legal, healthcare, finance, enterprise) has the same problem of too much information and no way to find what's needed, and RAG is the standard fix. **Evals are what separate hired candidates from people who only built a chatbot.**

**Budget:** about $10–20 of API credits covers this whole phase if you use small models (GPT-4o-mini class, Claude Haiku class, Gemini Flash class) for development. Use Ollama local models where you can. Set hard spending limits in every provider dashboard.

**Reading:** from today, read one chapter per week of Chip Huyen's *AI Engineering*.

**Phase outcome:** you can build a RAG system, **measure** its retrieval and answer quality, improve it with evidence, and run it cheaply in production.

---

### Day 61 · LEARN · LLM APIs from the ground up
- **Intuition:** an LLM API is a function `messages → next tokens`. The model has no memory between calls. **You** resend the conversation each time, which is why long chats get expensive. The system prompt is the standing instruction; user/assistant messages are the transcript.
- **Learn:** OpenAI, Anthropic, and Gemini SDKs (learn the differences in message format); roles; parameters (temperature, max_tokens, top_p, stop sequences); streaming; usage and token counting; pricing (input vs output vs cached tokens); rate limits and 429s; model families (frontier vs small vs reasoning models) and choosing by task; the OpenAI-compatible API format used by Ollama, vLLM, OpenRouter, and others; LiteLLM as a unified client.
- **Practice:** send the same prompt to 3 providers plus one local Ollama model and compare answers, latency, and cost.
- **Done when:** you can explain why output tokens cost more than input tokens (recall the KV cache and decode phase from Day 49).

### Day 62 · BUILD · Multi-provider LLM client library
- **Build:** your own small `llm_client` package: one `chat()` interface over 2+ providers and Ollama.
- **Features:** async + streaming; retries with backoff on 429/5xx (Day 7); timeouts; **automatic fallback** to another provider; per-call logging of model, tokens, latency, and cost in ₹ and $ to SQLite; a `cost_report` command.
- **Done when:** you kill one provider's API key and calls still succeed through the fallback. *(You'll use this client in every later project.)*

### Day 63 · LEARN · Prompt & context engineering
- **Intuition:** the model only knows what's in its context window right now. Prompting is writing a clear brief for a very smart new intern with zero context about your company. **Context engineering** means deciding exactly what goes into that window (instructions, examples, retrieved docs, tool results, history) and what stays out.
- **Learn:** clear instructions and role; delimiters/XML tags; few-shot examples (and how they bias outputs); chain-of-thought vs reasoning models; asking for a format; prompt templates (Jinja); "lost in the middle" with long context; prompt caching (put stable content first); prompt versioning; Anthropic's and OpenAI's prompt engineering guides.
- **Practice:** rewrite 3 bad prompts into good ones.
- **Done when:** you can list 5 concrete techniques and when each helps.

### Day 64 · BUILD · Prompt lab: TicketTriage v3 (LLM zero/few-shot)
- **Build:** classify your **frozen TicketTriage test set** with an LLM: zero-shot, then few-shot (5 examples), then few-shot with label descriptions.
- **Features:** run the prompt variants × 2 models; a results table of macro-F1, cost per 1000 tickets, and p95 latency; **add the v3 rows to the comparison table** alongside TF-IDF (v1) and DistilBERT (v2).
- **Done when:** you can say with numbers whether the LLM beats DistilBERT and what it costs per month at 100k tickets.

### Day 65 · LEARN · Structured outputs & function calling basics
- **Intuition:** apps need data, not prose. Structured output forces the model to return JSON matching a schema, so your code can trust it. This is the bridge from "chatbot" to "software component".
- **Learn:** JSON mode vs strict structured outputs (schema-constrained decoding); Pydantic models as schemas; the `instructor` library; validation and retry on failure; enums to constrain labels; optional fields and "unknown" values to reduce hallucination; extraction from PDFs (text extraction with `pymupdf`, or sending page images to a vision model).
- **Practice:** extract `{name, email, skills[], years_experience}` from 3 resumes.
- **Done when:** you can explain why "constrained decoding" can't produce invalid JSON.

### Day 66 · BUILD · Invoice / resume extractor
- **Build:** PDF → structured JSON extractor for invoices (or resumes). Collect or generate 25 sample documents and hand-label the ground truth JSON for each.
- **Features:** a Pydantic schema with nested line items; text path vs vision path (page images); a validation retry loop; a FastAPI endpoint `POST /extract`.
- **Done when:** it processes all 25 documents without a crash. *(Measuring accuracy is tomorrow's job.)*

### Day 67 · LEARN · Evals I: how to measure LLM systems
- **Intuition:** "it looks good" is not a metric. LLM output varies, so you need a test set (**golden dataset**) and automatic graders, like unit tests for AI. Use cheap exact checks where possible, and an **LLM-as-judge** with a clear rubric where you can't. Always check the judge against your own labels, because judges have biases (length, position, self-preference).
- **Learn:** error analysis first (read 50 outputs and categorize failures before writing metrics); code-based evals (exact match, field-level F1, regex, JSON validity); LLM-as-judge (binary pass/fail beats 1–10 scales); pairwise comparison; judge-human agreement; offline vs online evals; regression testing; tools (promptfoo, DeepEval, Braintrust, or a simple pytest harness). Read Hamel Husain's posts on evals.
- **Practice:** write a 4-criterion rubric for "a good customer support reply" and test it on 10 replies.
- **Done when:** you can explain why you should validate an LLM judge against human labels.

### Day 68 · BUILD · Eval harness for the extractor
- **Build:** an eval harness for Day 66: field-level precision/recall/F1 per field, an exact-match rate per document, and an LLM-judge for free-text fields.
- **Features:** runs 3 models × 2 prompt versions; a results table (accuracy, cost/doc, p95 latency); an error-analysis section listing the top 3 failure types; a fix for the top failure and a re-run showing the improvement; a CLI `evals run --model X --prompt v2`.
- **Done when:** you have a before/after table proving one prompt change improved a specific metric. **Put this in your resume bullet.**

### Day 69 · LEARN · RAG fundamentals
- **Intuition:** an LLM is a brilliant student who hasn't read *your* company's documents. RAG is an open-book exam: (1) **ingest** (split docs into chunks, embed them, store the vectors), (2) **retrieve** (embed the question, find the nearest chunks), (3) **generate** (give the chunks to the LLM and tell it to answer only from them, with citations). Retrieval quality caps answer quality: garbage in, garbage out.
- **Learn:** the full RAG pipeline; embedding model choice (OpenAI `text-embedding-3`, Voyage, Cohere, BGE/E5 open models; check MTEB); vector databases (**pgvector** since you know Postgres, and **Qdrant**); approximate nearest neighbor search and the HNSW intuition (a "highway graph" that skips most comparisons); distance metrics; metadata storage; grounding prompts and citation formats; RAG vs long context vs fine-tuning.
- **Practice:** draw the RAG pipeline and mark where things can fail (at least 6 failure points).
- **Done when:** you can explain why your Day 24 brute-force search wouldn't scale to 100M vectors and what HNSW does instead.

### Day 70 · BUILD · Naive RAG from scratch (no framework)
- **Build:** a Q&A system over a real document set. Good options: RBI circulars, an Indian tax guide, your university handbook, a big open-source project's docs, or company 10-K filings.
- **Features:** PDF/HTML parsing → fixed-size chunks with overlap → embeddings → pgvector or Qdrant (Docker) → top-k retrieval → an answer with `[1][2]` citations → "I don't know" when the context lacks the answer. All with your own `llm_client`, no LangChain.
- **Done when:** it answers 10 questions with correct citations, and you've noted 3 cases where it fails.

### Day 71 · LEARN · Chunking & document ingestion
- **Intuition:** chunks are the units the system can find. Too small and they lose context ("it increased 20%"... what did?). Too large and the embedding becomes a blurry average that matches nothing well. Real documents have tables, headers, and lists, and splitting them blindly destroys meaning.
- **Learn:** fixed-size vs recursive vs semantic vs structure-aware chunking (by headings); overlap; parent-child chunks (retrieve small, send big); metadata (source, page, section, date) for filtering and citations; parsing tools (`pymupdf`, `docling`, `unstructured`, vision models for scanned pages); handling tables; deduplication; incremental re-indexing when documents change.
- **Practice:** chunk the same document 3 ways and eyeball which chunks still make sense when read alone.
- **Done when:** you can argue for a chunk size based on the type of question users ask.

### Day 72 · BUILD · Retrieval eval set + chunking experiment
- **Build:** create a **retrieval eval set** of 60 questions, each with its correct source chunk or page. Write 20 by hand and generate 40 with an LLM from random chunks, then review and fix them by hand.
- **Features:** compare fixed-512, recursive-800, and heading-aware chunking × 2 embedding models on **recall@5** and **MRR** (reuse the Day 34 metric code); a results table.
- **Done when:** you've picked a chunking strategy **because of the numbers**, and the README shows them.

### Day 73 · LEARN · Advanced retrieval: hybrid search, reranking, query transforms
- **Intuition:** embeddings understand meaning but miss exact terms ("error E-4012", "Section 80C"). BM25 catches exact terms but misses paraphrases. **Hybrid search** runs both and merges the results (Reciprocal Rank Fusion). Then a **reranker** (cross-encoder) reads the query and each candidate *together* and re-scores the top 50. It's slower but much more accurate, like a careful second reader. **Query rewriting** fixes vague user questions before searching.
- **Learn:** RRF formula; bi-encoder vs cross-encoder; rerankers (Cohere Rerank, `bge-reranker`, Jina); query rewriting, multi-query, HyDE (embed a hypothetical answer); metadata filtering; conversational query condensation ("what about last year?" becomes a standalone question).
- **Practice:** for 5 eval questions, look at what BM25 alone, vectors alone, and hybrid each return.
- **Done when:** you can explain why rerankers are more accurate but can't be used for first-stage search.

### Day 74 · BUILD · Hybrid search + reranker with measured gains
- **Build:** add BM25 (Postgres full-text from Day 14, or your Day 34 code) + RRF fusion + a reranker to your RAG.
- **Features:** an ablation table on your 60-question set: vector only → BM25 only → hybrid → hybrid+rerank → +query rewrite, with recall@5, MRR, and added latency for each.
- **Done when:** the table shows each step's gain and cost. A step that doesn't help gets removed, and the README says so.

### Day 75 · LEARN · RAG evaluation end to end
- **Intuition:** a RAG system can fail in two places. **Retrieval** can fail (the right chunk wasn't found), or **generation** can fail (the chunk was found but the LLM ignored it, misread it, or made things up). Measure both separately so you know which part to fix.
- **Learn:** retrieval metrics (recall@k, precision@k, MRR, nDCG); generation metrics: **faithfulness/groundedness** (is every claim supported by the context?), answer relevance, answer correctness vs reference, citation accuracy; RAGAS and DeepEval metrics and their limits; hallucination detection; refusing when the answer isn't in the docs; running evals in CI with thresholds.
- **Practice:** label 15 RAG answers by hand as faithful or unfaithful and correct or incorrect.
- **Done when:** given a bad answer, you can tell whether it's a retrieval or a generation failure.

### Day 76 · BUILD · Full RAG eval pipeline in CI
- **Build:** `evals/` for your RAG: retrieval metrics + LLM-judge faithfulness and correctness (validated against your 15 hand labels; report the agreement %) + an "unanswerable questions" set (10 questions not covered by the docs, where the system should refuse).
- **Features:** a GitHub Action that runs a 20-question smoke eval on every PR and **fails if faithfulness or recall drop below thresholds**; a markdown report posted as a CI artifact.
- **Done when:** a PR that breaks the prompt turns CI red. *(Very few junior candidates have this. Mention it in interviews.)*

### Day 77 · LEARN · Frameworks: LangChain & LlamaIndex
- **Intuition:** frameworks save boilerplate but hide what's happening. You built RAG by hand first so you know what they do underneath. Many teams use them and many job descriptions mention them, so you need to be fluent, but you should also be able to explain when you'd skip them.
- **Learn:** LlamaIndex (readers, node parsers, indexes, retrievers, query engines); LangChain basics (LCEL, retrievers, document loaders); integrations with vector DBs; where frameworks hurt (debugging, version churn, hidden prompts).
- **Practice:** LlamaIndex starter tutorial on your documents.
- **Done when:** you can list 2 pros and 2 cons of using a framework vs your own code.

### Day 78 · BUILD · Rebuild your RAG in LlamaIndex and compare
- **Build:** the same pipeline (hybrid + rerank) in LlamaIndex, evaluated on the **same eval set**.
- **Features:** a comparison of metrics, lines of code, latency, and how easy it was to debug; read the framework's default prompts and note what they do.
- **Done when:** your README has an honest "framework vs custom" verdict.

### Day 79 · LEARN · Advanced RAG patterns
- **Intuition:** basic RAG breaks on questions like "compare policy A and B" (needs multiple searches), "what changed since 2024?" (needs dates), and "who reports to whom?" (needs relationships). Advanced patterns fix specific failures. Only add one when your eval shows that failure.
- **Learn:** **contextual retrieval** (prepend an LLM-written context sentence to each chunk before embedding); parent-document retrieval; query decomposition for multi-hop questions; **GraphRAG** / knowledge graphs (when relationships matter); time and metadata filtering; agentic RAG preview (the model decides when and what to search, covered in Phase 5); long-context models vs RAG tradeoffs (cost, latency, accuracy); multimodal RAG (tables and charts as images).
- **Practice:** go through your Day 76 failures and map each to the pattern that would fix it.
- **Done when:** you have a "failure → fix" table in your notes.

### Day 80 · BUILD · Contextual retrieval + multi-hop experiment
- **Build:** implement contextual retrieval (use a small model, with prompt caching on the full document to save cost) and query decomposition for comparison questions.
- **Features:** add 10 multi-hop questions to the eval set; ablation table; indexing cost in $ for contextual retrieval.
- **Done when:** you can say with numbers whether each technique is worth its cost on *your* data.

### Day 81 · LEARN · Building the LLM app experience
- **Intuition:** users judge AI apps by speed and trust. **Streaming** makes a 5-second answer feel instant. **Citations** with clickable sources build trust. **Conversation memory** must be managed: summarize or trim old turns, or costs explode. **Feedback buttons** (👍/👎) produce real eval data for free.
- **Learn:** Server-Sent Events from FastAPI; frontend options (Streamlit/Gradio for speed, or Next.js with the Vercel AI SDK if you want a full-stack edge; many roles want some web skills); chat history storage; history trimming and summarization; rendering citations; feedback capture; basic auth.
- **Practice:** stream tokens from FastAPI to a browser page with SSE.
- **Done when:** you can explain SSE vs WebSockets for LLM streaming.

### Day 82 · BUILD · Chat UI with streaming and citations
- **Build:** a chat front-end for your RAG with streaming answers, clickable citations that show the source chunk and page, a conversation list, and 👍/👎 feedback stored in Postgres.
- **Features:** follow-up questions work (query condensation from Day 73); history trimmed to a token budget.
- **Done when:** a friend can use it without instructions and their feedback lands in your DB.

### Day 83 · LEARN · Cost, latency & caching
- **Intuition:** at scale, cost and latency *are* the product. The tools: don't call the LLM at all (cache), call a smaller model when you can (routing), send fewer tokens (compress context), and reuse computation (prompt caching). A 10× cost cut is often possible and makes a great interview story.
- **Learn:** exact cache vs **semantic cache** (embed the query; if it's very similar to a past one, reuse the answer, with a threshold tradeoff); provider prompt caching; model routing (a classifier or small LLM decides easy → cheap model, hard → big model); batch APIs (about 50% cheaper for offline jobs); time-to-first-token vs total latency; parallel retrieval; token budgets per request; cost per query and per user.
- **Practice:** estimate the monthly cost of your RAG at 10k queries/day with the current design.
- **Done when:** you can list 5 cost-reduction levers in order of effort.

### Day 84 · BUILD · Semantic cache + model router
- **Build:** add Redis or pgvector semantic caching and a router (easy → small model, hard → large) to your RAG.
- **Features:** tune the cache similarity threshold on paraphrase pairs (measure wrong-cache-hit rate); **re-run your full eval** to show quality held; a before/after table of cost per query, p50/p95 latency, and quality.
- **Done when:** you show something like "cost −60%, quality −1%" with real numbers. 🎉 You're past the halfway mark. Write a LinkedIn post about the journey so far.

---

## 🏆 Capstone 4 (Days 85–89): DocuMind, production RAG

**Pitch:** a production-quality "chat with your documents" system for a specific domain, with a measured eval suite, hybrid retrieval, citations, cost controls, and deployment. **This is your most important project for the AI-First job market.** Pick a domain that matches the companies you're targeting: fintech (RBI/SEBI circulars), legal (Indian contract law, bare acts), healthcare (public clinical guidelines), developer tools (docs of a big OSS project), or HR policy.

### Day 85: Production ingestion pipeline
- Upload API → background ingestion job → parse (docling/pymupdf) → structure-aware chunking → contextual embeddings → pgvector + BM25 index.
- Document versioning: re-uploading a changed document only re-indexes changed chunks (hash-based). Delete removes its chunks.
- Multi-tenant: each user or org only searches its own documents (metadata filter, tested).

### Day 86: Retrieval + generation
- Query condensation → hybrid search → rerank → grounded answer with citations → refusal when the answer isn't supported.
- Streaming SSE endpoint; semantic cache; model router; your `llm_client` with fallback.

### Day 87: Evals + guardrails
- 100+ question eval set (hand-written, synthetic and reviewed, multi-hop, unanswerable).
- Metrics: recall@5, MRR, faithfulness, correctness, refusal accuracy, cost/query, p95 latency.
- CI eval gate (Day 76). Basic guardrails: reject prompt-injection attempts found inside documents, PII redaction in logs.

### Day 88: UI + deploy
- Chat UI with citations and source preview, document manager page, feedback buttons.
- Docker Compose (api, worker, postgres+pgvector, redis, ui), then deploy to Render/Railway/Fly (or AWS, covered properly in Phase 6).
- **Bonus integration:** connect LinkVault (Capstone 1) so users can "chat with their saved links".

### Day 89: Ship it like a product
- README: architecture diagram, **metrics table**, ablation history (how each decision moved the numbers), cost per 1k queries, known limitations, and a demo GIF.
- 3-minute Loom demo video.
- Blog post: "Building a production RAG system: what moved the metrics and what didn't".

**Done when:** live URL + CI eval gate + metrics table + video.

**Resume bullet template:** *"Built DocuMind, a production RAG system over 2,000+ regulatory PDFs. Hybrid retrieval with reranking raised recall@5 from 0.62 to 0.89, a semantic cache and model routing cut cost per query by 58%, and CI eval gates block regressions in faithfulness."* (Use your real numbers.)

**Interview talking points:** chunking choice backed by data, why hybrid, reranker tradeoffs, retrieval vs generation failures, how you validated the LLM judge, cache threshold tuning, multi-tenant filtering security, cost math.
