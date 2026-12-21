# Phase 2: Practical Machine Learning (Days 23–40)

**Why this phase exists:** 53.3% of AI-First roles still ask for practical ML knowledge: embeddings, metrics, and knowing how a model is trained and served. You don't need calculus or proofs for this. You need a few ideas in plain words (vectors, probabilities, overfitting, precision vs recall) and the habit of measuring results honestly. Those ideas come back in RAG (similarity search) and evals (metrics) later.

**Math rule for this plan:** no formulas to derive or memorize. When an idea needs math, you see it as a picture, then use a library function. If you can explain it to a friend and use it in code, that's enough.

**Phase outcome:** you can turn a business problem into an ML task, train and evaluate models with scikit-learn, avoid data leakage, and serve a model behind an API.

---

### Day 23 · LEARN · Vectors and similarity (the one math idea behind RAG)
- **Intuition:** a vector is a list of numbers that describes something. A movie could be `[action=0.9, romance=0.1, comedy=0.3]`. Two vectors that point in the same direction describe similar things. **Cosine similarity** is a score from −1 to 1 for "how much do these point the same way?" That one score is how semantic search and RAG find matching text.
- **Learn:** NumPy basics (arrays, shapes, `np.array`, `@` for multiplying), cosine similarity with `sklearn.metrics.pairwise.cosine_similarity`, what "dimensions" means for a vector. Optional 15-minute watch: 3Blue1Brown *Essence of Linear Algebra* ch. 1 (vectors), for the picture only.
- **Practice:** describe 6 movies or foods as 3-number vectors yourself, compute which pairs are most similar, and check that the result matches your gut feeling.
- **Done when:** you can explain to a friend why two texts with "similar meaning" can end up close together as vectors.

### Day 24 · BUILD · Word-vector explorer
- **Build:** download GloVe 50-d vectors (400k words) and write `nearest(word, k)` that returns the most similar words using cosine similarity.
- **Features:** analogies (`king - man + woman ≈ queen`, `delhi - india + france ≈ paris`); a 2D plot of 50 words using `sklearn.decomposition.PCA` (just call it, no theory needed); timing for a search over all 400k words.
- **Done when:** analogies work and the README explains in plain words why they work. *(This is a mini vector database. You'll build a real one in Phase 4.)*

### Day 25 · LEARN · pandas, data cleaning, EDA
- **Intuition:** real data is messy. Most AI project time goes into cleaning and understanding data, including the documents you'll feed to RAG. pandas is Excel with superpowers.
- **Learn:** DataFrame and Series, `read_csv`, `loc/iloc`, filtering, `groupby/agg`, `merge`, missing values, dtypes, datetime handling, `value_counts`, plotting with matplotlib/seaborn. Bonus: `polars` exists and is faster.
- **Practice:** 20 pandas exercises on a real dataset.
- **Done when:** you can answer "average X per Y for the last 3 months" in one chained expression.

### Day 26 · BUILD · EDA report on a real dataset
- **Build:** pick a dataset you care about (IPL matches, Indian housing prices, Zomato restaurants, or the Kaggle "Telco churn" set). Produce a clean notebook.
- **Features:** a data-quality section (missing values, outliers, duplicates); 6+ charts; **5 written insights** a business person would care about.
- **Done when:** a non-technical friend understands the 5 insights.

### Day 27 · LEARN · How models learn and make predictions (no formulas)
- **Intuition:**
  - ML means learning from examples instead of writing rules by hand. You give the model **features** (inputs) and **labels** (correct answers).
  - The model makes guesses, and a **loss** number says how wrong they are. Training keeps adjusting the model to make the loss smaller. **Gradient descent** is the name for that adjusting: like walking down a foggy hill by always stepping in the downhill direction. You never compute it by hand; the library does it.
  - **Overfitting** is memorizing the textbook instead of understanding it. You catch it by testing on data the model never saw (a **test set**).
  - Classifiers output **probabilities** ("82% spam"). **Softmax** is the step that turns raw scores into probabilities that add up to 100%. LLMs do exactly this for every next word, and **temperature** controls how adventurous the pick is: low = safe and repetitive, high = creative and random.
- **Learn:** StatQuest videos "A Gentle Introduction to Machine Learning", "Machine Learning Fundamentals: Bias and Variance", and "Train/test split" (or similar short intros). Regression vs classification. Train/validation/test split. `sklearn` fit/predict pattern.
- **Practice:** with `scipy.special.softmax`, turn the scores `[2.0, 1.0, 0.1]` into probabilities at temperature 0.2, 1 and 2 (divide the scores by the temperature first) and look at how the probabilities change.
- **Done when:** you can explain overfitting and temperature to a friend without using any formula.

### Day 28 · BUILD · SMS spam filter with scikit-learn
- **Build:** a spam classifier on the UCI SMS Spam dataset using `CountVectorizer`/`TfidfVectorizer` + `MultinomialNB` and `LogisticRegression`.
- **Features:** a proper train/test split; accuracy on both (spot overfitting); "top 20 spammiest words" from the model; a small CLI that classifies a message you type and shows the spam probability.
- **Done when:** accuracy is >95% on the test set and the README explains the train/test split in plain words.

### Day 29 · LEARN · The main model types (with scikit-learn)
- **Intuition:**
  - **Linear / logistic regression:** draws the best straight line (or boundary) through the data. Fast, simple, easy to explain.
  - **Decision tree:** a game of 20 questions.
  - **Random forest:** many trees vote (wisdom of crowds).
  - **Gradient boosting (XGBoost/LightGBM):** trees built one after another, each fixing the previous one's mistakes. **For tabular company data, boosting usually wins.**
  - **Regularization:** a setting that stops a model from getting too complicated, which reduces overfitting.
- **Learn:** using each model in sklearn/LightGBM, the key settings (tree depth, number of trees, learning rate), feature importance, one-hot encoding for categories, basic feature engineering, feature scaling (when it's needed).
- **Practice:** train logistic regression, a tree, a forest and LightGBM on the same dataset and compare test scores in one table.
- **Done when:** you can say in one sentence each when you'd pick logistic regression vs LightGBM.

### Day 30 · BUILD · Kaggle submission
- **Build:** enter a Kaggle tabular competition (playground series or "House Prices").
- **Features:** a baseline first; then 5 engineered features; LightGBM with early stopping; a 5-fold CV score (`cross_val_score`); a submission.
- **Done when:** you have a leaderboard score and a README table showing each improvement step and its CV score.

### Day 31 · LEARN · Evaluation metrics & data leakage (crucial for LLM evals later)
- **Intuition:** a cancer test that always says "healthy" is 99% accurate if 1% of people have cancer, and it's useless. Accuracy lies on imbalanced data. **Precision** asks "when I say yes, am I right?" **Recall** asks "did I catch all the real yeses?" **Leakage** is when your model secretly sees the answer during training. It looks amazing and fails in production. *You'll use the same thinking to measure RAG and LLM quality in Phase 4.*
- **Learn:** confusion matrix, precision, recall, F1, ROC-AUC vs PR-AUC (what they show, not how they're derived), choosing a decision threshold, k-fold and stratified CV, time-based splits, regression metrics (MAE, RMSE), common leakage examples. StatQuest videos on the confusion matrix and ROC.
- **Practice:** for 3 scenarios (fraud, spam, medical test), decide whether precision or recall matters more and why. Then read the numbers from sklearn's `classification_report`.
- **Done when:** you can explain precision vs recall with a real example in 30 seconds.

### Day 32 · BUILD · Credit card fraud detector (imbalanced data)
- **Build:** Kaggle credit card fraud dataset (0.17% fraud).
- **Features:** baseline vs class weights vs SMOTE; PR curve; pick a threshold for a business constraint ("catch 80% of fraud with the fewest false alarms"); cost analysis (₹ lost per missed fraud vs ₹ per false alarm).
- **Done when:** the README makes a recommendation in business terms.

### Day 33 · LEARN · Keyword search: TF-IDF & BM25
- **Intuition:** before embeddings, search engines matched *words*. TF-IDF says a word matters if it's frequent in this document and rare in others. **BM25** is an improved TF-IDF and still powers Elasticsearch. **It's half of "hybrid search" in modern RAG**, because embeddings miss exact terms like error codes, names, and IDs.
- **Learn:** tokenization, lowercasing, stopwords, stemming vs lemmatization, n-grams, bag of words, the idea behind TF-IDF and BM25 (no formula needed), inverted index (a book's index: word → pages it appears on), the `rank_bm25` library.
- **Practice:** use `TfidfVectorizer` on 5 short documents and look at which words get the highest scores. Do they make sense?
- **Done when:** you can explain an inverted index and why it makes keyword search fast.

### Day 34 · BUILD · BM25 search engine + your first search eval set
- **Build:** a BM25 search over ~5k documents (Wikipedia abstracts, or the text you collected in LinkVault) using `rank_bm25`. Stretch: write your own simple inverted index.
- **Features:** a query CLI that shows the top 10 results with highlighted terms; compare results with sklearn TF-IDF; create **20 queries with known correct documents** and compute **recall@10** (was the right document in the top 10?) and **MRR** (how high up was it?).
- **Done when:** you have a metrics table. *(You will reuse this eval set and code in Phase 3 and in Phase 4 hybrid search.)*

### Day 35 · LEARN · ML pipelines, experiment tracking & serving
- **Intuition:** after 30 experiments you forget which settings gave the best score. Experiment tracking is a lab notebook that writes itself. Pipelines bundle preprocessing and the model into one object, so the exact same steps run in training and production. Serving means wrapping the model in an API with input checks and fast responses. You'll use the same ideas for LLM apps.
- **Learn:** sklearn `Pipeline` and `ColumnTransformer`; tuning with Optuna; saving models with joblib; MLflow (runs, params, metrics, model registry); loading the model once at API startup (FastAPI lifespan); latency percentiles (p50/p95: "95% of requests are faster than this"); logging predictions; data drift as a concept.
- **Practice:** log 10 runs of the fraud model to MLflow with different settings and sort them by PR-AUC in the UI.
- **Done when:** you can explain why p95 latency matters more than the average.

### Day 36 · BUILD · Tracked fraud pipeline, served in Docker
- **Build:** refactor Day 32 into `train.py` with a full sklearn Pipeline, an Optuna search (30 trials), everything logged in MLflow, and the best model registered. Then a FastAPI `/predict` and `/predict/batch` serving it, in Docker.
- **Features:** fixed random seeds and a `config.yaml`; input validation; prediction logging to SQLite; a `locust` load test with requests/sec and p95 latency in the README.
- **Done when:** `python train.py` reproduces the same best score twice, and the API reports p95 latency under load.

---

## 🏆 Capstone 2 (Days 37–40): TicketTriage v1, a support ticket classifier

**Pitch:** companies get thousands of support tickets. Automatically route each one to the right team (billing, technical, account, and so on) and flag urgent ones. **This exact problem comes back in Phase 3 (DistilBERT), Phase 4 (LLM prompting), and Phase 6 (fine-tuned small LLM).** By the end you'll have a 4-way comparison, which makes a strong interview story.

**Dataset:** a Kaggle "customer support tickets" dataset or the Bitext customer-support dataset on Hugging Face.

### Day 37: Data + baseline
- EDA on ticket length, class balance, and duplicates.
- Stratified train/val/test split, frozen and saved, because every future version uses the same test set.
- Baseline: TF-IDF + logistic regression. Report macro-F1 (F1 averaged across teams, so small teams count equally) and a per-class confusion matrix.

### Day 38: Improve + track
- Try LinearSVC and LightGBM on TF-IDF, plus character n-grams. Tune with Optuna. Track everything in MLflow.
- Error analysis: read 30 misclassified tickets and write what patterns the model misses.

### Day 39: Serve + UI
- FastAPI `/triage` returning the team, confidence, and an urgency flag. A Streamlit UI to paste a ticket and see the prediction plus the top words that influenced it.
- Docker Compose with api + ui.

### Day 40: Ship
- Deploy (Hugging Face Spaces for the UI, Render for the API, or both on one).
- Write a **model card**: data, metrics, known failure modes, intended use.
- README with a metrics table (this becomes the "v1" row of your comparison) and a blog post: "Classifying support tickets: what the errors taught me".

**Done when:** live demo, model card, frozen test set saved for future versions.

**Interview talking points:** why macro-F1, how you avoided leakage, error analysis, latency and cost of a classical model (nearly free), which later lets you argue when an LLM is or isn't worth it.
