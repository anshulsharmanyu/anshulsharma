/* =====================================================================
   SITE CONTENT — this is the only file you normally need to edit.
   ---------------------------------------------------------------------
   • Each object in `tabs` becomes a tab in the navigation, in order.
   • To ADD A TAB: copy any tab block below, give it a new unique `id`
     and `label`, and pick a `type`:
        "about"    → intro text + highlights + skills
        "timeline" → roles / degrees with dates and bullet points
        "list"     → papers, articles, talks, awards… (each item can have a link)
        "cards"    → events shown as cards with stats (used for hackathon judging)
   • Tabs whose `items` list is empty are hidden automatically,
     so you can prepare a tab now and it appears once you add an entry.
   • Links: put the full URL (https://…) in `url`. Leave "" if none.
   • Extra link buttons: any entry can also have
        links: [{ label: "Paper", url: "https://…" }, { label: "Slides", url: "https://…" }]
     Each one shows as a small clickable button under the entry.
   ===================================================================== */

window.SITE = {
  name: "Anshul Sharma",
  title: "AI/ML Engineer · GenAI, LLM Evaluation & Knowledge Systems",
  location: "New York Metro Area",
  now: "Senior Manager, Knowledge Systems at Bristol Myers Squibb",
  email: "anshul.sharma@nyu.edu",
  links: [
    { label: "LinkedIn", url: "https://www.linkedin.com/in/sharma-anshul" },
    // { label: "GitHub", url: "https://github.com/your-username" },
    // { label: "Google Scholar", url: "https://scholar.google.com/citations?user=..." },
  ],
  resumeUrl: "", // e.g. "resume.pdf" after you add the file to this folder

  tabs: [
    /* ------------------------------------------------------------- ABOUT */
    {
      id: "about",
      label: "About",
      type: "about",
      intro: [
        "I'm an AI/ML engineer with about ten years of experience designing, building and shipping production GenAI and machine-learning systems end to end.",
        "I build RAG pipelines, agentic workflows and LLM evaluation frameworks, and take them from prototype to enterprise deployment in regulated biopharma environments. I work directly with clinical, scientific and business users to turn ambiguous problems into working software — then keep iterating in production.",
      ],
      highlights: [
        { value: "~10 yrs", label: "building ML & software systems" },
        { value: "70%", label: "less time on deviation & endpoint reporting" },
        { value: "$10M+", label: "revenue supported by clinical AI work" },
      ],
      skills: [
        { group: "LLMs & GenAI", items: ["RAG (hybrid search, reranking, citation grounding)", "Agentic workflows", "Tool use / function calling", "Fine-tuning (LoRA / PEFT)", "LangChain", "LangGraph", "Vector databases"] },
        { group: "AI Evaluation", items: ["LLM-as-judge", "Recall@k, MRR, faithfulness", "Hallucination detection", "Golden datasets", "Regression testing", "Ragas", "DeepEval"] },
        { group: "Reinforcement Learning", items: ["RLHF", "Reward modeling", "DPO", "PPO"] },
        { group: "Machine Learning", items: ["Deep learning", "NLP", "Transformers", "PyTorch", "Bayesian methods", "Causal inference", "Experimental design"] },
        { group: "MLOps & Infrastructure", items: ["Docker", "Kubernetes", "FastAPI", "CI/CD", "Airflow", "Model monitoring", "AWS Bedrock", "Azure ML"] },
        { group: "Data & Cloud", items: ["Python", "SQL", "PySpark", "Databricks", "Snowflake", "Redshift", "AWS", "Azure", "GCP"] },
      ],
    },

    /* -------------------------------------------------------- EXPERIENCE */
    {
      id: "experience",
      label: "Experience",
      type: "timeline",
      items: [
        {
          title: "Senior Manager, Knowledge Systems",
          org: "Bristol Myers Squibb",
          url: "https://www.bms.com",
          dates: "2026 – Present",
          points: [
            "Building a unified data platform that puts historical enterprise datasets behind a RAG and LLM natural-language query layer, so business users can query structured and unstructured data without analyst support.",
            "Co-built an LLM-powered pipeline that auto-generates deviation reports, cutting preparation and review time by 70%.",
            "Embedded with Quality users to scope requirements, ship rapid prototypes, and iterate on retrieval quality and evaluation metrics in production.",
          ],
        },
        {
          title: "Senior Data Scientist",
          org: "Clario, part of Thermo Fisher Scientific",
          url: "https://clario.com",
          dates: "2021 – 2026",
          points: [
            "Architected an enterprise RAG platform with LangChain and vector databases, delivering context-aware, auditable document intelligence for internal teams and trial sponsors.",
            "Built GenAI and NLP pipelines to detect protocol deviations and summarize findings across clinical trials, reducing downstream decision delays by 30%.",
            "Engineered discrepancy-detection algorithms for clinical endpoint data, reducing reporting turnaround by 70% and contributing to sponsor retention.",
            "Built ML, analytics and AI solutions on clinical endpoint data across multiple therapeutic studies, supporting $10M+ in revenue.",
            "Modernized ML infrastructure with Azure ML pipelines, improving deployment efficiency by 30% and standardizing CI/CD and MLOps practice across teams.",
            "Led a cross-functional team of data scientists, ML engineers and analysts, and set engineering standards for model development, documentation and reproducibility.",
          ],
        },
        {
          title: "Data Scientist",
          org: "Chatham Financial",
          url: "https://www.chathamfinancial.com",
          dates: "2019 – 2021",
          points: [
            "Led the cloud data-science infrastructure setup and designed scalable data pipelines across projects.",
            "Developed and deployed an NLP document classifier in production.",
            "Built an NLP pipeline that highlights key terms in PDF documents, eliminating manual checks and improving operational efficiency by 50%.",
          ],
        },
        {
          title: "Data Scientist",
          org: "Revelio Labs",
          url: "https://www.reveliolabs.com",
          dates: "2019",
          points: ["Automated ETL pipelines, optimized Redshift, and built predictive analytics for workforce outcomes."],
        },
        {
          title: "Software Engineer",
          org: "Optimus Information",
          url: "https://www.optimusinfo.com",
          dates: "2015 – 2017",
          points: ["Built performance-monitoring frameworks and CI/CD workflows for enterprise applications."],
        },
      ],
    },

    /* --------------------------------------------------------- EDUCATION */
    {
      id: "education",
      label: "Education",
      type: "timeline",
      items: [
        {
          title: "Master of Science, Computer Science",
          org: "New York University",
          url: "https://cs.nyu.edu",
          dates: "2017 – 2019",
          points: ["Admitted with a merit scholarship."],
        },
        {
          title: "Bachelor of Technology, Electronics & Communication",
          org: "Guru Gobind Singh Indraprastha University (GGSIPU)",
          url: "http://www.ipu.ac.in",
          dates: "2011 – 2015",
          points: [],
        },
      ],
    },

    /* ------------------------------------------------------ PUBLICATIONS */
    {
      id: "publications",
      label: "Research",
      type: "list",
      blurb: "Papers, posters and conference presentations.",
      items: [
        {
          title: "Video vs audio-based PANSS independent review: a comparison of score discrepancy rates in 2 large acute schizophrenia clinical trials",
          meta: "Poster · ISCTM 2026 Autumn Conference",
          date: "2026",
          tag: "Co-author",
          url: "", // link to the poster / abstract (makes the title clickable)
          links: [
            { label: "ISCTM conference", url: "https://isctm.org" },
            // { label: "Poster PDF", url: "https://…" },
          ],
        },
        {
          title: "Override missing data in AD",
          meta: "Poster · ADPD 2027",
          date: "2027",
          tag: "Upcoming",
          url: "",
          links: [
            { label: "ADPD conference", url: "https://adpd.kenes.com" },
          ],
        },
      ],
    },

    /* ---------------------------------------------------------- ARTICLES */
    {
      id: "articles",
      label: "Articles",
      type: "list",
      blurb: "Writing on GenAI, LLM evaluation and applied ML.",
      items: [
        // { title: "Article title", meta: "Medium", date: "2026", url: "https://…", description: "One-line summary." },
      ],
    },

    /* --------------------------------------------------- HACKATHON JUDGING
       type "cards": each entry becomes a card. Fields:
         event, year, organizer, role, url, location,
         teams (number of teams/projects judged — totals are shown automatically),
         tracks (list of tracks you judged), note (one line)
       Uncomment and edit the example lines below (remove the leading //). */
    {
      id: "community",
      label: "Community",
      type: "cards",
      blurb: "Giving back to the builder community — judging hackathons and reviewing projects on technical depth, real-world impact and how well the idea ships.",
      items: [
        // { event: "Example Hackathon", year: "2026", organizer: "Organizer name", role: "Judge", location: "New York, NY", teams: 40, tracks: ["AI / ML", "Healthcare"], note: "Replace with your real events in content.js.", url: "", links: [{ label: "Event page", url: "" }, { label: "Winning projects", url: "" }] },
        // { event: "Example AI Challenge", year: "2025", organizer: "University / company", role: "Lead Judge", location: "Virtual", teams: 25, tracks: ["Generative AI"], note: "", url: "" },
      ],
    },

    /* ------------------------------------------------------- MEMBERSHIPS */
    {
      id: "memberships",
      label: "Memberships",
      type: "list",
      blurb: "Professional memberships and service.",
      items: [
        // { title: "Senior Member", meta: "IEEE", date: "2026", url: "https://…" },
      ],
    },

    /* -------------------------------------------------------- RECOGNITION */
    {
      id: "awards",
      label: "Awards",
      type: "list",
      items: [
        { title: "Multiple peer recognitions for above-and-beyond delivery", meta: "Clario", date: "2025", url: "" },
        { title: "1st Place — NYU IT sponsor challenge", meta: "NYU Hackathon", date: "2019", url: "" },
        { title: "1st Place — IBM sponsor challenge", meta: "Boston University Hackathon", date: "2018", url: "" },
        { title: "Merit scholarship for M.S. in Computer Science", meta: "New York University", date: "2017", url: "" },
      ],
    },
  ],
};
