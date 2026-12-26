# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Engineering managers and recruiters:** Evaluating Konstantinos for Senior/Staff LLM, ML, or Agentic AI roles. Job: verify production systems depth, shipped impact, and credentials quickly. Success: download the CV or initiate contact via email or LinkedIn.
- **Potential consulting or freelance clients:** Scoping an AI/ML engagement (RAG, hybrid search, LLM evaluation, NLP, or agentic workflows). Job: judge end-to-end delivery capability from prior production and consulting work. Success: reach out via email or LinkedIn.
- **Peer ML engineers and researchers:** Reading technical project write-ups and theses. Job: inspect methodology, evaluation rigor, and implementation depth. Success: explore GitHub repositories, project pages, and published theses.
- **Prospective MININIO Android app users:** Visitors discovering MININIO — Carb & Insulin Calc through the portfolio. Job: understand what the app does. Success: navigate to the MININIO landing page (`mininio/`) or Google Play listing.

## Product Purpose

Personal portfolio website for Konstantinos Giantsios (`https://cogian.github.io/CoGian/`), a Senior LLM/AI Engineer with over six years of industry experience and a PhD candidate in Large Language Model (LLM) serving at the Department of Applied Informatics, University of Macedonia, Greece.

The portfolio presents verified production engineering impact, academic research and theses, technical project deep-dives, and shipped personal software in one place so visitors can verify credibility and take the right next step (CV download, hiring or consulting contact, repository exploration, or MININIO discovery).

**Repository scope:** This `PRODUCT.md` governs the personal portfolio (`index.html` and the `projects/*` deep-dive pages). `mininio/` is a separate product hosted in the same repository and updated independently by automated CI; the portfolio references it only as a featured project.

## Positioning

- **Production LLM & Agentic AI depth backed by verified metrics:** Over six years designing, evaluating, and serving production NLP, hybrid search, recommendation, and multi-agent systems across Omilia, Kaizen Gaming, and Atypon Systems (Wiley), paired with active doctoral research in LLM serving and low-latency inference.
- **End-to-end builder:** Spans backend model serving, low-latency judge architectures, evaluation pipelines, and shipped consumer software (including the offline Android app MININIO).

## Operating Context

- Hosted as a static GitHub Pages site from `CoGian/CoGian` (`main` branch) at `https://cogian.github.io/CoGian/`.
- The portfolio (`index.html` and `projects/*/index.html`) currently ships as plain static HTML, CSS, and vanilla JS with no build pipeline.
- Automated CI (`.github/workflows/deploy-pages.yml` running `build/build.py` against `build/mininio/`) listens for `repository_dispatch` (`deploy-mininio-pages`) from the private repo `CoGian/mininio-carb-insulin-calc` and commits updated static output into `mininio/` on new app releases.
- Visitors arrive from CV links, LinkedIn, GitHub, university/lab pages, and Google Play developer links across desktop and mobile browsers.

## Capabilities and Constraints

- **Portfolio surfaces:** Root portfolio page (`index.html`), three dedicated ML project write-ups (`projects/interpretable-multi-label-learning/`, `projects/toxic-comment-detection/`, `projects/keyword-extraction-with-greekBERT/`), downloadable CV PDF (`assets/docs/CV_GIANTSIOS.pdf`), and outbound links to GitHub, LinkedIn, email, AUTh thesis archive, and `mininio/`.
- **Preserve MININIO CI boundary:** Do not alter or break `build/build.py`, `build/mininio/`, `mininio/`, or `.github/workflows/deploy-pages.yml` during portfolio work.
- **Factual source of truth:** Preserve verified roles, dates, degrees (`MSc`/`BSc` without periods), metrics, employer/university logos, and CV facts accurately. Never fabricate testimonials, clients, publications, or performance numbers.
- **Email display convention:** Format email addresses in UI and docs as `[localpart (at) domain](mailto:localpart@domain)` (plain text `localpart (at) domain` inside `mailto:` links).
- **Undecided product facts:** Custom domain, blog/writing section, explicit consulting availability copy, and whether to introduce any static-site build tooling for the portfolio remain undecided.

## Brand Commitments

- **Name & title:** Konstantinos Giantsios (`CoGian`) — Senior LLM/AI Engineer & PhD Candidate in LLM Serving (Thessaloniki, Greece).
- **Voice:** Concise, evidence-led practitioner tone aligned with the CV — concrete systems, architectures, and verified outcomes rather than third-person lab bios or promotional fluff.
- **Binding assets:** Custom SVG logo and favicon (`assets/logo.svg`, `assets/favicon.svg`), profile photo (`assets/images/profile.jpg`), employer and university logos (`assets/images/logo_omilia.png`, `assets/images/logo_kaizen.png`, `assets/images/logo_atypon.png`, `assets/images/logo_auth.png`, `assets/images/logo_uom.webp`), project thumbnails (`assets/images/thumbnails/`), and project overview diagrams (`projects/*/assets/images/`).

## Evidence on Hand

### Confirmed career, research, and project facts (from updated CV and user-provided bio)

- **Education:**
  - **PhD Candidate in Large Language Model (LLM) serving**, Department of Applied Informatics, University of Macedonia, Greece (12/2026 – Present). Research interests: LLM serving, low-latency model inference, LLM fine-tuning, LLM evaluation, agentic AI, and retrieval-augmented generation (RAG).
  - **MSc in Data and Web Science**, Aristotle University of Thessaloniki (AUTh), 09/2020 – 06/2022, GPA 9.5/10.0. Thesis: *Interpretable Multi-Label Learning in Biomedical Texts* (Grade 9.5/10.0, `https://ikee.lib.auth.gr/record/341020/?ln=en`).
  - **BSc in Applied Informatics**, University of Macedonia (UoM), 09/2016 – 09/2020, GPA 8.4/10.0 (top 9%). Thesis: *Detecting toxic comments and minimising unintentional prejudice using neural networks* (Grade 10.0/10.0).
- **Professional Experience (6+ years):**
  - **Omilia**, *Senior LLM Engineer*, Thessaloniki, GR (08/2026 – Present): policy-evaluation framework for conversational agents (auditing false positives to improve judge reliability); supervised fine-tuning of LLMs with TRL and MLflow throughput metrics plus opt-in compilation strategies; self-hosted Decision Model (System-1) judge covering catalogue/contract rubrics, gold-set cut-off tuning, and user-defined policies — running **2.3x faster** using roughly **a quarter of the GPU time** versus LLM judges. Tech stack: Python, Hugging Face, Docker, FastAPI, AWS, Redis, vLLM, PyTorch, MLflow.
  - **Kaizen Gaming**, *Machine Learning Engineer*, Thessaloniki, GR (05/2025 – 08/2026): PySpark/Databricks/Azure data pipelines powering an agentic CX chatbot; multi-agent sports betting Copilot (Python, LangChain, LangGraph) achieving **35% (D7) Retention** and **30% Add-to-Betslip conversion rate**; FastAPI/Docker/Redis RESTful API serving; LangSmith and RAGAS evaluation dashboards; automated topic modeling and trend discovery pipeline on Copilot conversations.
  - **Atypon Systems (Wiley)**, *Machine Learning Engineer*, Thessaloniki, GR (06/2020 – 05/2025): hybrid retrieval (Elasticsearch) + LLMs (Gemini, Llama) via LangChain and Self-RAG with fine-tuned MiniLM bi-encoders (**+100% recommended article CTR**, **+20% search CTR**); Transformer taxonomy and automated tagging (**+30% Success Search Rate**, **>90% reduction in manual tagging time**); NVIDIA Triton Inference Server with quantization and ONNX; real-time streaming user profiling (**+300% new user registrations**, **+200% authenticated sessions**); SciRepEval, BEIR, RAGAS, and LLM-as-a-judge evaluation pipelines.
  - **Independent Consultant** (Selected Consulting & Projects), *Machine Learning/Data Engineer*, Thessaloniki, GR (04/2023 – 09/2023, part-time during tenure at Atypon Systems): Elasticsearch hybrid RAG for influencer profile search; OpenAI/Hugging Face pipeline for educational materials; PyTorch/OpenCV headshot generation service deployed via FastAPI and Docker.
- **Achievements & Certifications:** Google Hash Code (2nd of 12 UoM teams, top 20% in Greece); Kaggle Jigsaw Unintended Bias in Toxicity Classification (top 6% worldwide); Agentic AI MOOC Legendary Tier (UC Berkeley RDI, Fall 2025); Machine Learning in Production (DeepLearning.AI, May 2023); Deep Learning Specialization (DeepLearning.AI, Oct 2020); Machine Learning (Stanford/Coursera, Nov 2019).
- **Languages:** Greek (Native), English (C2/Proficient).
- **Public links & contact:** `constantinos.giantsios (at) gmail.com` (`mailto:constantinos.giantsios@gmail.com`), `k.giantsios (at) uom.edu.gr` (`mailto:k.giantsios@uom.edu.gr`), GitHub (`https://github.com/CoGian`), LinkedIn (`https://www.linkedin.com/in/constantinos-giantsios/`), portfolio (`https://cogian.github.io/CoGian/`), MININIO on Google Play (`https://play.google.com/store/apps/details?id=com.kgiantsios.mininiocarbtracker`). Do not publish the CV's personal phone number on web pages unless explicitly requested.

### Repository assets

- Profile & brand marks: `assets/images/profile.jpg`, `assets/logo.svg`, `assets/favicon.svg`
- Employer & university logos: `assets/images/logo_omilia.png`, `assets/images/logo_kaizen.png`, `assets/images/logo_atypon.png`, `assets/images/logo_auth.png`, `assets/images/logo_uom.webp`
- Project visuals: `assets/images/thumbnails/thumb-{interpretable,toxic,greekbert,mininio}.png`, `projects/interpretable-multi-label-learning/assets/images/interpretable-ai-overview.png`, `projects/keyword-extraction-with-greekBERT/assets/images/greekbert-keyword-extraction-overview.png`, `projects/toxic-comment-detection/assets/images/toxic-detection-overview.png`
- CV PDF: `assets/docs/CV_GIANTSIOS.pdf` (synced with the updated CV)

### Confirmed absences (do not fabricate)

- No client testimonials, consulting case-study quotes, or consulting rates/availability claims.
- No published PhD papers or dissertation links yet.
- No press mentions or third-party download figures for MININIO.

## Product Principles

1. **Lead with verified evidence:** Anchor credibility in concrete architectures, systems, and measured production or academic outcomes rather than generic claims.
2. **Support fast scanning and deep inspection:** Let recruiters and clients verify seniority and reach CV or contact actions immediately, while preserving technical rigor on project write-ups for peers.
3. **Unify engineering and research:** Present production LLM engineering, active PhD research in LLM serving, and end-to-end product shipping (including MININIO) as one coherent profile.
4. **Protect repository boundaries:** Keep portfolio work decoupled from MININIO's automated CI pipeline (`build/build.py` -> `mininio/`).
5. **Keep content truthful to the CV:** Treat the user's latest CV and confirmed bio as the factual baseline; flag missing assets or stale files instead of inventing placeholders.
