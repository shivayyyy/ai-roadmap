# Phase 1: Python & Software Engineering Foundations (Days 1–22)

**Why this phase exists:** 86.9% of AI-First roles need skills beyond GenAI (cloud, Docker, CI/CD, APIs). AI engineers are software engineers first. Everything later (RAG, agents) is Python code calling APIs, talking to databases, and running in containers.

**Phase outcome:** you can build, test, containerize, and deploy a Python web API backed by a database.

**Setup (before Day 1):** install Python 3.12+, `uv` (package manager), VS Code/Kiro, Git, Docker Desktop. Create a GitHub account and a repo called `ai-engineer-journey` with a `notes/` folder.

---

### Day 1 · LEARN · Python core
- **Intuition:** Python is the glue language of AI. Models run in C/CUDA, but you orchestrate them in Python. You need to read and write it fluently, not memorize it.
- **Learn:** variables and types (int, float, str, bool, None), lists, dicts, sets, tuples, `if/for/while`, functions (args, kwargs, defaults, return), list/dict comprehensions, f-strings, reading/writing files, `json` and `csv` modules.
- **Practice:** 15 small exercises: reverse words, count word frequency in a text file with a dict, merge two dicts, filter a list with a comprehension, read a CSV and sum a column.
- **Done when:** you can write a function that reads a text file and returns the top 10 most frequent words without searching how.

### Day 2 · BUILD · CLI Expense Tracker
- **Build:** a command-line app: `add`, `list`, `summary --month 2026-12`, `delete`.
- **Features:** data stored in `expenses.json`; categories; monthly totals per category; input validation (no negative amounts, valid dates).
- **Stretch:** export to CSV; a simple bar chart printed with `*` characters.
- **Done when:** someone else can clone it and run it from the README alone.

### Day 3 · LEARN · OOP, type hints, errors, packaging
- **Intuition:** classes bundle data and behavior. Type hints are documentation the editor can check. In AI code you'll use classes for clients, agents, and data schemas.
- **Learn:** classes, `__init__`, methods, inheritance vs composition, `@dataclass`, type hints (`list[str]`, `Optional`, `Literal`), exceptions (`try/except/finally`, custom exceptions), modules and packages, `uv init`, `uv add`, virtual environments, `pyproject.toml`.
- **Practice:** model a `BankAccount` with deposit/withdraw raising `InsufficientFunds`; a `Library` with `Book` dataclasses.
- **Done when:** you can explain when to use a dataclass vs a dict.

### Day 4 · BUILD · Refactor tracker into a tested package
- **Build:** convert Day 2 into a package: `models.py` (Expense dataclass), `storage.py` (JSON repository class), `cli.py` (argparse or `typer`).
- **Features:** type hints everywhere; custom exceptions; 10+ `pytest` tests covering add, delete, summary, and bad input.
- **Done when:** `uv run pytest` passes and `uv run ruff check` is clean.

### Day 5 · LEARN · Git, GitHub, Linux shell, testing
- **Intuition:** Git is a time machine for code. Tests are an automatic checklist that tells you when you broke something. Every AI team uses both, and every interview assumes them.
- **Learn:** `git init/add/commit/branch/merge/rebase` basics, pull requests, `.gitignore`, resolving conflicts. Shell: `ls, cd, grep, cat, pipes, env vars, chmod`. pytest fixtures and parametrize. `ruff` for linting/formatting.
- **Practice:** create a branch, make a conflicting change, resolve it, open a PR to yourself.
- **Done when:** you can explain merge vs rebase in two sentences.

### Day 6 · BUILD · CI pipeline with GitHub Actions
- **Build:** a GitHub Actions workflow for the tracker that installs deps with uv, runs ruff and pytest on every push and PR, and shows a status badge in the README.
- **Stretch:** add a pre-commit hook for ruff.
- **Done when:** a PR with a failing test shows a red ❌ and fixing it shows a green ✅.

### Day 7 · LEARN · HTTP, REST APIs, and talking to the internet
- **Intuition:** every LLM call is an HTTP POST with JSON in and JSON out. Learn the plumbing once and every API (OpenAI, Anthropic, Stripe, GitHub) looks the same.
- **Learn:** HTTP methods, status codes (200, 201, 400, 401, 404, 429, 500), headers, auth with bearer tokens and API keys, JSON, query params vs body, rate limits, pagination, `httpx`/`requests`, secrets in `.env` with `python-dotenv` (never commit keys), retry with exponential backoff (`tenacity`).
- **Practice:** call the GitHub API to list your repos; deliberately trigger a 404 and a 401 and handle them.
- **Done when:** you can explain what a 429 means and how backoff fixes it.

### Day 8 · BUILD · Multi-API "Morning Brief" CLI
- **Build:** a CLI that fetches weather (Open-Meteo, no key), top Hacker News stories, and a quote, then prints a formatted morning brief.
- **Features:** retries with backoff; timeouts; on-disk cache for 10 minutes; API keys (if any) from `.env`.
- **Done when:** it still works when one API is down: it shows partial results and an error note.

### Day 9 · LEARN · Async Python (very important for AI)
- **Intuition:** a waiter doesn't stand at one table waiting for the food. They take other orders meanwhile. LLM calls take 1–30 seconds, so async lets you run 50 of them at once instead of one after another. Agents and RAG servers are built on this.
- **Learn:** `async def`, `await`, the event loop, `asyncio.gather`, `asyncio.Semaphore` (limit concurrency), `asyncio.timeout`, async `httpx.AsyncClient`, concurrency vs parallelism (I/O-bound vs CPU-bound), why `time.sleep` blocks and `asyncio.sleep` doesn't.
- **Practice:** fetch 20 URLs sequentially and then with `gather`, and time both.
- **Done when:** you can explain why async helps with API calls but not with heavy math.

### Day 10 · BUILD · Async web page fetcher + text extractor
- **Build:** given a file of 100 URLs, fetch them concurrently (max 10 at a time) and extract title and main text (`selectolax` or `BeautifulSoup`). Save results to JSONL.
- **Features:** per-request timeout; failed URLs logged with reasons; a progress bar (`rich`); a timing comparison table, sequential vs async.
- **Done when:** the async version is at least 5× faster and the README shows the numbers. *(You'll reuse this in Capstone 1 and in RAG ingestion.)*

### Day 11 · LEARN · FastAPI + Pydantic
- **Intuition:** FastAPI turns Python functions into web endpoints. Pydantic checks that incoming data has the right shape, which you'll use later to validate LLM outputs too. This is the most common stack for serving AI.
- **Learn:** path and query params, request bodies with Pydantic models, response models, validation errors, dependency injection (`Depends`), async endpoints, background tasks, `StreamingResponse` (you'll stream LLM tokens with it later), auto-generated docs at `/docs`, `uvicorn`.
- **Practice:** a `/todos` API with in-memory storage.
- **Done when:** you can explain how Pydantic gives you a 422 error for free.

### Day 12 · BUILD · Notes API
- **Build:** a notes REST API with full CRUD, tags, and pagination.
- **Features:** Pydantic models for create/update/response; proper status codes; `/health` endpoint; 15+ tests with `TestClient`; a streaming endpoint that streams a note word by word (practice for LLM streaming).
- **Done when:** all tests pass and `/docs` shows every endpoint documented.

### Day 13 · LEARN · SQL & databases
- **Intuition:** most company data lives in SQL databases. AI apps read from them (text-to-SQL agents) and store data in them (chat history, documents, vectors via pgvector). SQL is also asked in many interviews.
- **Learn:** `SELECT, WHERE, ORDER BY, GROUP BY, HAVING, JOIN` (inner/left), subqueries, indexes (why they're fast), transactions, primary/foreign keys, Postgres basics, SQLModel or SQLAlchemy 2.0 ORM, migrations with Alembic.
- **Practice:** 20 queries on a sample DB (Chinook or Northwind), for example "top 5 customers by revenue per country".
- **Done when:** you can write a 3-table JOIN with GROUP BY without help.

### Day 14 · BUILD · Notes API on Postgres
- **Build:** move the Notes API from memory to Postgres with SQLModel.
- **Features:** Alembic migration; tag many-to-many table; full-text search endpoint using Postgres `tsvector` (a preview of keyword search in RAG); index on created_at.
- **Done when:** `/notes/search?q=...` returns ranked results.

### Day 15 · LEARN · Docker
- **Intuition:** "it works on my machine" goes away. A container packs your code, Python version, and libraries into one box that runs the same anywhere: laptop, CI, cloud. Every AI deployment you do will be a container.
- **Learn:** images vs containers, `Dockerfile` (FROM, COPY, RUN, CMD), layer caching, multi-stage builds, `.dockerignore`, ports, volumes, env vars, `docker compose` for multi-service apps (API + DB + Redis).
- **Practice:** containerize the Day 8 CLI.
- **Done when:** you can explain why `COPY requirements` comes before `COPY .`.

### Day 16 · BUILD · Dockerize Notes API + Postgres
- **Build:** `docker-compose.yml` with `api` + `postgres` + a volume. The API waits for the DB health check.
- **Features:** multi-stage slim image (<200MB); config through env vars; `make up` / `make test` shortcuts.
- **Done when:** `docker compose up` on a fresh machine gives a working API.

### Day 17 · LEARN · DSA essentials + start the daily habit
- **Intuition:** AI engineer interviews almost always include a coding round. You don't need competitive programming, only solid fundamentals.
- **Learn:** Big-O, arrays and strings, hash maps and sets, two pointers, sliding window, stacks, sorting, binary search. NeetCode "Arrays & Hashing" playlist.
- **Practice:** 5 easy problems.
- **From today:** 1 DSA problem every day (follow NeetCode 150 in order).
- **Done when:** you can state the time complexity of each solution you wrote.

### Day 18 · BUILD · LRU cache + rate limiter
- **Build:** (1) an LRU cache class from scratch (dict + doubly linked list, O(1) get/put); (2) a token-bucket rate limiter.
- **Why:** you'll use both for LLM apps later: caching responses and staying under API rate limits. LRU cache is also a classic interview question.
- **Features:** pytest for eviction order; a decorator `@lru_cache_custom(maxsize=100)`.
- **Done when:** tests prove eviction order and the rate limiter blocks the 11th request in a 10/sec window.

---

## 🏆 Capstone 1 (Days 19–22): LinkVault, a read-later API

**Pitch:** save links. The service fetches each page asynchronously, extracts the text, stores it, and lets you search it. In Phase 4 you'll add "chat with your saved links" using RAG.

### Day 19: Design + skeleton
- Write `DESIGN.md`: endpoints, DB schema (users, links, tags), and a flow diagram (Mermaid).
- Scaffold FastAPI + SQLModel + Alembic + Docker Compose.
- Endpoints: `POST /links`, `GET /links`, `GET /links/{id}`, `DELETE /links/{id}`.

### Day 20: Async ingestion
- On `POST /links`, return immediately with status `pending`. A background task fetches the page (reuse Day 10 code), extracts title and text, and sets status to `ready` or `failed`.
- Bulk import endpoint: upload a file of URLs and fetch them with bounded concurrency.

### Day 21: Search, auth, tests
- Postgres full-text search across saved pages, with tag filter.
- Simple API-key auth per user (hashed keys).
- 25+ tests; GitHub Actions CI runs lint and tests in Docker.

### Day 22: Deploy + polish
- Deploy to Render, Railway, or Fly.io with managed Postgres.
- README with a live URL, architecture diagram, a curl example, and "what I'd do next".
- Write your first LinkedIn post about it.

**Done when:** a stranger can save a link at your live URL and search it 10 seconds later.

**Interview talking points:** async background processing, bounded concurrency, why full-text search ranks results, Docker multi-stage builds, CI.
