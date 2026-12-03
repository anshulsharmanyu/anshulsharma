/* =====================================================================
   SITE CONTENT — this is the only file you normally need to edit.
   ---------------------------------------------------------------------
   • Each object in `tabs` becomes a tab in the navigation, in order.
   • To ADD A TAB: copy any tab block below, give it a new unique `id`
     and `label`, and pick a `type`:
        "about"    → intro text + highlights + skills
        "timeline" → roles / degrees with dates and bullet points
        "list"     → papers, articles, talks, awards… (each item can have a link)
        "cards"    → events shown as cards with stats (used for Judging & Mentorship)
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
  // Contact form: messages are emailed to you via Web3Forms (free, 250/month).
  // Get a key at https://web3forms.com (enter the email that should receive messages),
  // then paste it below. The key is safe to be public and does not reveal your email.
  contact: {
    web3formsKey: "2bd65324-eadf-4d5d-930b-9d1ceec47e90",
    subject: "New message from your portfolio site",
  },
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
          url: "https://isctm.org/posters/video-vs-audio-based-panss-independent-review-a-comparison-of-score-discrepancy-rates-in-2-large-acute-schizophrenia-clinical-trials/",
          links: [
            { label: "View poster on ISCTM", url: "https://isctm.org/posters/video-vs-audio-based-panss-independent-review-a-comparison-of-score-discrepancy-rates-in-2-large-acute-schizophrenia-clinical-trials/" },
            { label: "ISCTM conference", url: "https://isctm.org" },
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

    /* ------------------------------------------- JUDGING & MENTORSHIP
       type "cards": each entry becomes a card. Fields:
         event, year, organizer, role, url, location,
         teams (number of teams/projects judged — totals are shown automatically),
         tracks (list of tracks or criteria), note (one line), links (extra buttons) */
    {
      id: "judging",
      label: "Judging & Mentorship",
      type: "cards",
      blurb: "Judging hackathons and mentoring builders, reviewing projects on technical depth, real-world impact and how well the idea ships.",
      items: [
        {
          event: "Build Your First AI App",
          year: "2026",
          organizer: "Yasir Insights on Devpost",
          role: "Judge",
          location: "Online",
          note: "A beginner-friendly, 30-day online hackathon with 945 participants building chatbots, study and document assistants, and productivity apps.",
          tracks: ["Creativity", "Implementation", "Real-world impact", "Presentation"],
          url: "https://build-your-first-ai-app.devpost.com/",
          links: [{ label: "Hackathon page", url: "https://build-your-first-ai-app.devpost.com/" }],
        },
        // { event: "Event name", year: "2026", organizer: "Organizer", role: "Mentor", location: "City or Online",
        //   teams: 20, tracks: ["AI / ML"], note: "One line about it.", url: "https://…" },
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
        {
          title: "Winner, Best NYU API hack (NYU API / MuleSoft) — Day2Day",
          meta: "HackNYU 2019",
          date: "2019",
          description: "A web app that helps NYU students plan their days around campus events that don't clash with their classes.",
          url: "https://devpost.com/software/engageme",
          links: [{ label: "View project on Devpost", url: "https://devpost.com/software/engageme" }],
        },
        {
          title: "Winner, IBM Best Use of IBM Cloud — moodSwinger",
          meta: "BostonHacks Fall 2018 · Boston University",
          date: "2018",
          description: "A home-automation app that reads mood from a photo and plays a calming Spotify playlist on a Bose SoundTouch speaker.",
          url: "https://devpost.com/software/moodswinger",
          links: [{ label: "View project on Devpost", url: "https://devpost.com/software/moodswinger" }],
        },
        {
          title: "Winner, Best Domain Name (Domain.com) — YummyTumy",
          meta: "hackNY Fall 2018",
          date: "2018",
          description: "A mobile app that recognises a photographed dish, then suggests nearby restaurants and ways to cook it at home.",
          url: "https://devpost.com/software/yummytumy",
          links: [{ label: "View project on Devpost", url: "https://devpost.com/software/yummytumy" }],
        },
        { title: "Merit scholarship for M.S. in Computer Science", meta: "New York University", date: "2017", url: "", links: [{ label: "NYU Computer Science", url: "https://cs.nyu.edu" }] },
      ],
    },
  ],
};
