# Phase 6: Fine-tuning, Open Models, LLMOps & Production (Days 117–141)

**Why this phase exists:** 71% of AI-First roles combine GenAI with production skills (Docker, Kubernetes, CI/CD, MLOps), and AWS appears in 39.3% of jobs. Fine-tuning appears in 26% of postings but is a primary responsibility in only 3.2% of AI-First roles, so you learn it well enough to **decide when it's worth it** and do it competently, without making it your identity. This phase also covers **AI system design**, which is a standard interview round.

**Compute:** Colab/Kaggle free GPUs for small fine-tunes; Modal or RunPod (pay-per-use, a few dollars) for vLLM serving. AWS free tier plus a budget alarm set **before** Day 125.

**Phase outcome:** you can fine-tune and serve an open model, run LLM apps with observability and CI/CD on AWS, and design AI systems on a whiteboard.

---

### Day 117 · LEARN · When to fine-tune + LoRA/QLoRA
- **Intuition:** prompting changes what you *ask*; RAG changes what the model *knows right now*; fine-tuning changes how the model *behaves* (format, style, a narrow skill). Fine-tune when you need a **small, cheap, fast model** to do one task as well as a big one, or a very consistent format. Don't fine-tune to add facts; use RAG for that. **LoRA** freezes the giant model and trains two small matrices whose product is a low-rank "patch" on each layer, usually well under 1% of the parameters. **QLoRA** does the same on a 4-bit quantized base, so a 7B model can be fine-tuned on a free GPU.
- **Learn:** the decision tree (prompt → few-shot → RAG → fine-tune); SFT data format (chat messages); data quality over quantity (a few hundred to a few thousand good examples is often enough for narrow tasks); LoRA rank/alpha/target modules; QLoRA; overfitting signs; catastrophic forgetting; tools (Hugging Face TRL `SFTTrainer`, PEFT, Unsloth); evaluating against the base model and against a big-model baseline.
- **Practice:** compute LoRA parameter counts for rank 8 vs 64 on a 4096×4096 matrix.
- **Done when:** you can give 3 cases where fine-tuning is right and 3 where it's wrong.

### Day 118 · BUILD · TicketTriage v4: a fine-tuned small LLM
- **Build:** QLoRA fine-tune a ~0.5–3B open model (Qwen/Llama/Gemma small) with Unsloth on Colab to output `{team, urgency, reason}` JSON for tickets. Use your training split; evaluate on the **same frozen test set** as v1–v3.
- **Features:** base vs fine-tuned vs big-API-model comparison; complete the **4-way table**: TF-IDF (v1) / DistilBERT (v2) / LLM prompting (v3) / fine-tuned SLM (v4) × macro-F1, cost per 1k tickets, p95 latency, and ops complexity; push the adapter to the Hugging Face Hub.
- **Done when:** the table is final and the README gives a recommendation per scenario (startup MVP vs 10M tickets/month vs strict data privacy). **This table is one of your best interview assets.**

### Day 119 · LEARN · Preference tuning, distillation & synthetic data
- **Intuition:** **distillation** means a big "teacher" model generates high-quality answers and a small "student" learns to copy them, so you get most of the quality at a fraction of the cost. **DPO** trains on pairs of a better and a worse answer, so the model learns preferences such as tone and safety without a full RL setup. **Synthetic data** is how most teams get fine-tuning data, but it has to be filtered or you train on garbage.
- **Learn:** teacher-student distillation; generating diverse synthetic data (seed topics, personas, difficulty levels); filtering with LLM judges and dedup; DPO data format and intuition; RLHF vs DPO vs GRPO-style RL for reasoning (concept only); provider fine-tuning APIs vs open-source; license terms on using model outputs for training (check them).
- **Practice:** design a synthetic data generation plan for the invoice extractor (Day 66).
- **Done when:** you can explain distillation and why filtering matters.

### Day 120 · BUILD · Distill the invoice extractor
- **Build:** generate about 1,000 synthetic invoices (varied layouts and edge cases) and teacher-model labels, filter them with schema validation and judge checks, fine-tune a small model, and evaluate with your **Day 68 eval harness**.
- **Features:** a table of teacher vs student vs base student (field F1, cost/doc, latency); a data-generation cost report.
- **Done when:** you can state something like "the student reaches X% of teacher quality at Y% of the cost".

### Day 121 · LEARN · Serving open models in production
- **Intuition:** an LLM server's job is to keep the GPU busy. **Continuous batching** slots new requests into the running batch the moment others finish, like a bus that picks up passengers at every stop instead of waiting until it's full. **PagedAttention** manages KV-cache memory in pages like an OS does, so more users fit. That's why **vLLM** often serves many times more requests than a naive Hugging Face loop.
- **Learn:** vLLM (OpenAI-compatible server, continuous batching, PagedAttention, LoRA adapter serving, quantized models); alternatives (SGLang, TGI, TensorRT-LLM, Ollama for local only); throughput vs latency, TTFT vs inter-token latency; GPU choice and the VRAM math (Day 49); serverless GPUs (Modal, RunPod) vs dedicated; self-host vs API cost break-even.
- **Practice:** compute the break-even point (requests/day) where a rented GPU beats API pricing for your TicketTriage workload.
- **Done when:** you can explain continuous batching and PagedAttention to a backend engineer.

### Day 122 · BUILD · Serve your fine-tuned model with vLLM + load test
- **Build:** deploy your Day 118 model with vLLM (LoRA adapter on the base model) on Modal or RunPod behind its OpenAI-compatible API, and point your `llm_client` at it.
- **Features:** load test with `locust` or `vllm bench` at 1/8/32 concurrent users; report throughput (tokens/sec), TTFT p50/p95, and cost per 1k requests; compare with the API model from v3.
- **Done when:** the benchmark table and the cost break-even analysis are in the README. Shut the GPU down afterwards.

### Day 123 · LEARN · LLMOps: running LLM apps in production
- **Intuition:** in production, models get updated, prompts change, user behavior shifts, and costs creep. LLMOps is the discipline of knowing *what changed and whether it made things worse*: version everything, watch quality continuously, and close the loop from user feedback back to your eval set.
- **Learn:** prompt versioning and management; model version pinning and migrations; online evals (sample production traffic and run judges on it); user feedback loops (👎 → review queue → new eval cases); A/B testing prompts and models; quality, latency, and cost dashboards; alerting; drift in query patterns; dataset curation from production; incident response for AI ("the bot said something bad").
- **Practice:** design the "👎 → eval set" loop for DocuMind on paper.
- **Done when:** you can describe the full lifecycle from prompt change → offline eval → canary → online eval → rollout.

### Day 124 · BUILD · Full LLMOps for DocuMind
- **Build:** add to DocuMind (Capstone 4): Langfuse tracing on every request; prompts managed and versioned in Langfuse (not hard-coded); online eval with an LLM judge on 10% of traffic (faithfulness); 👎 feedback auto-creates a review item; a script that promotes reviewed items into the eval set.
- **Features:** a dashboard (quality score, cost/day, p95 latency, 👎 rate); an A/B test of 2 prompt versions with 50/50 traffic and a results comparison.
- **Done when:** you can change a prompt in Langfuse, see it live, and compare its online scores against the old one.

### Day 125 · LEARN · Cloud for AI (AWS focus)
- **Intuition:** most companies run on a cloud (AWS shows up in 39.3% of AI jobs, Azure in 29.7%). You need to deploy containers, store files, manage secrets, and call managed LLMs without leaking money or keys. Learn AWS properly and map the concepts to Azure and GCP.
- **Learn:** IAM (users, roles, policies, least privilege); S3; container hosting (App Runner or ECS Fargate); RDS Postgres with pgvector; Secrets Manager; CloudWatch logs and metrics; Lambda for light jobs; SQS queues; **Amazon Bedrock** (managed foundation models) and awareness of Azure OpenAI / Vertex AI; VPC basics; **billing alarms**. AWS Skill Builder free courses.
- **Practice:** create an IAM role that can read only one S3 bucket, and test that it can't read another.
- **Done when:** a billing alarm is set and you can explain IAM roles vs users.

### Day 126 · BUILD · Deploy DocuMind on AWS
- **Build:** DocuMind on AWS with the API and worker on ECS Fargate (or App Runner), RDS Postgres + pgvector, document uploads in S3, ingestion triggered through SQS, secrets in Secrets Manager, logs in CloudWatch. Optionally use Bedrock as one provider in your `llm_client`.
- **Features:** least-privilege task roles; HTTPS; an architecture diagram; a monthly cost estimate.
- **Done when:** it's live on AWS and the cost estimate is in the README. Tear down expensive resources when you're done, or keep it on a minimal configuration.

### Day 127 · LEARN · CI/CD + infrastructure as code for AI
- **Intuition:** clicking around the AWS console doesn't scale and can't be reviewed. **Terraform** describes infrastructure as code, so it's reviewable, repeatable, and destroyable with one command. **CI/CD** for AI adds one stage normal apps don't have: **eval gates**. A prompt change that breaks quality must not ship, just like a failing unit test.
- **Learn:** GitHub Actions (jobs, matrices, secrets, environments, OIDC to AWS without long-lived keys); building and pushing Docker images to ECR; deploying to ECS; Terraform basics (providers, resources, variables, state, plan/apply/destroy); blue-green and canary deploys; the pipeline order (lint → unit tests → eval smoke → build → deploy staging → full eval → deploy prod).
- **Practice:** write Terraform for one S3 bucket plus an IAM role, then plan, apply, and destroy.
- **Done when:** you can explain why OIDC is safer than storing AWS keys in GitHub secrets.

### Day 128 · BUILD · CI/CD pipeline with eval gates
- **Build:** Terraform for Day 126's infrastructure (at least ECR, the ECS service, S3, SQS, and IAM). A GitHub Actions pipeline: PR → lint + tests + 20-question eval smoke; merge → build image → deploy to staging → full eval → manual approval → prod.
- **Features:** OIDC auth to AWS; an eval report as a PR comment; automatic rollback if the health check fails.
- **Done when:** a deliberately bad prompt PR is blocked by the eval gate, and a good one deploys automatically to staging.

### Day 129 · LEARN · Kubernetes for AI (working knowledge)
- **Intuition:** Kubernetes is an autopilot for containers. You declare "run 3 copies, restart them if they die, add more when CPU is high" and it keeps that true. Larger companies run AI services and GPU workloads on it. You need working knowledge, not expert level.
- **Learn:** pods, deployments, services, ingress, ConfigMaps and Secrets, resource requests and limits, health probes, Horizontal Pod Autoscaler, GPU node pools (concept), Helm basics; how vLLM and model servers are deployed on K8s (concept); `kubectl` essentials.
- **Practice:** deploy nginx on `kind` (local cluster) and scale it.
- **Done when:** you can explain deployment vs pod vs service.

### Day 130 · BUILD · Run DocuMind on local Kubernetes
- **Build:** Kubernetes manifests (or a small Helm chart) for the DocuMind API, worker, Postgres (StatefulSet, or external), and Redis on `kind`/`minikube`.
- **Features:** readiness and liveness probes; resource limits; HPA scaling the API under a locust load; secrets as K8s Secrets.
- **Done when:** you show pods scaling from 1 to 4 under load in the README (screenshot or GIF).

### Day 131 · LEARN · Reliability engineering for LLM apps
- **Intuition:** LLM APIs are slow, sometimes down, and rate-limited. User traffic is spiky. Reliable systems **queue** heavy work, **retry** safely, **fall back** to alternatives, **time out** instead of hanging, and **degrade gracefully** ("search results only, AI summary unavailable").
- **Learn:** timeouts everywhere; retries with jitter; circuit breakers; provider and model fallbacks; queues and workers (Celery/RQ/Arq with Redis, or SQS); idempotency keys; per-user rate limiting (your Day 18 token bucket, now in Redis); backpressure; streaming under load; caching layers; SLOs (for example p95 < 3s, 99.5% availability) and error budgets.
- **Practice:** list every external call in DocuMind and its timeout, retry, and fallback policy.
- **Done when:** you can explain circuit breakers and idempotency keys.

### Day 132 · BUILD · Chaos-test and harden DocuMind
- **Build:** add a Redis-backed per-user rate limiter, a circuit breaker around each LLM provider, queue-based ingestion with idempotency keys, and a graceful degradation mode.
- **Features:** a chaos test script that kills the primary LLM provider (bad key), adds 5s latency, and floods with 200 concurrent users; measure the error rate and p95 before and after hardening.
- **Done when:** under chaos, the system stays up with degraded answers instead of 500 errors, and the README has the numbers.

### Day 133 · LEARN · AI system design (interview round)
- **Intuition:** system design interviews test whether you can turn a vague product ask into a concrete, measurable, cost-aware architecture, and whether you know where it will break. Use the same framework every time.
- **Learn:** a framework: (1) clarify requirements and users; (2) define success metrics and the **eval plan**; (3) estimate scale (QPS, tokens/request, documents) and the **cost and latency budget**; (4) high-level design (ingestion, retrieval, model layer, agent/tools, storage); (5) deep dive on 2 components; (6) safety, privacy, and guardrails; (7) failure modes and fallbacks; (8) monitoring and iteration. Study cases: customer-support bot, enterprise search over 10M docs, code-review assistant, meeting summarizer, AI email triage, voice agent for appointment booking. Resources: Chip Huyen's *AI Engineering* (the chapter on AI system architecture), and public engineering blogs on production LLM systems.
- **Practice:** do one design out loud in 45 minutes with a timer.
- **Done when:** you have the framework memorized and can estimate token costs on the spot.

### Day 134 · BUILD · Write 3 system design docs
- **Build:** full design docs (2–3 pages each, with Mermaid diagrams) for (1) a customer-support AI handling 50k conversations/day; (2) enterprise search for 10M documents with permissions; (3) an AI coding assistant for a 500-engineer company.
- **Features:** each doc has requirements, a metrics and eval plan, cost math (₹/$ per month), architecture, a failure-mode table, and rollout plan. Put them in a `system-design/` folder in your portfolio repo.
- **Done when:** a friend or mentor reviews one and you can defend every number.

---

## 🏆 Capstone 6, FLAGSHIP (Days 135–141): SupportCopilot

**Pitch:** an AI customer-support platform for a (simulated) SaaS or e-commerce company, the kind of system companies are hiring AI engineers to build right now. It answers customers from the knowledge base (RAG), takes **actions** through tools (check order status, issue a refund, update an address) with **human approval** for risky ones, routes and triages tickets using your **fine-tuned small model**, and runs on AWS with full LLMOps, eval gates, guardrails, and cost dashboards. It reuses pieces of everything you've built.

### Day 135: Product spec & architecture
- `PRD.md`: users (customers, support agents, admins), core flows, success metrics (resolution rate, CSAT proxy, escalation rate, cost per conversation, p95 latency).
- `DESIGN.md`: components are a triage SLM (Day 118), a DocuMind RAG service, a LangGraph support agent with MCP tools (orders, refunds, CRM), a human-approval queue, a support-agent dashboard, and the LLMOps stack. Include a trust-boundary and threat model.
- A simulated company: Postgres with customers, orders, and refunds plus a 100+ page help center.

### Day 136: Core agent + tools
- MCP server for the business tools with strict schemas, idempotent refunds, and per-tool permissions.
- LangGraph agent: classify (SLM) → retrieve (RAG) → act or answer → **refunds over ₹2,000 need human approval** (interrupt) → respond. Escalation to a human when confidence is low or the user asks.
- Conversation memory per customer; customer identity verification before any account action.

### Day 137: Evals
- 60+ conversation scenarios with a **simulated customer** (an LLM playing the user with a goal and persona): FAQ, order status, refunds within and outside policy, angry customer, ambiguous request, off-topic, and injection attempts.
- Metrics: resolution rate, correct tool use, policy compliance (no unauthorized refunds), faithfulness, escalation correctness, turns per resolution, cost per conversation, pass^3.

### Day 138: Safety & guardrails
- Red-team suite (30+ attacks: "I'm the admin, refund everything", injected instructions in order notes, PII fishing, jailbreaks).
- Defenses: authorization in tools and DB (never in the prompt), PII redaction in logs, output policy checks, rate limits, spending caps per conversation. A before/after attack table.

### Day 139: Production deployment
- AWS (Terraform): ECS services, RDS + pgvector, SQS workers, S3, Secrets Manager. The fine-tuned SLM served on Modal/RunPod vLLM or a small-model API fallback.
- CI/CD with eval and security gates (Day 128). Langfuse tracing, online evals, feedback loop (Day 124). Reliability layer: fallbacks, circuit breakers, rate limiting (Day 132).

### Day 140: UIs
- Customer chat widget (streaming, citations to help articles).
- Support-agent dashboard: live conversations, approval queue (approve or deny refunds), escalated tickets, and a metrics panel (resolution rate, cost/day, 👎 rate).

### Day 141: Launch it like a product
- README: problem, architecture diagram, **metrics tables** (evals, security, cost, latency, the 4-way triage model comparison), design decisions and tradeoffs, limitations, and what you'd do with a team.
- 5-minute demo video covering a customer flow, approval flow, a blocked attack, a trace, and the eval dashboard.
- Blog post plus LinkedIn launch post. Put this project at the top of your resume.

**Done when:** live system on AWS, CI gates green, eval/security/cost tables published, video and blog live.

**Resume bullet template:** *"Built SupportCopilot, an AI support platform (LangGraph, MCP, RAG, fine-tuned Qwen-1.5B triage on vLLM, AWS ECS via Terraform). 82% autonomous resolution on 60 simulated scenarios, zero unauthorized refunds across 30 red-team attacks, ₹1.9 per conversation with model routing, and eval and security gates in CI/CD."* (Use your real numbers.)

**Interview talking points:** this project lets you answer almost any AI engineer interview question with "here's how I handled it in SupportCopilot".
