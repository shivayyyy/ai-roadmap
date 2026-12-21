# Phase 3: How Neural Nets & LLMs Work (Days 41–60)

**Why this phase exists:** PyTorch appears in 33% of postings, and "explain how a transformer or attention works" is a common interview question. You won't train big models at work, and you don't need the math behind backpropagation. You do need a clear mental picture of what's inside an LLM, because it explains the things you'll deal with every day: why tokens cost money, why Hindi costs more than English, why long context is slow, why temperature changes answers, and why models make things up.

**How this phase avoids math:** every concept is learned from visual explanations and then *used* through PyTorch or Hugging Face. Nothing is derived or built from scratch.

**Main resources:** 3Blue1Brown *Neural Networks* series (watch for the pictures, skip the formulas), Jay Alammar's *The Illustrated Transformer*, Andrej Karpathy's *Intro to Large Language Models* and *Deep Dive into LLMs like ChatGPT* (both non-technical), the Hugging Face LLM course. Free GPU: Google Colab or Kaggle notebooks.

**Phase outcome:** you can explain how an LLM works in plain words, use PyTorch and Hugging Face confidently, and run open models on your own machine.

---

### Day 41 · LEARN · Neural networks in plain words + PyTorch basics
- **Intuition:** a neuron is a weighted vote followed by a "squish". Stack many layers and each one learns more abstract features: edges → shapes → faces, or letters → words → meaning. Training works exactly like on Day 27: guess, measure the loss, nudge every weight a little to reduce it, repeat millions of times. **Backpropagation** is just the name of the method that figures out which way to nudge each weight. PyTorch does it for you with one line, `loss.backward()`.
- **Learn:** 3Blue1Brown *Neural Networks* ch. 1–2 (visual only). PyTorch: tensors and shapes, `nn.Module`, `nn.Linear`, activation functions (ReLU) as "the squish", loss functions, `torch.optim.AdamW`, `Dataset` and `DataLoader`, the 5-line training loop (`zero_grad → forward → loss → backward → step`), `model.train()`/`model.eval()`, moving to GPU with `.to(device)`.
- **Practice:** copy the official PyTorch "Quickstart" tutorial by typing it out, and add a comment above every line saying what it does.
- **Done when:** you can write the training loop from memory and explain each line in words.

### Day 42 · BUILD · FashionMNIST classifier in PyTorch
- **Build:** a small neural network on FashionMNIST on a Colab GPU.
- **Features:** train/validation loss curves (spot overfitting like on Day 27); >88% test accuracy; save and load the model; a grid showing 16 misclassified images; the #1 debugging trick: first make sure the model can get 100% on a single small batch.
- **Done when:** test accuracy is >88% and the training script is under 100 lines.

### Day 43 · LEARN · Embeddings: meaning as vectors
- **Intuition:** remember the vectors from Day 23? A neural network can *learn* them. **Embedding models** (sentence-transformers, OpenAI/Cohere/Voyage embeddings) turn a whole sentence into a vector, so "how do I reset my password" lands near "forgot login credentials" even though they share no words. **This is the engine of RAG.**
- **Learn:** what an embedding model is; the `sentence-transformers` library; how these models are trained in one sentence (pull similar pairs together, push different ones apart); choosing a model with the MTEB leaderboard; embedding size vs cost and quality; why older word vectors get "bank (river)" vs "bank (money)" wrong and modern models don't.
- **Practice:** embed 10 sentences and show their similarity scores as a heatmap.
- **Done when:** you can explain why embeddings find matches that keyword search misses.

### Day 44 · BUILD · Semantic search vs BM25 showdown
- **Build:** take your Day 34 corpus and 20-query eval set. Add semantic search with `sentence-transformers` (for example `all-MiniLM-L6-v2` and `bge-small-en-v1.5`) using the same cosine-similarity search as Day 24.
- **Features:** a recall@10 / MRR table comparing BM25, MiniLM, and BGE; **find 3 queries where BM25 wins and 3 where embeddings win**; try a simple hybrid (average the two scores).
- **Done when:** the table and the wins/losses analysis are in the README. *(This is the idea behind hybrid search, which you'll do properly in Phase 4.)*

### Day 45 · LEARN · Transformers and attention, visually
- **Intuition:**
  - Older models read a sentence one word at a time and forgot the start of long paragraphs.
  - **Attention** lets every word look at every other word and decide which ones matter. In "the animal didn't cross the street because *it* was tired", attention helps "it" focus on "animal".
  - Think of a search inside the model: each word asks a question (**Query**), every word has a label (**Key**) and some content (**Value**). Good matches between questions and labels decide how much content each word takes from the others. **Multi-head** attention runs several of these searches at once, each looking for something different.
  - A **transformer block** is attention (words share information) followed by a small network (each word "thinks" about what it gathered). LLMs stack dozens of these blocks.
  - GPT-style models only let each word look at earlier words, which is what makes them good at predicting the next word.
- **Learn:** Jay Alammar's *The Illustrated Transformer*; 3Blue1Brown ch. 5–6 ("But what is a GPT?" and "Attention in transformers, visually explained"); encoder (BERT, good at understanding) vs decoder (GPT, good at generating); what "parameters" are; why word order needs extra position information.
- **Practice:** explain attention out loud in 2 minutes using the "it was tired" example, and record yourself.
- **Done when:** you can draw a transformer block as boxes and arrows and explain Query/Key/Value without formulas. *(This is a common interview question.)*

### Day 46 · BUILD · Look inside a real transformer
- **Build:** a notebook that explores GPT-2 (small, free) with Hugging Face `transformers`:
  - show the **top 10 next-token predictions** with probabilities for a few prompts;
  - visualize attention heatmaps for a sentence with `bertviz` and find a head that links "it" to the right noun;
  - print the model's layer and parameter counts and compare them with a modern model's config from the Hub.
- **Done when:** the notebook tells a clear story with screenshots: "here is what the model predicts next, and here is what it pays attention to".

### Day 47 · LEARN · Tokenization: why LLMs count and charge in tokens
- **Intuition:** models don't see letters or words. They see **tokens**, chunks of text learned from frequent patterns. Common English words are 1 token; rare words and many non-English scripts take several. **This is why Hindi costs more, why LLMs are bad at counting letters in "strawberry", and why API pricing is per token.**
- **Learn:** what BPE does in plain words (start from characters, keep merging the most common pairs); vocabulary size; special tokens; `tiktoken` and Hugging Face tokenizers; chat templates (how a conversation becomes one long string of tokens); context window limits.
- **Practice:** use the tiktoken web playground to compare token counts for the same sentence in English, Hindi, Hinglish, and Python code.
- **Done when:** you can explain 3 LLM quirks that are caused by tokenization.

### Day 48 · BUILD · Token & cost calculator
- **Build:** a small web app (Streamlit or Gradio) where you paste text and see the token count from 3 tokenizers (`o200k_base`, a Llama tokenizer, a Qwen tokenizer), the tokens highlighted in colour, and the cost in ₹ and $ at 3 real API prices.
- **Features:** a comparison table for English vs Hindi vs code in the README, with "how much would 1 million user messages cost?"
- **Done when:** the app runs and the README shows how much more the same message costs in Hindi than in English.

### Day 49 · LEARN · How real LLMs are trained and run
- **Intuition:**
  1. **Pretraining:** predict the next token on trillions of tokens of internet text. The result is a document completer, not an assistant.
  2. **Fine-tuning (SFT):** train on instruction → answer examples. Now it behaves like an assistant.
  3. **Preference tuning (RLHF/DPO):** learn from people choosing the better of two answers. More helpful and safer.
  4. **Reasoning models:** trained to "think" longer before answering, which costs more tokens but helps on hard problems.
  - At run time, the **KV cache** saves work from earlier tokens so each new token is fast. That's why long conversations use a lot of memory and why output tokens cost more than input tokens.
  - LLMs **hallucinate** because they learned to produce plausible text, not to look up facts. That's why RAG exists.
- **Learn:** Karpathy's *Deep Dive into LLMs like ChatGPT* (YouTube, no math). Context windows and their cost, input vs output token pricing, mixture-of-experts in one sentence, the rough memory rule: a model needs about 2 bytes per parameter at 16-bit (so a 7B model needs ~14GB), and about half or a quarter of that when quantized.
- **Practice:** using that rule, work out which of 1B, 3B, 7B, and 14B models fit on your laptop.
- **Done when:** you can explain to a friend why ChatGPT sometimes confidently makes things up.

### Day 50 · BUILD · Sampling and KV cache experiments
- **Build:** a notebook with a small open model (Qwen 0.5B or GPT-2 via Hugging Face):
  - generate the same prompt at temperature 0, 0.7 and 1.5, and with top-p 0.9 vs 1.0, and show how the output changes;
  - time generation with `use_cache=True` vs `use_cache=False` for 100, 300 and 600 tokens and plot the speedup.
- **Done when:** the README has a "which settings for which task" table (for example, extraction → temperature 0) and the KV cache speedup chart.

### Day 51 · LEARN · The Hugging Face ecosystem
- **Intuition:** Hugging Face is the GitHub of models. Instead of training from scratch, you download a model someone already trained and adapt it to your task. Encoder models (BERT) are great and cheap for *understanding* tasks like classification. Decoder models (GPT, Llama, Qwen) are for *generating* text.
- **Learn:** `transformers` (AutoTokenizer, AutoModel, pipelines), `datasets`, the `Trainer` API, model cards, licenses (important at companies), finding models on the Hub. Hugging Face LLM course chapters 1–3. **Transfer learning:** a pretrained model already knows language, so it needs only a small amount of your data to learn your task.
- **Practice:** run 5 pipelines: sentiment, named entities, summarization, zero-shot classification, text generation.
- **Done when:** you can load any model by name and run it.

### Day 52 · BUILD · TicketTriage v2 with DistilBERT
- **Build:** fine-tune `distilbert-base-uncased` (or `ModernBERT`) on your Capstone 2 data with the `Trainer` API, using the **same frozen test set**.
- **Features:** a comparison table, v1 (TF-IDF+LR) vs v2 (DistilBERT): macro-F1, prediction speed on CPU, model size, training time; push the model to the Hugging Face Hub.
- **Done when:** the comparison table is in the TicketTriage README with an honest conclusion. (Sometimes TF-IDF is close enough, and saying so is a good engineering conclusion.)

### Day 53 · LEARN · Running open models locally & quantization
- **Intuition:** open-weight models (Llama, Qwen, Mistral, Gemma, DeepSeek) can run on your own machine. **Quantization** stores the model in fewer bits, like compressing a photo: much smaller, slightly lower quality. A 7B model goes from about 14GB to about 4GB and fits on a laptop. Companies use open models for privacy, cost, and control.
- **Learn:** Ollama, llama.cpp and the GGUF format, quantization levels (Q4_K_M, Q8) and what they trade off, tokens/sec, OpenAI-compatible local APIs, when to use open vs closed models (privacy, cost, quality, speed).
- **Practice:** install Ollama and run small Qwen and Llama models (1–8B depending on your RAM).
- **Done when:** you can say whether a given model will fit on a given laptop or GPU.

### Day 54 · BUILD · Local LLM benchmark & chat CLI
- **Build:** a CLI chat app talking to Ollama's OpenAI-compatible endpoint, with streaming and conversation history.
- **Features:** a benchmark script measuring tokens/sec, time to first token, and RAM for 3 models × 2 quantization levels; a quality spot-check on 10 fixed questions; results table in the README.
- **Done when:** the benchmark table exists and the chat streams tokens.

### Day 55 · LEARN · Multimodal: images, speech, and text together
- **Intuition:** CLIP puts images and text into the **same vector space**, so "a dog on a beach" lands near photos of dogs on beaches. That lets you search photos with words. Vision-language models (GPT-4o-class, Gemini, Qwen-VL) can read images and scanned documents. Whisper turns speech into text. Many AI products, like voice agents and document processing, combine these.
- **Learn:** CLIP/SigLIP basics, vision-language models, Whisper (speech to text), text-to-speech basics, reading scanned documents (OCR vs a vision model).
- **Practice:** embed 5 images and 5 captions with CLIP and match them.
- **Done when:** you can explain how CLIP can sort images into categories it was never trained on.

### Day 56 · BUILD · Multimodal search app
- **Build:** a "search my photos with text" app using CLIP over 200+ of your own photos, plus a "search my voice notes" tab using Whisper → text → embeddings.
- **Features:** Gradio UI; embeddings computed once and saved to disk; top-5 results with scores.
- **Done when:** a query like "food at night" finds the right photos.

---

## 🏆 Capstone 3 (Days 57–60): LocalLens, private AI search over your own files

**Pitch:** a search app for your notes, PDFs, photos and voice memos that runs entirely on open models on your own machine, so no data leaves it. Search by meaning ("that idea I had about a habit tracker"), by keyword ("invoice 4012"), or by image description ("whiteboard photo from college"), and get a short summary of the results from a local LLM. Privacy-first AI is a real buying reason for companies, and this project shows you can choose, measure, and run open models.

### Day 57: Ingestion for every file type
- One ingestion pipeline: text and markdown, PDFs (`pymupdf`), photos (CLIP), voice memos (Whisper → text).
- Embeddings saved with metadata (file path, type, date) in a local vector store (`chromadb` or Qdrant in Docker).
- Re-running ingestion only processes new or changed files (compare file hashes).

### Day 58: Search + measured quality
- Hybrid search: BM25 (Day 34) + embeddings (Day 44), merged into one ranked list.
- An eval set of 30 queries over your own files, with the correct file for each. Report recall@5 for keyword only, embeddings only, and hybrid.
- Compare 2 embedding models and keep the one that wins on your data.

### Day 59: Local LLM answers + speed
- A "summarize these results" button that sends the top results to a local model through Ollama (Day 54) and streams the answer.
- A table comparing 2 local models × 2 quantization levels on speed, RAM, and answer quality on 10 queries.
- Gradio or Streamlit UI with tabs for search, results preview (images inline, audio playable), and settings.

### Day 60: Ship
- A hosted demo on Hugging Face Spaces using a sample dataset, plus instructions for running it locally on your own files.
- README with an architecture diagram, the recall table, the model comparison table, and a privacy section (what stays on the machine).
- Blog post: "How LLMs actually work, explained without math" using your notebooks from Days 46, 48 and 50.

**Done when:** live demo, recall and model comparison tables, blog post.

**Interview talking points:** embeddings vs keyword search with numbers, why hybrid helps, tokens and cost, KV cache and memory, quantization tradeoffs, when you'd choose an open model over an API.
