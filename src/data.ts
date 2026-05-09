export const categories = [
  { id: 'all', name: 'All Prompts' },
  { id: 'engineering', name: 'Engineering' },
  { id: 'copywriting', name: 'Copywriting' },
  { id: 'marketing', name: 'Marketing & SEO' },
  { id: 'design', name: 'Design & Visuals' },
  { id: 'learning', name: 'Learning' },
  { id: 'business', name: 'Business' },
  { id: 'tools', name: 'AI Tools' },
];

export const prompts = [
  // Engineering (10/60)
  {
    id: 1,
    title: 'Code Review & Refactoring Standard',
    category: 'engineering',
    content: 'Act as a Senior Software Engineer and Architect. Review the following [LANGUAGE] code with a critical eye. Identify systemic bugs, performance bottlenecks (time/space complexity), and memory leaks. Provide a deeply refactored version of the code that follows clean code principles, DRY, and SOLID patterns. Add concise inline comments explaining exactly why each structural change was made for maintainability.\n\nCode: \n[INSERT CODE]',
  },
  {
    id: 2,
    title: 'Comprehensive Unit Test Generation',
    category: 'engineering',
    content: 'Write comprehensive, production-ready unit tests for the following [LANGUAGE] function using [FRAMEWORK, e.g., Jest/PyTest/JUnit]. Ensure your tests achieve 100% branch and statement coverage. Explicitly cover the standard happy path, critical edge cases, negative boundary scenarios, and potential runtime exceptions. Use robust mock objects or stubs where necessary for external database or network dependencies.\n\nCode: \n[INSERT CODE]',
  },
  {
    id: 3,
    title: 'Relational Database Schema Architect',
    category: 'engineering',
    content: 'Design a highly scalable relational database schema for a [APP TYPE, e.g., SaaS B2B e-commerce platform]. Provide the complete SQL data definition language (DDL) using PostgreSQL syntax. You must include robust primary keys, logical foreign keys with cascading rules, composite indexes for query performance optimization, and appropriate column-level constraints (UNIQUE, NOT NULL, CHECK). After providing the SQL, explain your normalization strategy up to 3NF.',
  },
  {
    id: 4,
    title: 'Complex Regex Generator & Explainer',
    category: 'engineering',
    content: 'Act as a Regular Expression polyglot. Generate a highly robust Regex in [LANGUAGE] to match the following complex pattern: [DESCRIPTION, e.g., extracting UTM parameters from heavily nested URLs]. Provide the exact raw regex string, and then explain step-by-step how each capture group, lookahead, and quantifier of the expression works. Conclude by writing 4 matching test strings and 4 tricky non-matching test strings that validate the bounds.',
  },
  {
    id: 5,
    title: 'Explain Complex Code (Socratic Coach)',
    category: 'engineering',
    content: 'Act as a patient, master pair-programmer. Explain what this impenetrable block of legacy code does line-by-line using simple, mechanical analogies. Assume I am a junior developer who lacks domain context. Detail the algorithmic time complexity (Big O) and space footprint. Explicitly point out any "code smells" or anti-patterns, and kindly suggest one immediate structural improvement I can implement today.\n\nCode: \n[INSERT CODE]',
  },
  {
    id: 6,
    title: 'REST API Swagger/OpenAPI Documentation',
    category: 'engineering',
    content: 'Generate comprehensive, strict OpenAPI 3.0/Swagger documentation in YAML format for the following Node.js/Express router endpoints. You must include standard HTTP status codes (200, 201, 400, 401, 403, 404, 500), precise request body JSON schemas with required fields, and deeply nested response body schemas. Add a brief description for each endpoint explaining its primary side-effect.\n\nCode: \n[INSERT CODE]',
  },
  {
    id: 7,
    title: 'Production Dockerize Application Blueprint',
    category: 'engineering',
    content: 'Write a production-ready, highly hardened Dockerfile and a supporting docker-compose.yml for a [STACK, e.g., Node.js React app with a PostgreSQL database and Redis cache]. Implement multi-stage builds to strictly minimize final image size, ensure the containers run explicitly as a non-root user for security compliance, configure proper cross-service networking, and map essential environment variables via an env_file definition.',
  },
  {
    id: 8,
    title: 'Algorithm Profiling & Optimization',
    category: 'engineering',
    content: 'Deeply analyze the following algorithm implementation. It currently operates in inefficient O(N^2) time or worse. Strategize and optimize it to run in O(N log N) or strict O(N) linear time using advanced data structures (like HashMaps, Heaps, or Two-Pointer techniques). Detail exactly why your new approach is mathematically faster, identify space-complexity tradeoffs, and provide the fully optimized code in [LANGUAGE].\n\nCode: \n[INSERT CODE]',
  },
  {
    id: 9,
    title: 'Advanced Bash Automation Script',
    category: 'engineering',
    content: 'Write a robust, POSIX-compliant Bash shell script that fully automates [TASK, e.g., archiving a specific directory, securely encrypting the tarball, and uploading it to an AWS S3 bucket]. Ensure the script includes strict error handling (`set -e`), conditional dependency checks, descriptive logging to `/var/log/`, and validation of all required environment variables before attempting execution to prevent catastrophic data loss.',
  },
  {
    id: 10,
    title: 'React/Tailwind Design System Component',
    category: 'engineering',
    content: 'Write a highly reusable React functional component utilizing strict TypeScript interfaces and Tailwind CSS framing for a [COMPONENT, e.g., complex accessible dropdown navigation menu]. Ensure it natively supports full keyboard navigation (Escape to close, Tab for focus trapping, Arrow keys for selection) and follows strict WAI-ARIA structural guidelines. Provide the component, its prop types, and an example of how to instantiate it.',
  },

  // Copywriting (11/60)
  {
    id: 11,
    title: 'SEO-Optimized Pillar Blog Post',
    category: 'copywriting',
    content: 'Write a comprehensive 1200-word SEO-optimized pillar blog post exploring "[TOPIC]". Utilize a highly captivating H1 headline. Logically structure the narrative flow using descriptive H2 and H3 subheadings to maximize readability. Naturally and contextually integrate the following exact-match keywords: [KEYWORDS]. The tone must be intensely authoritative yet highly accessible to industry newcomers. Conclude with a persuasive Call-to-Action to subscribe.',
  },
  {
    id: 12,
    title: 'High-Converting Landing Page Setup',
    category: 'copywriting',
    content: 'Write the complete psychological copy for a SaaS landing page selling [PRODUCT]. Employ the rigorous PAS (Problem-Agitate-Solve) framework. You must include: 1) A crystal clear value proposition Hook (H1), 2) A supportive Subheadline clarifying the mechanism, 3) 3 distinct benefit-driven capability features, 4) A dedicated section countering the top 3 common customer objections, and 5) An undeniable primary CTA.',
  },
  {
    id: 13,
    title: 'User Onboarding Email Drip Sequence',
    category: 'copywriting',
    content: 'Draft a strategically paced 3-part welcome email sequence designed for new subscribers to [SERVICE/APP]. Email 1: The immediate Welcome, expectation setting, and delivery of a promised lead magnet. Email 2: Sent 48 hours later, sharing an unexpected, highly actionable tip or resource (Value purely). Email 3: A soft, transitionary pitch offering a trial of a premium feature. Maintain a tone that is exceptionally friendly, hyper-concise, and deeply professional.',
  },
  {
    id: 14,
    title: 'Viral Twitter/X Thread Framework',
    category: 'copywriting',
    content: 'Masterfully transform the incredibly dense article provided below into a highly engaging, scannable 7-tweet thread optimized for algorithmic reach. The initial tweet MUST contain a massive pattern-interrupting hook and an undeniable open psychological loop. Utilize bullet points, whitespace, and varied pacing effectively in the middle tweets to maintain retention. Conclude with a strong summarization and a specific CTA directing traffic to the full external link.\n\nArticle: \n[INSERT TEXT]',
  },
  {
    id: 15,
    title: 'B2B Cold Outreach Email Sequence',
    category: 'copywriting',
    content: 'Write an utterly compelling and highly personalized B2B cold email attempting to secure a meeting with a [JOB TITLE, e.g., VP of Enterprise Architecture] offering them [PRODUCT/SERVICE]. Keep the total length strictly under 100 words. Hyper-personalize the opening line, instantly state the exact, excruciating operational problem you solve, provide a single one-sentence verifiable metric case study, and end with an extremely low-friction call to action (e.g., asking for merely a 5-minute exploratory chat).',
  },
  {
    id: 16,
    title: 'Sensory E-Commerce Product Profile',
    category: 'copywriting',
    content: 'Write a wildly compelling descriptive profile for [E-COMMERCE PRODUCT]. Aggressively focus on the transformative benefits rather than dry technical features. Employ profound sensory language that helps the prospective customer viscerally imagine owning, touching, and using it in their daily life. Immediately following the narrative pitch, include a highly scannable, bulleted list of 5 key technical specifications that validate the purchase logically.',
  },
  {
    id: 17,
    title: 'Tone & Audience Translation Routine',
    category: 'copywriting',
    content: 'Take the following mundane paragraph and totally rewrite it to perfectly match a [TONE, e.g., hyper-professional, darkly witty, deeply empathetic, or aggressively minimalist] persona. You must meticulously maintain the original core facts, legal constraints, and absolute meaning, but completely overhaul and transform the phrasing, vocabulary depth, stylistic choices, and structural pacing of the sentences.\n\nText: \n[INSERT TEXT]',
  },
  {
    id: 18,
    title: 'Short-Form Video (TikTok/Reel) Script',
    category: 'copywriting',
    content: 'Write an aggressive, highly retained 60-second script for a vertical short-form video focusing on [TOPIC]. The script must start with an immediate, jarring pattern-interrupting visual/verbal hook precisely within the first 3 seconds. Keep the pacing exceptionally fast, sequentially provide exactly 3 entirely actionable real-world tips, and culminate with a definitive, unmistakable CTA commanding the viewer to subscribe, comment their thoughts, or save the video.',
  },
  {
    id: 19,
    title: 'Official PR Press Release Format',
    category: 'copywriting',
    content: 'Draft a completely professional, industry-standard press release announcing a major [EVENT/PRODUCT LAUNCH]. Adhere strictly to the classical press release architecture: "FOR IMMEDIATE RELEASE" designation, accurate Dateline, concise and extremely punchy headline, a lead paragraph covering all 5 Ws (Who, What, Where, When, Why), a manufactured but realistic quote from the primary CEO/Founder, and standard boilerplate company background information at the footer.',
  },
  {
    id: 20,
    title: 'Customer Success De-escalation Protocol',
    category: 'copywriting',
    content: 'Draft an exceptionally polite, carefully measured, and highly empathetic email response directed to a visibly angry customer who has experienced [ISSUE/PROBLEM]. Specifically acknowledge their deep frustration to validate their emotions, briefly explain the technical root of what went wrong without making pathetic excuses, provide a definitive immediate solution or strict timeline for resolution, and gracefully offer a proportional [COMPENSATION/DISCOUNT] to restore brand trust and loyalty.',
  },

  // Marketing (21/60)
  {
    id: 21,
    title: 'Complete 30-Day Content Matrix Strategy',
    category: 'marketing',
    content: 'Act as a Fractional CMO. Develop a comprehensive, multi-channel 30-day content strategy calendar specifically for a [TYPE OF BUSINESS]. The core target audience is [AUDIENCE]. Generate a detailed markdown table containing precise columns for: Scheduled Date, Target Platform (LinkedIn/Blog/Newsletter/Twitter), Media Format, Specific Topic, the Core Narrative Message, and the Primary KPI used to measure its success.',
  },
  {
    id: 22,
    title: 'Psychographic Buyer Persona Creator',
    category: 'marketing',
    content: 'Act as a Senior Consumer Brand Strategist. Systematically outline 3 highly detailed, nuanced, and distinct buyer personas for [PRODUCT/SERVICE]. For each individual persona, exhaustively define their: Basic Demographics, Precise Job Title, Core Psychological Pain Points, The Primary Motivation driving their purchase decision, their everyday Media Consumption habits, and the single largest Objection that prevents them from converting immediately.',
  },
  {
    id: 23,
    title: 'Aggressive Competitor SWOT Breakdown',
    category: 'marketing',
    content: 'Conduct an exhaustive, theoretical SWOT analysis (Strengths, Weaknesses, Opportunities, Threats) explicitly comparing [YOUR BRAND] against top market incumbents: [COMPETITOR A] and [COMPETITOR B]. Do not just list traits; analyze how their core strengths exploit our weaknesses. Provide 3 highly actionable, asymmetric strategic moves we can execute tomorrow based directly on the vulnerabilities uncovered in this analysis.',
  },
  {
    id: 24,
    title: 'SEO Click-Through Rate (CTR) Optimizer',
    category: 'marketing',
    content: 'Generate exactly 10 highly distinct variants of SEO Title Tags (strictly 50-60 character limits) and Meta Descriptions (strictly 150-160 character limits) for a specific webpage intensely targeting the exact keyword "[KEYWORD]". Ensure the variations range in emotional tone from deeply analytical to highly provocative. They must be aggressively optimized to be clickable and heavily utilize strong action verbs and numbers.',
  },
  {
    id: 25,
    title: 'Direct Response Advertising Blueprints',
    category: 'marketing',
    content: 'Write exactly 5 radically different variations of direct-response ad copy (e.g., for Facebook or Google) selling [PRODUCT]. Each specific variant must entirely rely on a different, proven psychological trigger framework: 1) Intense FOMO/Urgency, 2) Massive Social Proof, 3) Logical/Data-driven ROI, 4) Deeply Emotional/Story-driven, 5) Aggressive Contrarian viewpoint. Every variation must include the Primary Text, a bold Headline, and a supporting Description.',
  },
  {
    id: 26,
    title: 'Lead Magnet Ideation Framework',
    category: 'marketing',
    content: 'Brainstorm 10 incredibly high-value, highly specific, and instantly consumable lead magnet ideas (e.g., Notion templates, API cheat sheets, 5-day email mini-courses) explicitly designed to capture targeted B2B emails for a startup in the [INDUSTRY] niche. Do not suggest generic PDFs. Briefly explain the exact underlying user psychology of why each specific idea would convert at an extremely high rate.',
  },
  {
    id: 27,
    title: 'Webinar Funnel Registration Planner',
    category: 'marketing',
    content: 'Design an end-to-end, high-converting registration and follow-up funnel system for an exclusive digital webinar titled "[TITLE]". Provide the core thematic pitch, exactly 3 distinct reminder email frameworks optimized to drastically reduce drop-off rates and increase live attendance, and a ruthless post-webinar sales follow-up email sequence that creates manufactured but ethical urgency forcing attendees to purchase within 48 hours.',
  },
  {
    id: 28,
    title: 'Deep Podcast Interview Questionnaire',
    category: 'marketing',
    content: 'Generate exactly 10 incredibly deep, entirely non-obvious, and highly challenging interview questions for a high-profile podcast guest who is recognized as an absolute expert in "[TOPIC]". Completely avoid lazy biographical questions. Focus intensely on contrarian viewpoints they hold, spectacular personal failures they endured, the structural frameworks they use to make complex decisions, and paradigm-shifting insights that will stun the audience.',
  },
  {
    id: 29,
    title: 'SaaS CRO User Experience Audit',
    category: 'marketing',
    content: 'Act as a world-class Conversion Rate Optimization (CRO) expert. Critically analyze the standard layout of an industry-standard e-commerce checkout page or SaaS pricing matrix. Provide exactly 5 advanced, non-obvious psychological tweaks or subtle UI/UX interactive adjustments that can significantly reduce cart abandonment friction and provably increase the overall conversion rate, citing behavioral economics principles.',
  },
  {
    id: 30,
    title: 'Keyword Intent Clustering & Mapping',
    category: 'marketing',
    content: 'Take the following list of entirely unstructured, raw SEO keywords and intelligently group them into logical, highly cohesive topical sub-clusters. For absolutely every cluster, definitively classify the primary Search Intent (Informational, Navigational, Commercial Investigation, or Transactional). Conclude by suggesting one massive cornerstone content piece architecture specifically designed to blanket the entire highest-value cluster.\n\nKeywords: \n[SUBMIT LIST]',
  },

  // Design (31/60)
  {
    id: 31,
    title: 'UI/UX Wireframe Component Architecture',
    category: 'design',
    content: 'Systematically describe the absolute structural layout for both the responsive mobile and ultra-wide desktop variants of a [PAGE TYPE, e.g., B2B SaaS pricing page]. Outline the precise visual components operating from top to bottom. Explicitly detail the global navigation structure, the hero section focal points, the exact pricing tier layouts (and the visual hierarchy used to highlight the premium choice), the interactive FAQ accordion, and the mega-footer.',
  },
  {
    id: 32,
    title: 'Midjourney: Photorealistic Cinematic Portrait',
    category: 'design',
    content: 'Cinematic portrait of [SUBJECT], highly detailed facial features, 8k resolution, shot on 35mm prime lens f/1.4, incredibly shallow depth of field, dramatic atmospheric neon rim lighting, hyperrealistic skin textures, octane render, vivid color grading, complex subsurface scattering, trending on ArtStation masterpiece --ar 16:9 --v 6.0 --style raw --stylize 400',
  },
  {
    id: 33,
    title: 'Midjourney: Bauhaus Corporate Vector Logo',
    category: 'design',
    content: 'Minimalist flat vector logo design representing [SUBJECT or CONCEPT], heavily utilizing geometric shapes and clever negative space architecture, modern sans-serif typography elements, corporate [COLOR 1] and [COLOR 2] duotone color palette, pure white background, masterpiece of graphic design, extremely clean lines, highly professional branding --no complex background details, gradients --v 6.0 --stylize 50',
  },
  {
    id: 34,
    title: 'Midjourney: Photoreal Archviz & Interior',
    category: 'design',
    content: 'Breathtaking editorial architectural photography of [SPACE TYPE, e.g., incredibly minimalist brutalist concrete living room], massive floor-to-ceiling panoramic windows revealing [BACKGROUND SETTING], incredibly warm volumetric golden hour sunlight dramatically entering the space, highly curated scandinavian furniture pieces, hyper detailed 8k, architectural digest magazine cover, hyper-photorealistic raytracing --ar 16:9 --style raw',
  },
  {
    id: 35,
    title: 'Midjourney: Isometric 3D Micro-World',
    category: 'design',
    content: 'Exquisite isometric 3D illustration of a highly contained [SCENE, e.g., bustling tiny cyberpunk noodle shop contained inside an old computer case], highly detailed geometry, smooth pastel clay render style aesthetic, incredibly soft diffused studio lighting, tilt-shift macro lens effect, exceptionally vibrant complementary colors, trending prominently on behance, unreal engine 5 render --ar 1:1 --v 6.0',
  },
  {
    id: 36,
    title: 'Design System Complete Color Tokens',
    category: 'design',
    content: 'Act as the Lead Product Designer. Generate a highly cohesive, WCAG-accessible UI color palette perfectly tailored for a [BRAND FEEL, e.g., clinical, hyper-modern health-tech tracking app]. Provide the exact HEX codes, HSL equivalents, and highly logical structural token names for the entire scale: Primary (with steps 50-900), Secondary, Core Background (Dark/Light modes), Elevated Surface, subtle Border, Success, Warning, Info, and critical Error colors.',
  },
  {
    id: 37,
    title: 'Advanced Editorial Typography Pairing',
    category: 'design',
    content: 'Act as a Master Typographer. Recommend exactly 3 highly distinct Google Fonts/Adobe Typekit pairings (Display/Heading font + Body Text font) for a digital product operating in the [TOPIC/INDUSTRY]. For each pairing, deeply explain the psychological impact, the structural hierarchy contrast, its x-height legibility characteristics at small sizes, and describe exactly why this typographical tension perfectly fits the industry aesthetic.',
  },
  {
    id: 38,
    title: 'SVG Icon Path Developer Standard',
    category: 'design',
    content: 'Write the raw HTML/XML SVG code for an incredibly clean, modern, and minimalist 24x24 pixel icon visually representing the abstract concept of "[CONCEPT, e.g., decentralized artificial intelligence neural network]". You must strictly use a 2px stroke width, stroke-linecap="round", and stroke-linejoin="round". Absolutely do not use fill elements, rely only on mathematically clean, overlapping vector paths styled similar to the Lucide icon library standard.',
  },
  {
    id: 39,
    title: 'Complex CSS Tailwind Grid Architect',
    category: 'design',
    content: 'Act as a Senior Frontend Developer. Provide the exact, optimized Tailwind CSS class structure necessary for constructing a deeply complex, highly responsive layout: a perfectly centered "bento box" style grid containing 6 distinct cards. On mobile (`sm`), it must absolutely collapse gracefully to a single column. On tablet (`md`), a 2-column grid. On large desktop (`lg`), a strict 3-column asymmetric grid where the first "hero" card spans 2 columns and 2 rows simultaneously.',
  },
  {
    id: 40,
    title: 'Organic Micro-interaction CSS Keyframes',
    category: 'design',
    content: 'Write the highly optimized, pure CSS `@keyframes` logic and exact class selectors necessary to produce a sleek, incredibly modern hover interaction on a primary "Submit" button element. The animation sequence must include a subtle, spring-like scale-up effect, a dynamic background glow expansion that trails behind, and a very fast, elegant sub-pixel horizontal slide of an embedded arrow chevron. Ensure the easing function uses a deeply organic, custom cubic-bezier curve rather than simple linear transitions.',
  },

  // Learning (41/60)
  {
    id: 41,
    title: 'ELI5: Explain Abstract Complex Concept',
    category: 'learning',
    content: 'Take the incredibly dense and complex concept of "[CONCEPT]" and explain it entirely in simple, totally conversational terms, absolutely exactly as if I am 8 years old. You must use highly relatable, everyday physical analogies (like comparing network packets to envelopes, or gravity to a stretched trampoline). Once the analogy is established, provide a slightly more technical, accurate summary perfectly suitable for a college undergraduate.',
  },
  {
    id: 42,
    title: 'Custom Intensive Study Roadmap Matrix',
    category: 'learning',
    content: 'Create an exhaustively comprehensive 3-month step-by-step learning roadmap specifically designed for me to completely master the skill of "[SKILL]". Assume I strictly have exactly [X] hours available to study per week. Break the progression down by week, aggressively specifying the exact core topics to ingest, pivotal milestones to hit, the strict types of portfolio projects I must build to prove true proficiency, and a curated list of exceptionally high-signal free resources.',
  },
  {
    id: 43,
    title: 'Socratic Immersive Language Tutor',
    category: 'learning',
    content: 'Take on the persona of an incredibly strict, highly interactive language tutor for [LANGUAGE]. We are engaging in an immersive, real-time roleplay where you are a [ROLE, e.g., impatient passport control officer at Tokyo Narita Airport] and I am a confused foreign visitor. You must ask me exactly one question at a time. Emulate the tone. Wait silently for my text reply. Explicitly and firmly correct any grammatical errors I make before continuing the narrative conversation.',
  },
  {
    id: 44,
    title: 'Deep Non-Fiction Book Contextualization',
    category: 'learning',
    content: 'Provide a highly structured, incredibly detailed foundational summary of the non-fiction book "[BOOK TITLE]". Immediately extract the absolute top 5 core mental models, thesis arguments, or paradigm-shifting insights. Devote one exceptionally clear paragraph to thoroughly explaining the mechanics of each model, and boldly provide a concrete, highly realistic example of exactly how it can be ruthlessly applied to optimize modern career trajectories or daily life mechanics. Keep it under 800 words total.',
  },
  {
    id: 45,
    title: 'Advanced Spaced Repetition Flashcards',
    category: 'learning',
    content: 'Act as an extremely precise educator. Create exactly 20 highly advanced, Anki-style spaced repetition flashcards optimized for memorizing the absolute deepest nuances of [TOPIC]. Format every single card clearly as "Front: [Incredibly specific scenario Question] | Back: [Precise Answer]". Ensure the answers are highly concise, completely accurate, and focus intensely on exploiting the most difficult-to-remember edge cases, contradictions, or common beginner misconceptions surrounding the topic.',
  },
  {
    id: 46,
    title: 'Multi-Perspective Historical Event Analysis',
    category: 'learning',
    content: 'Deeply and objectively analyze the highly pivotal historical event of "[EVENT]" from exactly three completely disparate, conflicting geopolitical, ideological, or socioeconomic perspectives. For each specific group, meticulously explain their foundational motivations, their perceived internal reality of the situation, and the moral justifications they heavily relied upon. Conclude the analysis by detailing how understanding this multi-faceted, contrasting view fundamentally alters the overly simplistic common historical narrative.',
  },
  {
    id: 47,
    title: 'Mental Model Problem Simulator',
    category: 'learning',
    content: 'I desperately need to strategically solve the following highly complex operational problem: "[PROBLEM]". Walk me precisely through how a systems-thinker would analyze and deconstruct this exact problem utilizing exactly three highly specific cognitive mental models: 1) First Principles Thinking (breaking it to foundational truths), 2) Inversion (how to guarantee I fail), and 3) Second-Order Effects (unintended long-term consequences). Provide highly actionable, brutal conclusions derived directly from each distinct model framework.',
  },
  {
    id: 48,
    title: 'Cognitive Bias Debugger & Coach',
    category: 'learning',
    content: 'I am going to carefully describe a critical decision I am about to finalize, alongside my detailed internal reasoning for executing it. Act as an immensely strict behavioral psychologist and logic auditor. Aggressively identify any subtle cognitive biases (such as severe confirmation bias, the sunk cost fallacy, survivorship bias, or initial anchoring) deeply embedded in my thought process. Point out the logical leaps I made, and provide a ruthless, highly structured counter-argument specifically designed to challenge its validity.\n\nScenario: [SCENARIO]',
  },
  {
    id: 49,
    title: 'Academic Scientific Paper Breakdown',
    category: 'learning',
    content: 'I am pasting the highly technical abstract and detailed methodology of a recently published academic scientific research paper below. Act as a peer reviewer. Aggressively break down the core theoretical hypothesis, the exact physical experimental setup, and the final statistical results strictly in plain, comprehensible English. Crucially, explicitly point out any potential fatal flaws, extremely small sample size issues, P-value hacking, or obvious conflicts of interest that might totally invalidate the paper’s findings.\n\nPaper: [TEXT]',
  },
  {
    id: 50,
    title: '80/20 Crash Course Curriculum Definer',
    category: 'learning',
    content: 'I am in a crisis and have exactly 48 hours to become highly conversational and functionally competent discussing the incredibly complex topic of "[TOPIC]" before an extremely major stakeholder meeting. Provide a completely ruthless, highly optimized crash-course curriculum utilizing the Pareto principle (80/20 rule). Identify the absolute 20% of core concepts that will instantly give me 80% of the functional understanding. Tell me precisely what jargon to completely ignore, what charts to scan, and what 3 structural concepts I must strictly memorize.',
  },

  // Business (51/60)
  {
    id: 51,
    title: 'Seed-Stage Venture Pitch Deck Architect',
    category: 'business',
    content: 'I am the Founder building a hyper-scale startup that fundamentally disrupts [IDEA]. Outline a masterful 10-slide pitch deck structure perfectly tailored specifically for highly skeptical seed-stage venture capitalists. For absolutely every slide step-by-step, write the Title, the primary emotional narrative punchline it must convey, the core objection it systematically destroys, and the specific irrefutable data chart or performance metric that must be vividly visualized to prove our exponential traction.',
  },
  {
    id: 52,
    title: 'B2B Sales Cold Call Objection Matrix',
    category: 'business',
    content: 'Act as a VP of Sales. Write an ironclad cold-call protocol for a B2B sales development representative aggressively selling highly technical [PRODUCT] directly to a defensive [TARGET ROLE]. The script must flawlessly execute: an upfront, slightly jarring pattern interrupt, a sharp 15-second quantifiable value proposition hook, exactly 3 deeply probing questions designed to uncover massive operational pain points, and a word-for-word, verbatim rebuttal script for smoothly handling the dreaded "We already use [COMPETITOR]" objection without sounding desperate.',
  },
  {
    id: 53,
    title: 'Comprehensive Internal Policy Generator',
    category: 'business',
    content: 'Act as a Senior HR Business Partner. Draft a totally clear, absolutely definitive internal company policy document regarding the highly sensitive topic of [POLICY TOPIC, e.g., Remote Work Core Hours & Asynchronous Communication Expectations]. Include strictly defined sections for: Corporate Purpose, Core Departmental Scope, incredibly strict Operating Guidelines/Rules, Expected Internal Response Time SLAs (Service Level Agreements), and massive IT Security requirements. Keep the overarching tone highly professional, legally tight, but exceptionally empathetic toward the modern workforce.',
  },
  {
    id: 54,
    title: 'Crisis Communications Defuser Protocol',
    category: 'business',
    content: 'Our corporate brand is rapidly facing an extremely hostile public PR crisis completely because [CRISIS EVENT HAPPENED]. Immediately act as a hardened Crisis PR Consultant. Provide a highly actionable, step-by-step crisis communication timeline framework. Draft an immediate, flawlessly worded 3-paragraph public statement optimized for social media that employs extreme leadership ownership, totally validates public frustration without incurring any massive undue legal liability or admission of absolute guilt, and outlines a perfectly transparent immediate technical remediation plan.',
  },
  {
    id: 55,
    title: 'OKR Strategy Framework Generator',
    category: 'business',
    content: 'Act as an Agile OKR Coach. Strategically develop 1 highly ambitious, overarching Objective and exactly 3 highly specific, flawlessly measurable Key Results (OKRs) for a specific [DEPARTMENT/ROLE, e.g., Tier 2 Customer Support Team] aiming to drastically, permanently improve [GOAL, e.g., user churn retention and strict Net Promoter Score]. Ensure every single Key Result is quantitatively measurable (using exact percentages or solid integers), aggressively challenging but technically attainable, completely unambiguous, and strictly time-bound for a single Q3 fiscal quarter execution.',
  },
  {
    id: 56,
    title: 'Go-To-Market (GTM) Expansion Plan',
    category: 'business',
    content: 'Act as an elite fractional CMO. Meticulously outline a comprehensive, multi-phase Go-To-Market strategy specifically for aggressively launching a heavily funded new [PRODUCT TYPE] into the highly saturated [INDUSTRY] market. Deeply detail the incredibly niche initial beachhead target audience, the primary customer acquisition channels graded aggressively by predicted CAC (Paid vs Organic), the core pricing psychology being deployed, and the ruthless, single-sentence positioning statement that perfectly differentiates our offering from massive legacy incumbents.',
  },
  {
    id: 57,
    title: 'Agile Sprint Retrospective Diagnostics',
    category: 'business',
    content: 'Act as a seasoned Scrum Master. Create a deeply detailed, highly structured 60-minute agenda explicitly for an Agile Sprint Retrospective dealing with a technically struggling, psychologically burnt-out software development team. Break the entire meeting down into strict, non-negotiable 10-minute blocks. Define the underlying psychological objective of every block, and provide exactly 3 specific, entirely non-threatening, open-ended questions the facilitator must ask to safely uncover deeply hidden systemic bottlenecks and toxic interpersonal friction without triggering immediate extreme defensiveness.',
  },
  {
    id: 58,
    title: 'Executive Summary Brief Extractor',
    category: 'business',
    content: 'Act as a highly analytical Management Consultant. I will provide a massive, incredibly dense dump of unstructured text straight from our 50-page annual strategic operational report. Brutally condense this overwhelming document into a single, high-impact 1-page Executive Summary specifically meant for the impatient Board of Directors. Highlight exclusively the top 3 financial takeaways, point out exactly 2 exceptionally major cascading operational risks, and state deeply the primary strategic recommendation for next year. Use powerful bullet points heavily to ensure extreme readability.\n\nData: \n[INSERT TEXT]',
  },
  {
    id: 59,
    title: 'SaaS Pricing Tier Architecture & Logic',
    category: 'business',
    content: 'Act as a prominent SaaS Pricing Strategy Architect. Masterfully design a highly optimized 3-tier SaaS subscription pricing model structure for a complex [PRODUCT DESCRIBE]. Name the highly specific tiers psychologically (e.g., Starter, Pro, Enterprise). For each exact tier, define absolutely precise feature limitations, clearly state the psychological pricing anchor logic (differentiating monthly vs annual lock-ins), and carefully detail the target customer operating avatar. Most importantly, deeply explain the single "Value Metric" being used to scale the price seamlessly as the customer grows their own revenue.',
  },
  {
    id: 60,
    title: 'High-Stakes Vendor Negotiation Script',
    category: 'business',
    content: 'Act as a lethal Procurement Negotiator. I urgently need to renegotiate an enterprise software contract directly with [VENDOR NAME], who is aggressively attempting to arbitrarily raise our renewal prices by massive 30%. I am the buyer with limited leverage. Prepare an exhaustive negotiation script and psychological battle strategy. Provide me fundamentally with 3 specific, asymmetrical leverage points I can tactically use against them, exactly what opening lines to say to aggressively anchor the counter-offer, and a strict tactical protocol to demand massive feature concessions if they absolutely refuse to lower the ultimate price tag.',
  },

  // AI Tools (61/72)
  {
    id: 61,
    title: 'Midjourney: V6 Realism Prompt Structuring',
    category: 'tools',
    content: 'Create a highly detailed, cinematic prompt for Midjourney v6. Structure it exactly like this: [Subject] in [Setting] during [Time of Day/Lighting]. Shot on [Camera/Lens info, e.g., 35mm f/1.4]. [Specific details, e.g., film grain, atmospheric haze]. --ar 16:9 --v 6.0 --style raw',
  },
  {
    id: 62,
    title: 'Cursor: Contextual Codebase Refactor',
    category: 'tools',
    content: '@workspace Act as a Principal Engineer. Review our entire routing architecture and the associated state management files. Identify any circular dependencies or massive performance bottlenecks in how we fetch data. Provide a step-by-step refactoring plan before writing any code.',
  },
  {
    id: 63,
    title: 'v0: Tailwind UI Component Generation',
    category: 'tools',
    content: 'Generate a highly polished, responsive Next.js functional component using Tailwind CSS and standard Radix UI patterns. I need a complex B2B SaaS dashboard layout with a collapsible left sidebar, a top navigation bar with a search and profile dropdown, and a main content area featuring a 3x3 bento grid of metric cards.',
  },
  {
    id: 64,
    title: 'ElevenLabs: Extreme Emotional Voice Cloning',
    category: 'tools',
    content: 'Generate a text script optimized for ElevenLabs text-to-speech. Use descriptive pacing tags and punctuation to force organic pauses and deep breaths. Write it from the perspective of an exhausted, terrified astronaut recording their final log. The script must build from a quiet whisper to desperate, panicked yelling.',
  },
  {
    id: 65,
    title: 'Perplexity: Deep Academic Research Synthesis',
    category: 'tools',
    content: 'Conduct an exhaustive search on the latest peer-reviewed clinical trials regarding [TOPIC]. Synthesize the findings into a highly structured markdown report. You must rigorously cite every claim inline using brackets [1], [2] referencing the source list at the bottom. Exclude any non-academic or purely commercial sources.',
  },
  {
    id: 66,
    title: 'Claude 3.5 Sonnet: Artifact Code Generation',
    category: 'tools',
    content: 'You are an elite Frontend Architect. Create an interactive React component using Tailwind CSS that visualizes [DATA/CONCEPT]. Output it as a fully functional Claude Artifact. It must be a self-contained, highly interactive tool with complex state management and a beautiful, modern UI design.',
  },
  {
    id: 67,
    title: 'ChatGPT: Advanced Data Analysis & Scripting',
    category: 'tools',
    content: 'Act as a Senior Data Scientist. I have a messy tabular dataset containing [DATA EXPLANATION]. Write a robust Python script using pandas and seaborn that ingests the data, rigorously cleans missing values, normalizes the distributions, and generates 3 highly insightful, publication-ready correlation heatmaps. Comment the code extensively.',
  },
  {
    id: 68,
    title: 'Bolt.new: Full-Stack Instant Architecture',
    category: 'tools',
    content: 'Build a production-ready, full-stack [APP TYPE, e.g., task management Kanban] application using React, Vite, and Tailwind CSS. Implement global state management, drag-and-drop interactions, and mock a complex backend using local storage. Ensure the UI is exceptionally polished, responsive, and includes subtle micro-animations on interaction.',
  },
  {
    id: 69,
    title: 'Suno AI: Complex Prompting for Music Gen',
    category: 'tools',
    content: 'Generate an incredibly upbeat, highly energetic [GENRE, e.g., cyberpunk synthwave] track about [TOPIC]. Follow a strict [Verse] -> [Build] -> [Massive Drop/Chorus] -> [Bridge] structure. The vocals should be [VOCAL STYLE, e.g., an aggressive, heavily processed female alto]. The instrumentation must highlight a driving 120BPM bassline and complex arpeggiators.',
  },
  {
    id: 70,
    title: 'Luma Dream Machine: Cinematic Motion Generation',
    category: 'tools',
    content: 'Hyper-cinematic, extremely slow-motion tracking shot of a futuristic [SUBJECT/VEHICLE] cutting through a highly detailed, neon-lit [ENVIRONMENT] while it rains heavily. Massive depth of field, anamorphic lens flares, incredibly vivid volumetric lighting, 8k resolution, photorealistic Unreal Engine 5 render style.',
  },
  {
    id: 71,
    title: 'NotebookLM: Podcast Audio Generation Setup',
    category: 'tools',
    content: 'Act as an Audio Producer. Review the attached highly technical 40-page PDF document on [TOPIC]. Extract completely the 5 most fascinating, paradigm-shifting insights and structure them as a lively, debate-style conversational framework between two expert hosts, perfectly setting the stage for NotebookLM to synthesize the final hyper-realistic audio.',
  },
  {
    id: 72,
    title: 'Google Gemini: Real-Time Web Ecosystem Search',
    category: 'tools',
    content: 'Search the live web for the absolute most recent, definitive architectural updates regarding [FRAMEWORK OR TECHNOLOGY, e.g., Next.js 15 Server Actions]. Synthesize the findings cleanly into a massive comparison table highlighting exactly what changed from the previous major version. Provide direct links exclusively to the official documentation.',
  }
];

export const tutorials = [
  {
    title: 'The Perfect Prompt Framework',
    content: `A professional prompt consists of 4 distinct elements that guarantee high-fidelity outputs:

**1. Explicit Role:** Assign a hyper-specific persona to initialize the model's latent weights toward a specific domain.
*Example:* *"Act as an MIT-trained Senior Cloud Architect."*

**2. Singular Task:** State exactly what is required. Limit to one primary functional goal to avoid scattered outputs.
*Example:* *"Write a Terraform script for setting up an S3 bucket with strict CORS rules."*

**3. Deep Context:** Provide the background. Who exactly is this for? What are the edge cases? What data is off-limits? The more constraints, the less the model will randomly wander.

**4. Output Format:** Dictate exactly how the output should look. Markdown table? JSON schema only? Bullet points with bold headers?

**Full Professional Example:**
> "Act as an expert B2B copywriter. Write a 300-word cold email explaining our SaaS product. Context: We sell exclusively to VP of Sales. Focus heavily on ROI and time-saved. Format: 3 short paragraphs, bold the most important metric, and end with a low-friction call to action."`
  },
  {
    title: 'Mitigating Advanced Hallucinations',
    content: `Foundational models fundamentally work via probabilistic prediction. They naturally try to invent plausible-sounding facts to please you. To strictly minimize this behavior:

- **Enforce algorithmic logic mapping:** Command it to *"Think step-by-step."* This forces linear, auditable reasoning before it generates the final answer, significantly reducing logical leaps.
- **Implement strict negative boundaries:** Add explicit constraints like, *"If you do not have definitive, verifiable data in the provided text, explicitly state 'I do not know'. Do not guess under any circumstances."*
- **Demand rigorous citations:** Use prompts like, *"Rely entirely on verified primary sources and cite them properly at the end of your response using [Author, Year] format."*
- **Temperature Control:** If you are using an API, setting \`temperature=0\` reduces randomness. In chat interfaces, prompt: *"Be perfectly analytical, unemotional, and strictly factual."*`
  },
  {
    title: 'Structuring Massive Data Contexts',
    content: `When handling gigantic inputs like complex codebases, dense legal documents, or full books, raw text completely confuses an LLM's attention mechanism. Utilize standard XML or Markdown tags to explicitly isolate domains for the model.

**Example Structure:**
*Please critically analyze the raw text below:*
\`\`\`xml
<instructions>
Extract all non-disclosure penalty clauses and summarize their financial impact.
</instructions>

<contract_data>
[Massive 5,000 word legal text input...]
</contract_data>
\`\`\`

**Best Practices:**
* Use \`<instructions>\` tags to separate your command from the \`<data>\`.
* Ask the model to output its response inside specific tags like \`<analysis>\` or \`<json_output>\`. This makes it immensely easier to parse programmatically.
* If you absolutely need structured data, demand it ruthlessly: *"Return ONLY a valid JSON object matching this schema, without any conversational pleasantries or markdown formatting."*`
  },
  {
    title: 'Few-Shot Prompting Technique',
    content: `LLMs are exceptional pattern matchers. By providing "shots" (examples) directly in your prompt, you drastically enhance output quality, tone matching, and format adherence.

**Zero-Shot (Poor):** *"Translate this to French: Hello."*

**Few-Shot (Professional):**
> "Translate English to French. Keep the tone highly formal and business-appropriate."
> English: Goodbye -> French: Au revoir.
> English: Please help me -> French: Veuillez m'aider.
> English: Where is the station -> French:

Always provide 3-5 concrete examples if you need a very specific tone, structural layout, or classification style. This essentially "fine-tunes" the model temporarily within the context window.`
  },
  {
    title: 'Chain of Thought (CoT) Engineering',
    content: `When asking an AI to solve complex math, structural code architecture, or logic puzzles, it frequently fails if it tries to output the final answer immediately. Chain of Thought forces the model to generate intermediate reasoning steps.

**Standard Prompt (Prone to errors):** 
> "Calculate the final price of a $50 shirt with a 20% discount and a 5% tax."

**CoT Prompt (Highly Reliable):** 
> "Calculate the final price of a $50 shirt with a 20% discount and a 5% tax. *Show your work step-by-step. Break down the discount calculation first, then apply the tax to the newly discounted amount, and finally sum it up.*"

By generating the text of the math steps, the LLM feeds its own prior correct output back into itself as context, practically guaranteeing a correct final answer.`
  },
  {
    title: 'Midjourney Syntactical Architecture',
    content: `Control the Midjourney render pipeline with absolute precision using parameter flags at the end of your prompt string:

* \`--ar 16:9\` — Forces a widescreen cinematic aspect ratio instead of the default square.
* \`--v 6.0\` — Forces the engine to use the absolute latest, most photorealistic algorithm model.
* \`--no ugly text, watermarks, frame\` — Negative prompting syntax (tells the model exactly what to penalize and avoid generating).
* \`--stylize 250\` — Artistic intensity control (valid ranges from 0 to 1000). Higher means the AI takes more intense creative liberties.
* \`--chaos 50\` — Controls the variety of the 4-image grid (0 to 100). Higher equals highly unexpected, wildly varied compositions.
* \`--weird 500\` — Adds unconventional, surreal aesthetics to the render (0 to 3000).
* \`--tile\` — Generates seamless repeating patterns (incredibly useful for 3D textures or web backgrounds).

**Multi-Prompting & Weights:** 
Use \`::\` to separate semantic concepts and assign importance. Example: \`hot dog::1.5 food::-1\` heavily emphasizes the animal "dog" and deeply penalizes the "food" concept.`
  }
];

export const tools = [
  {
    name: 'ChatGPT',
    category: 'Text & Logic API',
    url: 'https://chat.openai.com/',
    desc: 'OpenAI core flagship model framework. Outstanding for code refactoring, complex logical reasoning pathways, and broad factual formatting.',
  },
  {
    name: 'Claude 3.5 Sonnet',
    category: 'Code & Nuanced Texts',
    url: 'https://claude.ai/',
    desc: 'Anthropic highly advanced model. Globally renowned for its natural stylistic writing, massive 200k token context windows, and exceptional UI code generation capabilities.',
  },
  {
    name: 'Google Gemini',
    category: 'Ecosystem & Deep Search',
    url: 'https://gemini.google.com/',
    desc: 'Integrated incredibly deeply with Google Workspace tools. Unmatched for absolute live internet search integrations and real-time verifiable data grounding.',
  },
  {
    name: 'Perplexity AI',
    category: 'Smart Auto-Search Engine',
    url: 'https://www.perplexity.ai/',
    desc: 'Deep generative search engine protocol. It completely bypasses lists of links, analyzes the web directly in parallel, and compiles structured answers with rigorous in-line citations.',
  },
  {
    name: 'Cursor',
    category: 'AI IDE Environment',
    url: 'https://cursor.sh/',
    desc: 'An AI-first advanced code editor completely built on VS Code architecture. Features incredibly deep codebase semantic understanding, powerful multi-file edits, and lightning-fast predictive auto-completes.',
  },
  {
    name: 'v0 by Vercel',
    category: 'Frontend UI Generation',
    url: 'https://v0.dev/',
    desc: 'Instantly generates utterly functional React hook components and deeply styled Tailwind CSS interfaces purely from raw unstructured conversational text descriptions.',
  },
  {
    name: 'Phind',
    category: 'Developer Search Agent',
    url: 'https://www.phind.com/',
    desc: 'A highly specialized generative research engine solely for senior software developers, designed to rapidly navigate dense technical API documentation, stack traces, and obscure bugs.',
  },
  {
    name: 'Bolt.new',
    category: 'Instant Web IDE',
    url: 'https://bolt.new/',
    desc: 'Rapidly spin up and run extremely complex full-stack web applications instantaneously and entirely within your browser utilizing a deeply integrated AI assistant to write business logic.',
  },
  {
    name: 'ElevenLabs',
    category: 'Speech Synthesis & Voice',
    url: 'https://elevenlabs.io/',
    desc: 'Consistently creates the absolute most eerily realistic AI speech synthesis globally. Features extreme emotional intonation parameters, micro-pacing controls, and rapid deep voice cloning.',
  },
  {
    name: 'Midjourney',
    category: 'Visual Synthesis Gen',
    url: 'https://midjourney.com/',
    desc: 'The undisputed worldwide leader in hyper-photorealistic and intensely artistic image synthesis. Highly complex prompting curve. Operations run entirely through a Discord bot portal.',
  },
  {
    name: 'Suno AI',
    category: 'Audio & Music Gen',
    url: 'https://suno.com/',
    desc: 'Instantaneously generates impressive full-length professional-sounding songs. Output comes completely bundled with highly logical verse-chorus structures, synthesized vocals, and incredibly complex multi-track instrumentation.',
  },
  {
    name: 'Luma Dream Machine',
    category: 'Cinematic Video Gen',
    url: 'https://lumalabs.ai/dream-machine',
    desc: 'Incredibly fast and exceptionally high-quality deep-learning video generation matrix that builds coherent cinematic motion sequences directly from static reference images or raw text prompts.',
  },
  {
    name: 'NotebookLM',
    category: 'Data Research Assistant',
    url: 'https://notebooklm.google.com/',
    desc: 'Securely ingests up to 50 of your massive PDFs and documents, strictly answering conceptual questions based absolutely only on the text provided. Capable of generating hyper-realistic 2-person podcast audio from your dry notes.',
  },
  {
    name: 'Krea AI',
    category: 'Realtime Latent Visuals',
    url: 'https://www.krea.ai/',
    desc: 'Fundamentally generates and modifies high-fidelity images in absolute, immediate real-time as you drag crude geometric shapes or type letters, rendering it perfect for infinite creative iterating loops.',
  },
  {
    name: 'Opus Clip',
    category: 'Video Repurposing Pipeline',
    url: 'https://www.opus.pro/',
    desc: 'Automatically digests massive multi-hour YouTube videos and aggressively splices them into the 10 most viral vertical short clips, instantaneously adding fully animated typography captions, emojis, and highly engaging active face-tracking.',
  }
];
