/* ==========================================================================
   NAHIAN GRAPHIC — Portfolio Interactive Script
   Curated real design works + category filtering + lightbox + EN/BN toggle
   ========================================================================== */

const portfolioWorks = [
  // Brand & Logos
  {
    title: "Nahiyan Graphic — Brand Identity",
    category: "branding",
    categoryLabel: "Brand & Logos",
    client: "Personal Studio Identity",
    image: "Nahiyan_All_Graphic_Designs/02_Portfolio_and_Brand_Designs/brand-logo.jpg",
    desc: "3D metallic & glossy sky-cyan NG monogram identity built on sharp geometric structure and modern contrast.",
    tags: ["Monogram", "3D Mockup", "Brand Identity"]
  },
  {
    title: "Compass Legal — Stationery Suite",
    category: "branding",
    categoryLabel: "Brand & Logos",
    client: "Compass Legal (London)",
    image: "Nahiyan_All_Graphic_Designs/02_Portfolio_and_Brand_Designs/compass-legal-mockup-2-clean.jpg",
    desc: "Bespoke legal brand emblem integrating London skyline landmarks, compass geometry, and scales of justice on textured stationery.",
    tags: ["Logo Design", "Stationery", "Corporate"]
  },
  {
    title: "Nahian Store — Retail & Signage",
    category: "branding",
    categoryLabel: "Brand & Logos",
    client: "Nahian Store E-Commerce",
    image: "Nahiyan_All_Graphic_Designs/02_Portfolio_and_Brand_Designs/nahian-store-mockup-1.jpg",
    desc: "Full retail brand presentation featuring a custom 'N' shopping-bag monogram across storefront signage and carry bags.",
    tags: ["Retail Brand", "Signage", "Packaging"]
  },
  {
    title: "Nahian Store — Box & Print System",
    category: "branding",
    categoryLabel: "Brand & Logos",
    client: "Nahian Store E-Commerce",
    image: "Nahiyan_All_Graphic_Designs/02_Portfolio_and_Brand_Designs/nahian-store-mockup-2.jpg",
    desc: "Packaging box and brand collateral featuring trust-badge iconography and bold navy-gold brand typography.",
    tags: ["Packaging", "Print Design", "Iconography"]
  },
  {
    title: "Holistic Care — Brand Logo",
    category: "branding",
    categoryLabel: "Brand & Logos",
    client: "Holistic Healthcare",
    image: "Nahiyan_All_Graphic_Designs/05_Logos_Icons_and_Brand_Assets/Holistic_Logo_FIXED.png",
    desc: "Compassionate healthcare wordmark combining an embracing heart silhouette and vibrant sky-cyan & plum palette.",
    tags: ["Healthcare", "Wordmark", "Vector Logo"]
  },

  // YouTube Thumbnails (Lost Chapters Series)
  {
    title: "NO ONE CHECKED — Documentary",
    category: "thumbnails",
    categoryLabel: "YouTube Thumbnails",
    client: "Lost Chapters (EP 03)",
    image: "Nahiyan_All_Graphic_Designs/04_Lost_Chapters_Thumbnails/EP3-V2_thumbnail_NO_ONE_CHECKED_v2_FINAL.jpg",
    desc: "High-drama flood disaster thumbnail engineered with warm-vs-cool contrast and high-visibility bold yellow hook type.",
    tags: ["Documentary", "Compositing", "High CTR"]
  },
  {
    title: "LEFT TO DROWN — Maritime Story",
    category: "thumbnails",
    categoryLabel: "YouTube Thumbnails",
    client: "Lost Chapters (EP 10)",
    image: "Nahiyan_All_Graphic_Designs/04_Lost_Chapters_Thumbnails/EP10_thumbnail_LEFT_TO_DROWN.jpg",
    desc: "Monochrome storm atmosphere with crisp white outlined typography designed to stand out in crowded YouTube feeds.",
    tags: ["Monochrome", "Storytelling", "YouTube"]
  },
  {
    title: "SILENT FOR 49 YEARS — Mystery",
    category: "thumbnails",
    categoryLabel: "YouTube Thumbnails",
    client: "Lost Chapters (EP 04)",
    image: "Nahiyan_All_Graphic_Designs/04_Lost_Chapters_Thumbnails/EP4_thumbnail_SILENT_49_YEARS.jpg",
    desc: "Atmospheric candlelight memorial scene with warm floating embers and commanding condensed title typography.",
    tags: ["Color Grading", "Atmosphere", "Hook Design"]
  },
  {
    title: "POPULATION: 0 — Ghost Town",
    category: "thumbnails",
    categoryLabel: "YouTube Thumbnails",
    client: "Lost Chapters (EP 01)",
    image: "Nahiyan_All_Graphic_Designs/04_Lost_Chapters_Thumbnails/EP1-REBUILD_thumbnail_POPULATION_0.jpg",
    desc: "Desaturated abandoned mining town perspective framed beneath heavy stormy skies for instant curiosity.",
    tags: ["Documentary", "Perspective", "Thumbnail"]
  },
  {
    title: "THE RIVER BURNED — Industrial",
    category: "thumbnails",
    categoryLabel: "YouTube Thumbnails",
    client: "Lost Chapters (EP 05)",
    image: "Nahiyan_All_Graphic_Designs/04_Lost_Chapters_Thumbnails/EP5_thumbnail_v2_RIVER_BURNED.jpg",
    desc: "Cinematic sparks cascading off a railway bridge onto dark industrial waters with strong lower-third typography.",
    tags: ["VFX Lighting", "Cinematic", "YouTube"]
  },
  {
    title: "THEY WERE ALIVE — Historical",
    category: "thumbnails",
    categoryLabel: "YouTube Thumbnails",
    client: "Lost Chapters (EP 08)",
    image: "Nahiyan_All_Graphic_Designs/04_Lost_Chapters_Thumbnails/EP8_thumbnail_THEY_WERE_ALIVE.jpg",
    desc: "Archival-style monochrome coal mine composition paired with razor-sharp high-contrast hook text.",
    tags: ["Archival Style", "High Contrast", "Series"]
  },

  // Social Media & Campaign Posters
  {
    title: "FT Care — Our Work Arch Poster",
    category: "social",
    categoryLabel: "Posters & Social",
    client: "FT Care Agency Ltd (UK)",
    image: "Nahiyan_All_Graphic_Designs/01_FT_Care_Designs/Posts_Posters_and_Flyers/FT_Care_OurWork_Arch_RealLogos.png",
    desc: "Clean editorial arch layout balancing corporate healthcare photography, CQC regulatory badge, and clear contact hierarchy.",
    tags: ["Healthcare", "Social Post", "Editorial"]
  },
  {
    title: "FT Care — Home Care Flyer",
    category: "social",
    categoryLabel: "Posters & Social",
    client: "FT Care Agency Ltd (UK)",
    image: "Nahiyan_All_Graphic_Designs/01_FT_Care_Designs/Posts_Posters_and_Flyers/FT_Care_HomeCare_Flyer.png",
    desc: "Full print & digital service flyer with custom curved dividers, service bullet cards, and 24/7 support icon bar.",
    tags: ["Flyer Design", "Print Ready", "Layout"]
  },
  {
    title: "FT Care — Dark Navy Campaign",
    category: "social",
    categoryLabel: "Posters & Social",
    client: "FT Care Agency Ltd (UK)",
    image: "Nahiyan_All_Graphic_Designs/01_FT_Care_Designs/Posts_Posters_and_Flyers/FT_Care_DarkNavy_Post.png",
    desc: "Midnight navy campaign square highlighting core home-care services with custom cyan line icons and pill CTA.",
    tags: ["Dark UI Style", "Healthcare", "1080x1080"]
  },
  {
    title: "FT Care — Recruitment Campaign",
    category: "social",
    categoryLabel: "Posters & Social",
    client: "FT Care Agency Ltd (UK)",
    image: "Nahiyan_All_Graphic_Designs/01_FT_Care_Designs/Posts_Posters_and_Flyers/FT_Care_Recruitment_FINAL.png",
    desc: "Support Worker recruitment creative featuring 5 structured benefit cards and dual UK office contact footer.",
    tags: ["Recruitment", "Social Ad", "Hierarchy"]
  },
  {
    title: "Study HND London — Instagram",
    category: "social",
    categoryLabel: "Posters & Social",
    client: "UK Education Campaign",
    image: "Nahiyan_All_Graphic_Designs/02_Portfolio_and_Brand_Designs/social-presentation-1.jpg",
    desc: "Dynamic 3D social presentation showcase featuring dual Instagram frame mockups and vibrant sky-blue gradients.",
    tags: ["Instagram", "3D Showcase", "Education"]
  },
  {
    title: "Dream House — Real Estate Ad",
    category: "social",
    categoryLabel: "Posters & Social",
    client: "Real Estate Marketing",
    image: "Nahiyan_All_Graphic_Designs/02_Portfolio_and_Brand_Designs/dream-house-presentation.jpg",
    desc: "High-visibility yellow & charcoal real estate social media post displayed in a crisp Facebook feed presentation.",
    tags: ["Real Estate", "Facebook Ad", "Presentation"]
  },

  // Merch & Print-on-Demand
  {
    title: "Adventure Awaits — Hoodie",
    category: "merch",
    categoryLabel: "Merch & POD",
    client: "Apparel Collection",
    image: "Nahiyan_All_Graphic_Designs/03_Print_on_Demand_Mockups/media-generation-adventure-awaits-mockup-hoodie-0-3289d32b-c725-41a5-b4e8-11528803c29a.webp",
    desc: "Retro sunset mountain emblem printed on heavyweight charcoal fleece hoodie mockup with warm sunset gradients.",
    tags: ["Hoodie Graphic", "Retro Badge", "POD"]
  },
  {
    title: "But First, Coffee — Vintage Tee",
    category: "merch",
    categoryLabel: "Merch & POD",
    client: "Lifestyle Apparel",
    image: "Nahiyan_All_Graphic_Designs/03_Print_on_Demand_Mockups/media-generation-but-first-coffee-tshirt-mockup-0-3bcd619b-2949-412a-ab1e-c922afff89e2.webp",
    desc: "Hand-crafted distressed coffee emblem with warm espresso tones and retro arched typography on crisp white tee.",
    tags: ["T-Shirt", "Illustration", "Typography"]
  },
  {
    title: "Ride The Wave — Surf Tee",
    category: "merch",
    categoryLabel: "Merch & POD",
    client: "Summer Merch Line",
    image: "Nahiyan_All_Graphic_Designs/03_Print_on_Demand_Mockups/media-generation-ride-the-wave-tshirt-mockup-0-9258c9cc-d1b2-4a10-a2c5-0a1be71d7775.webp",
    desc: "Oceanic teal & navy surf wave woodcut-inspired illustration framed in a distressed circular badge.",
    tags: ["Apparel", "Surf Illustration", "Merch"]
  },
  {
    title: "Wander Often — Roadtrip Tee",
    category: "merch",
    categoryLabel: "Merch & POD",
    client: "Travel Merch Line",
    image: "Nahiyan_All_Graphic_Designs/03_Print_on_Demand_Mockups/media-generation-wander-often-tshirt-mockup-0-96aea59d-0181-4649-9e58-3289fbe45411.webp",
    desc: "Vintage camper-van coastal illustration pairing warm sunset oranges and deep ocean teal for print-on-demand.",
    tags: ["Travel Merch", "Vintage Style", "T-Shirt"]
  }
];

const translations = {
  en: {
    nav_work: "Portfolio",
    nav_services: "Services",
    nav_pricing: "Pricing",
    nav_about: "Brand Story",
    nav_resume: "Experience",
    nav_faq: "FAQ",
    nav_process: "Process",
    nav_contact: "Contact",
    nav_hire: "Start a Project",
    yt_preview_btn: "YouTube Feed Preview",
    yt_preview_btn_active: "Grid View",
    hero_badge: "Sylhet, Bangladesh &bull; Open to Remote Work Worldwide",
    hero_title: 'Graphic Designer &amp; <span class="text-gradient">Digital Marketer.</span>',
    hero_desc: "Creative and results-driven designer crafting bold brand systems, high-CTR YouTube documentary thumbnails, healthcare & corporate campaign posters, Facebook Ad creatives, and print-on-demand apparel graphics.",
    hero_cta_work: '<span>Explore Selected Work</span><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>',
    hero_cta_cv: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg><span>Download CV</span>',
    hero_cta_contact: "Get in Touch",
    hero_role_sub: "Graphic Designer &bull; Digital Marketer",
    stat_designs: "Graphic Assets Crafted",
    stat_disciplines: "Creative Disciplines",
    stat_focus: "Brand Precision",
    palette_label: "Brand Palette",
    work_tag: "Selected Portfolio",
    work_title: "Crafted Across Every Visual Medium",
    work_sub: "Click any project to inspect it in full resolution. Filter by discipline to explore real client work and creative series.",
    services_tag: "What I Do",
    services_title: "Design Services Tailored for Impact",
    services_sub: "From startup monograms to full campaign suites and scroll-stopping thumbnails.",
    srv_1_title: "Brand Identity & Logos",
    srv_1_desc: "Custom geometric monograms, corporate wordmarks, stationery mockups, and cohesive color & typography systems.",
    srv_2_title: "YouTube Thumbnails",
    srv_2_desc: "High-contrast, cinematic documentary and storytelling thumbnails engineered for maximum click-through rate.",
    srv_3_title: "Social & Campaign Posters",
    srv_3_desc: "Scroll-stopping Instagram, Facebook, and LinkedIn creatives, recruitment flyers, and corporate service campaigns.",
    srv_4_title: "Print-on-Demand & Merch",
    srv_4_desc: "Vintage badge illustrations, apparel typography, and realistic hoodie, tee, mug, and tote mockups ready for stores.",
    about_tag: "Brand Philosophy",
    about_title: 'The Meaning Behind the <span class="text-gradient">NG Monogram</span>',
    about_p1: "The NG monogram combines the letters <strong>N</strong> and <strong>G</strong> into a single geometric form. The sharp edges represent precision and structure, while the smooth curves add balance and creativity.",
    about_p2: "Every project at Nahiyan Graphic blends clean dark-slate structure with electric sky-cyan energy—resulting in modern visual identities that help businesses, creators, and e-commerce brands stand out memorably.",
    val_1_title: "Creative",
    val_1_desc: "Delivering unique and innovative design solutions.",
    val_2_title: "Focused",
    val_2_desc: "Maintaining clarity and precision in every project.",
    val_3_title: "Growth",
    val_3_desc: "Helping brands grow through strong visual identity.",
    proc_tag: "How We Work",
    resume_tag: "Background & Expertise",
    resume_title: "Experience, Skills & Credentials",
    res_exp_head: "Experience & Training",
    res_exp_1_t: "Graphic Designer — Holistic Care Innovation",
    res_exp_1_d: "Designing brand identity systems, social media campaigns, service flyers, and marketing materials for UK care agency operations.",
    res_cert_t: "Professional Graphic Design — Times IT, Sylhet",
    res_cert_d: "Certified completion (25 October 2024 • Batch GB 2268) covering Adobe Photoshop, Illustrator, branding, and print production.",
    res_edu_badge: "Education",
    res_edu_t: "HSC & SSC (Science) — Sylhet Board",
    res_edu_d: "HSC (Science) GPA 3.20 • SSC (Science) GPA 3.88. Languages: Bangla (Fluent), English (Good).",
    res_skill_head: "Tools & Core Skills",
    sk_1_t: "Graphic Design",
    sk_2_t: "Digital Marketing",
    sk_3_t: "Software & Productivity",
    method_phone: "Phone / WhatsApp",
    wa_btn: '<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.49 0 .16 5.32.16 11.89c0 2.1.55 4.15 1.59 5.96L0 24l6.31-1.65a11.87 11.87 0 0 0 5.74 1.47h.01c6.57 0 11.9-5.33 11.9-11.9 0-3.18-1.24-6.17-3.44-8.44zM12.06 21.8h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.27c0-5.46 4.44-9.9 9.9-9.9 2.64 0 5.13 1.03 7 2.9a9.83 9.83 0 0 1 2.89 7c0 5.46-4.44 9.9-9.9 9.9zm5.43-7.41c-.3-.15-1.76-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.06 2.87 1.21 3.07.15.2 2.09 3.19 5.06 4.47.71.3 1.26.49 1.69.62.71.23 1.35.2 1.86.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35z"/></svg><span>WhatsApp Chat</span>',
    wa_tooltip: "Chat on WhatsApp",
    proc_title: "From Brief to Final Export",
    proc_1_t: "Discovery & Brief",
    proc_1_d: "Understanding your audience, brand colors, goals, and visual direction.",
    proc_2_t: "Concept Exploration",
    proc_2_d: "Drafting sharp layout variants, composition hooks, and typographic hierarchy.",
    proc_3_t: "Refinement & Polish",
    proc_3_d: "Fine-tuning lighting, contrast, spacing, and mockup presentation.",
    proc_4_t: "Print & Web Delivery",
    proc_4_d: "Delivering crisp PNG, JPG, PDF, and editable source files ready to launch.",
    contact_tag: "Let's Collaborate",
    contact_title: "Ready to Elevate Your Visual Brand?",
    contact_desc: "Need a brand identity, high-CTR YouTube thumbnail series, social campaign pack, or merch collection? Send your project brief below.",
    method_brand: "Studio",
    method_email: "Direct Email",
    method_turnaround: "Turnaround",
    method_turnaround_val: "24–48 Hours for Thumbnails & Posts",
    mkt_tag: "Digital Marketing & Growth",
    mkt_title: "Design Meets Performance Marketing",
    mkt_sub: "Combining visual storytelling with Meta Business Suite strategy to turn impressions into clicks and leads.",
    mkt_1_t: "Facebook & Instagram Ad Creatives",
    mkt_1_d: "Scroll-stopping square and story ad variants designed with clear hierarchy, strong hooks, and conversion-focused CTAs.",
    mkt_2_t: "Target Audience & CTR Research",
    mkt_2_d: "Tailoring messaging, colors, and thumbnail hooks to match specific buyer personas and viewer psychology.",
    mkt_3_t: "Content Planning & Brand Consistency",
    mkt_3_d: "Structured monthly post calendars, cohesive brand templates, and multi-platform campaign rollouts.",
    price_tag: "Transparent Packages",
    price_title: "Flexible Design Packages",
    price_sub: "Start with a focused pack or request a custom quote. Accepts bKash, Nagad, Bank Transfer, Payoneer & Wise.",
    popular_badge: "Most Popular",
    order_wa: "Order via WhatsApp",
    p1_tier: "Creator Pack",
    p1_title: "YouTube Thumbnail Suite",
    p1_unit: "/ thumbnail",
    p1_desc: "Engineered for high CTR, documentary drama, and crisp mobile readability.",
    p1_f1: "Custom Photo Compositing & Color Grade",
    p1_f2: "24-Hour Express Turnaround",
    p1_f3: "1280×720 & Full HD Exports",
    p1_f4: "Discounted 5-Pack & Monthly Retainers",
    p2_tier: "Brand Foundation",
    p2_title: "Complete Brand Identity Kit",
    p2_unit: "/ brand",
    p2_desc: "Everything a new business or personal brand needs to launch with confidence.",
    p2_f1: "Primary Logo + Geometric Monogram",
    p2_f2: "Color Palette & Typography Guide",
    p2_f3: "Stationery & Social Profile Mockups",
    p2_f4: "All Source Files (AI, SVG, PNG, PDF)",
    p3_tier: "Growth Pack",
    p3_title: "Social & Meta Ads Pack",
    p3_unit: "/ 8 creatives",
    p3_desc: "Cohesive social campaign posts, flyers, and Facebook Ad visuals built to convert.",
    p3_f1: "1080×1080 Feed + Story Formats",
    p3_f2: "Meta Ads Copy & Audience Alignment",
    p3_f3: "Unlimited Minor Revisions",
    p3_f4: "Editable Canva / PSD Options",
    test_tag: "Client Feedback",
    test_title: "Trusted Across Industries",
    test_sub: "Feedback from healthcare agencies, YouTube storytellers, and e-commerce brands.",
    t1_q: '"Nahiyan consistently delivered clean, compliant healthcare flyers and recruitment campaigns on tight UK agency deadlines."',
    t1_r: "Campaign & Flyer Design",
    t2_q: '"Our documentary thumbnails immediately felt cinematic and clickable. Every episode maintains strong visual tension."',
    t2_r: "YouTube Thumbnail Series",
    t3_q: '"From logo concept to packaging mockups, the attention to detail and color harmony elevated our entire store identity."',
    t3_r: "Brand Identity & Packaging",
    faq_tag: "Common Questions",
    faq_title: "Frequently Asked Questions",
    faq_1_q: "How fast will I receive my designs?",
    faq_1_a: "YouTube thumbnails and social media posts are typically delivered within 24–48 hours. Complete brand identity kits take 3–5 business days depending on revisions.",
    faq_2_q: "Do you provide editable source files and print-ready exports?",
    faq_2_a: "Yes! Depending on the package, you receive high-resolution PNG/JPG, print-ready PDF, and editable source files in Adobe Illustrator (.AI), Photoshop (.PSD), SVG, or Canva.",
    faq_3_q: "How many revisions are included?",
    faq_3_a: "All packages include unlimited minor revisions (colors, text tweaks, spacing) until you are 100% happy with the final result.",
    faq_4_q: "What payment methods do you accept?",
    faq_4_a: "For Bangladesh clients: bKash, Nagad, and Local Bank Transfer. For international clients: Payoneer, Wise, and Fiverr/Upwork custom offers.",
    social_profiles: "Social & Freelance Profiles",
    form_note: "Sends directly to nahiangraphic@gmail.com (with instant mailto backup).",
    form_name: "Your Name",
    form_email: "Email Address",
    form_type: "Project Type",
    form_msg: "Project Details",
    form_submit: '<span>Send Project Brief</span><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>'
  },
  bn: {
    nav_work: "পোর্টফোলিও",
    nav_services: "সার্ভিস",
    nav_pricing: "প্যাকেজ",
    nav_about: "ব্র্যান্ড স্টোরি",
    nav_resume: "অভিজ্ঞতা",
    nav_faq: "প্রশ্নোত্তর",
    nav_process: "কাজের ধাপ",
    nav_contact: "যোগাযোগ",
    nav_hire: "প্রজেক্ট শুরু করুন",
    yt_preview_btn: "YouTube ফিড প্রিভিউ",
    yt_preview_btn_active: "গ্রিড ভিউ",
    hero_badge: "সিলেট, বাংলাদেশ &bull; বিশ্বব্যাপী রিমোট কাজের জন্য উপলব্ধ",
    hero_title: 'গ্রাফিক ডিজাইনার ও <span class="text-gradient">ডিজিটাল মার্কেটার।</span>',
    hero_desc: "আমি তৈরি করি মডার্ন ব্র্যান্ড আইডেন্টিটি, হাই-সিটিআর ইউটিউব ডকুমেন্টারি থাম্বনেইল, কর্পোরেট ও হেলথকেয়ার ক্যাম্পেইন পোস্টার, ফেসবুক অ্যাড ক্রিয়েটিভ এবং প্রিন্ট-অন-ডিমান্ড মার্চেন্ডাইজ গ্রাফিক্স।",
    hero_cta_work: '<span>কাজগুলো দেখুন</span><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>',
    hero_cta_cv: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg><span>সিভি ডাউনলোড</span>',
    hero_cta_contact: "যোগাযোগ করুন",
    hero_role_sub: "গ্রাফিক ডিজাইনার &bull; ডিজিটাল মার্কেটার",
    stat_designs: "গ্রাফিক ডিজাইন সম্পন্ন",
    stat_disciplines: "ডিজাইন ক্যাটাগরি",
    stat_focus: "ব্র্যান্ড প্রিসিশন",
    palette_label: "ব্র্যান্ড কালার",
    work_tag: "বাছাইকৃত কাজ",
    work_title: "প্রতিটি মাধ্যমে নিখুঁত ক্রিয়েটিভ কাজ",
    work_sub: "বড় করে দেখতে যেকোনো ডিজাইনে ক্লিক করুন, অথবা ক্যাটাগরি দিয়ে ফিল্টার করুন।",
    services_tag: "আমার সার্ভিসসমূহ",
    services_title: "প্রভাবশালী ডিজাইন সমাধান",
    services_sub: "স্টার্টআপ মনোগ্রাম থেকে শুরু করে সোশ্যাল ক্যাম্পেইন ও আকর্ষণীয় থাম্বনেইল।",
    srv_1_title: "ব্র্যান্ড আইডেন্টিটি ও লোগো",
    srv_1_desc: "কাস্টম জ্যামিতিক মনোগ্রাম, কর্পোরেট ওয়ার্ডমার্ক, স্টেশনারি মকআপ এবং ব্র্যান্ড গাইডলাইন।",
    srv_2_title: "ইউটিউব থাম্বনেইল",
    srv_2_desc: "সিনেম্যাটিক ডকুমেন্টারি ও স্টোরিটেলিং থাম্বনেইল যা দর্শকদের ক্লিক বাড়াতে সাহায্য করে।",
    srv_3_title: "সোশ্যাল ও ক্যাম্পেইন পোস্টার",
    srv_3_desc: "ইনস্টাগ্রাম, ফেসবুক ও লিংকডইন ক্রিয়েটিভ, রিক্রুটমেন্ট ফ্লায়ার ও সার্ভিস পোস্টার।",
    srv_4_title: "প্রিন্ট-অন-ডিমান্ড ও মার্চ",
    srv_4_desc: "টি-শার্ট, হুডি, মগ এবং টোট ব্যাগের জন্য ভিন্টেজ ইলাস্ট্রেশন ও প্রিন্ট-রেডি মকআপ।",
    about_tag: "ব্র্যান্ড দর্শন",
    about_title: '<span class="text-gradient">NG মনোগ্রামের</span> পেছনের গল্প',
    about_p1: "NG মনোগ্রামটি <strong>N</strong> এবং <strong>G</strong> অক্ষর দুটিকে একটি জ্যামিতিক ফর্মে যুক্ত করেছে। ধারালো কোণগুলো সূক্ষ্মতা ও কাঠামো প্রকাশ করে, আর মসৃণ কার্ভগুলো যোগ করে ভারসাম্য ও সৃজনশীলতা।",
    about_p2: "নাহিয়ান গ্রাফিকের প্রতিটি কাজেই ডার্ক-স্লেট স্ট্রাকচারের সাথে স্কাই-সায়ান রঙের প্রাণবন্ত সমন্বয় থাকে—যা ব্র্যান্ড ও ক্রিয়েটরদের আলাদাভাবে ফুটিয়ে তোলে।",
    val_1_title: "ক্রিয়েটিভ (Creative)",
    val_1_desc: "প্রতিটি প্রজেক্টে ইউনিক ও উদ্ভাবনী ডিজাইন সমাধান।",
    val_2_title: "ফোকাসড (Focused)",
    val_2_desc: "প্রতিটি কাজে স্পষ্টতা ও নিখুঁত প্রিসিশন বজায় রাখা।",
    val_3_title: "গ্রোথ (Growth)",
    val_3_desc: "শক্তিশালী ভিজ্যুয়াল আইডেন্টিটির মাধ্যমে ব্র্যান্ডের প্রবৃদ্ধি।",
    proc_tag: "কাজের প্রক্রিয়া",
    resume_tag: "অভিজ্ঞতা ও দক্ষতা",
    resume_title: "কাজের অভিজ্ঞতা, স্কিলস ও যোগ্যতা",
    res_exp_head: "অভিজ্ঞতা ও প্রশিক্ষণ",
    res_exp_1_t: "গ্রাফিক ডিজাইনার — Holistic Care Innovation",
    res_exp_1_d: "২০২৪ থেকে বর্তমান — কেয়ার এজেন্সির ব্র্যান্ড আইডেন্টিটি, সোশ্যাল মিডিয়া ক্যাম্পেইন, ফ্লায়ার ও মার্কেটিং ডিজাইন।",
    res_cert_t: "প্রফেশনাল গ্রাফিক ডিজাইন — Times IT, সিলেট",
    res_cert_d: "২৫ অক্টোবর ২০২৪-এ সম্পন্ন (ব্যাচ GB 2268) — Adobe Photoshop, Illustrator, ব্র্যান্ডিং ও প্রিন্ট ডিজাইন।",
    res_edu_badge: "শিক্ষাগত যোগ্যতা",
    res_edu_t: "HSC ও SSC (বিজ্ঞান) — সিলেট বোর্ড",
    res_edu_d: "HSC (বিজ্ঞান) GPA 3.20 • SSC (বিজ্ঞান) GPA 3.88। ভাষা: বাংলা (সাবলীল), ইংরেজি (ভালো)।",
    res_skill_head: "সফটওয়্যার ও মূল দক্ষতা",
    sk_1_t: "গ্রাফিক ডিজাইন",
    sk_2_t: "ডিজিটাল মার্কেটিং",
    sk_3_t: "সফটওয়্যার ও প্রোডাক্টিভিটি",
    method_phone: "ফোন / WhatsApp",
    wa_btn: '<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.49 0 .16 5.32.16 11.89c0 2.1.55 4.15 1.59 5.96L0 24l6.31-1.65a11.87 11.87 0 0 0 5.74 1.47h.01c6.57 0 11.9-5.33 11.9-11.9 0-3.18-1.24-6.17-3.44-8.44zM12.06 21.8h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.27c0-5.46 4.44-9.9 9.9-9.9 2.64 0 5.13 1.03 7 2.9a9.83 9.83 0 0 1 2.89 7c0 5.46-4.44 9.9-9.9 9.9zm5.43-7.41c-.3-.15-1.76-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.06 2.87 1.21 3.07.15.2 2.09 3.19 5.06 4.47.71.3 1.26.49 1.69.62.71.23 1.35.2 1.86.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35z"/></svg><span>WhatsApp মেসেজ</span>',
    wa_tooltip: "WhatsApp-এ মেসেজ করুন",
    proc_title: "আইডিয়া থেকে ফাইনাল ডেলিভারি",
    proc_1_t: "ডিসকভারি ও ব্রিফ",
    proc_1_d: "আপনার ব্র্যান্ড কালার, অডিয়েন্স এবং ডিজাইনের লক্ষ্য বোঝা।",
    proc_2_t: "কনসেপ্ট ডিজাইন",
    proc_2_d: "আকর্ষণীয় লেআউট, কম্পোজিশন ও টাইপোগ্রাফি তৈরি করা।",
    proc_3_t: "রিফাইনমেন্ট ও পলিশ",
    proc_3_d: "লাইটিং, কনট্রাস্ট, স্পেসিং ও মকআপ প্রেজেন্টেশন নিখুঁত করা।",
    proc_4_t: "ফাইনাল ডেলিভারি",
    proc_4_d: "ওয়েব ও প্রিন্টের জন্য PNG, JPG, PDF এবং সোর্স ফাইল ডেলিভারি।",
    contact_tag: "একসাথে কাজ করি",
    contact_title: "আপনার ব্র্যান্ডের ভিজ্যুয়াল মান বাড়াতে প্রস্তুত?",
    contact_desc: "লোগো, ইউটিউব থাম্বনেইল সিরিজ, সোশ্যাল পোস্টার বা টি-শার্ট ডিজাইন প্রয়োজন? নিচে আপনার প্রজেক্টের তথ্য পাঠান।",
    method_brand: "স্টুডিও",
    method_email: "সরাসরি ইমেইল",
    method_turnaround: "ডেলিভারি সময়",
    method_turnaround_val: "থাম্বনেইল ও পোস্টের জন্য ২৪–৪৮ ঘণ্টা",
    mkt_tag: "ডিজিটাল মার্কেটিং ও গ্রোথ",
    mkt_title: "ডিজাইন ও পারফরম্যান্স মার্কেটিংয়ের সমন্বয়",
    mkt_sub: "Meta Business Suite স্ট্র্যাটেজি ও ভিজ্যুয়াল স্টোরিটেলিংয়ের মাধ্যমে ইম্প্রেশনকে ক্লিক ও লিডে রূপান্তর।",
    mkt_1_t: "ফেসবুক ও ইনস্টাগ্রাম অ্যাড ক্রিয়েটিভ",
    mkt_1_d: "স্পষ্ট হায়ারার্কি, শক্তিশালী হুক এবং কনভার্সন-ফোকাসড CTA সহ স্ক্রল-স্টপিং অ্যাড ডিজাইন।",
    mkt_2_t: "অডিয়েন্স ও CTR রিসার্চ",
    mkt_2_d: "টার্গেট কাস্টমার ও দর্শকদের মনস্তত্ত্ব অনুযায়ী মেসেজিং, কালার ও থাম্বনেইল হুক নির্বাচন।",
    mkt_3_t: "কনটেন্ট প্ল্যানিং ও ব্র্যান্ড সামঞ্জস্য",
    mkt_3_d: "মাসিক পোস্ট ক্যালেন্ডার, কোহেসিভ ব্র্যান্ড টেমপ্লেট ও মাল্টি-প্ল্যাটফর্ম ক্যাম্পেইন পরিকল্পনা।",
    price_tag: "সহজ প্যাকেজসমূহ",
    price_title: "ফ্লেক্সিবল ডিজাইন প্যাকেজ",
    price_sub: "পছন্দের প্যাকেজ বেছে নিন অথবা কাস্টম কোট নিন। bKash, Nagad, ব্যাংক, Payoneer ও Wise গ্রহণযোগ্য।",
    popular_badge: "সবচেয়ে জনপ্রিয়",
    order_wa: "WhatsApp-এ অর্ডার করুন",
    p1_tier: "ক্রিয়েটর প্যাক",
    p1_title: "ইউটিউব থাম্বনেইল স্যুইট",
    p1_unit: "/ থাম্বনেইল",
    p1_desc: "সর্বোচ্চ CTR, ডকুমেন্টারি ড্রামা ও মোবাইলে স্পষ্ট পাঠযোগ্যতার জন্য তৈরি।",
    p1_f1: "কাস্টম ফটো কম্পোজিটিং ও কালার গ্রেড",
    p1_f2: "২৪ ঘণ্টার মধ্যে এক্সপ্রেস ডেলিভারি",
    p1_f3: "1280×720 এবং Full HD এক্সপোর্ট",
    p1_f4: "৫-প্যাক ও মাসিক প্যাকেজে বিশেষ ছাড়",
    p2_tier: "ব্র্যান্ড ফাউন্ডেশন",
    p2_title: "কমপ্লিট ব্র্যান্ড আইডেন্টিটি কিট",
    p2_unit: "/ ব্র্যান্ড",
    p2_desc: "নতুন ব্যবসা বা পার্সোনাল ব্র্যান্ড আত্মবিশ্বাসের সাথে লঞ্চ করার পূর্ণাঙ্গ প্যাকেজ।",
    p2_f1: "প্রাইমারি লোগো + জ্যামিতিক মনোগ্রাম",
    p2_f2: "কালার প্যালেট ও টাইপোগ্রাফি গাইড",
    p2_f3: "স্টেশনারি ও সোশ্যাল প্রোফাইল মকআপ",
    p2_f4: "সব সোর্স ফাইল (AI, SVG, PNG, PDF)",
    p3_tier: "গ্রোথ প্যাক",
    p3_title: "সোশ্যাল ও Meta অ্যাডস প্যাক",
    p3_unit: "/ ৮টি ক্রিয়েটিভ",
    p3_desc: "সেলস ও এনগেজমেন্ট বাড়াতে সোশ্যাল ক্যাম্পেইন পোস্ট, ফ্লায়ার ও ফেসবুক অ্যাড ডিজাইন।",
    p3_f1: "1080×1080 ফিড + স্টোরি সাইজ",
    p3_f2: "Meta Ads কপি ও অডিয়েন্স সামঞ্জস্য",
    p3_f3: "আনলিমিটেড মাইনর রিভিশন",
    p3_f4: "এডিটেবল Canva / PSD অপশন",
    test_tag: "ক্লায়েন্ট রিভিউ",
    test_title: "বিভিন্ন ইন্ডাস্ট্রিতে বিশ্বস্ত",
    test_sub: "হেলথকেয়ার এজেন্সি, ইউটিউব চ্যানেল ও ই-কমার্স ব্র্যান্ডগুলোর অভিজ্ঞতা।",
    t1_q: '"নাহিয়ান ইউকে এজেন্সির টাইট ডেডলাইনের মধ্যেও সবসময় পরিচ্ছন্ন ও প্রফেশনাল হেলথকেয়ার ফ্লায়ার ও রিক্রুটমেন্ট ক্যাম্পেইন দিয়েছে।"',
    t1_r: "ক্যাম্পেইন ও ফ্লায়ার ডিজাইন",
    t2_q: '"আমাদের ডকুমেন্টারি থাম্বনেইলগুলো সাথে সাথেই সিনেমাটিক ও ক্লিকেবল লুক পেয়েছে। প্রতিটি এপিসোডেই দারুণ ধারাবাহিকতা রয়েছে।"',
    t2_r: "ইউটিউব থাম্বনেইল সিরিজ",
    t3_q: '"লোগো কনসেপ্ট থেকে প্যাকেজিং মকআপ পর্যন্ত প্রতিটি ডিটেইল ও কালার আমাদের পুরো স্টোরের ব্র্যান্ড ভ্যালু বাড়িয়ে দিয়েছে।"',
    t3_r: "ব্র্যান্ড আইডেন্টিটি ও প্যাকেজিং",
    faq_tag: "সাধারণ প্রশ্নোত্তর",
    faq_title: "প্রায়শই জিজ্ঞাসিত প্রশ্ন",
    faq_1_q: "কত দ্রুত ডিজাইন ডেলিভারি পাওয়া যায়?",
    faq_1_a: "ইউটিউব থাম্বনেইল ও সোশ্যাল মিডিয়া পোস্ট সাধারণত ২৪–৪৮ ঘণ্টার মধ্যে ডেলিভারি দেওয়া হয়। পূর্ণাঙ্গ ব্র্যান্ড আইডেন্টিটি কিটের জন্য ৩–৫ কর্মদিবস লাগে।",
    faq_2_q: "এডিটেবল সোর্স ফাইল ও প্রিন্ট-রেডি ফাইল কি দেওয়া হয়?",
    faq_2_a: "হ্যাঁ! প্যাকেজ অনুযায়ী হাই-রেজোলিউশন PNG/JPG, প্রিন্ট-রেডি PDF এবং Adobe Illustrator (.AI), Photoshop (.PSD), SVG বা Canva সোর্স ফাইল দেওয়া হয়।",
    faq_3_q: "কয়টি রিভিশন পাওয়া যাবে?",
    faq_3_a: "সব প্যাকেজেই আপনার ১০০% সন্তুষ্টি পর্যন্ত আনলিমিটেড মাইনর রিভিশন (কালার, টেক্সট, স্পেসিং পরিবর্তন) অন্তর্ভুক্ত থাকে।",
    faq_4_q: "পেমেন্ট কীভাবে করা যাবে?",
    faq_4_a: "বাংলাদেশের ক্লায়েন্টদের জন্য bKash, Nagad এবং ব্যাংক ট্রান্সফার। আন্তর্জাতিক ক্লায়েন্টদের জন্য Payoneer, Wise এবং Fiverr/Upwork।",
    social_profiles: "সোশ্যাল ও ফ্রিল্যান্সিং প্রোফাইল",
    form_note: "সরাসরি nahiangraphic@gmail.com-এ পাঠানো হবে (অফলাইনে mailto ব্যাকআপসহ)।",
    form_name: "আপনার নাম",
    form_email: "ইমেইল ঠিকানা",
    form_type: "প্রজেক্টের ধরন",
    form_msg: "প্রজেক্টের বিস্তারিত",
    form_submit: '<span>প্রজেক্ট ব্রিফ পাঠান</span><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>'
  }
};

// DOM References
const portfolioGrid = document.getElementById("portfolioGrid");
const filterButtons = document.querySelectorAll(".filter-btn");
const navbar = document.getElementById("navbar");
const navLinks = document.getElementById("navLinks");
const menuToggle = document.getElementById("menuToggle");
const langToggle = document.getElementById("langToggle");
const tiltCard = document.getElementById("tiltCard");
const toast = document.getElementById("toast");

// Lightbox Elements
const lightbox = document.getElementById("lightbox");
const lbBackdrop = document.getElementById("lbBackdrop");
const lbClose = document.getElementById("lbClose");
const lbPrev = document.getElementById("lbPrev");
const lbNext = document.getElementById("lbNext");
const lbImg = document.getElementById("lbImg");
const lbCat = document.getElementById("lbCat");
const lbTitle = document.getElementById("lbTitle");
const lbDesc = document.getElementById("lbDesc");
const lbTags = document.getElementById("lbTags");

const ytPreviewToggle = document.getElementById("ytPreviewToggle");

let activeFilter = "all";
let ytPreviewMode = false;
let visibleWorks = [...portfolioWorks];
let currentIndex = 0;
let currentLang = "en";
let toastTimer = null;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
}

// Populate Category Counts
function updateCounts() {
  const counts = {
    all: portfolioWorks.length,
    branding: portfolioWorks.filter((w) => w.category === "branding").length,
    thumbnails: portfolioWorks.filter((w) => w.category === "thumbnails").length,
    social: portfolioWorks.filter((w) => w.category === "social").length,
    merch: portfolioWorks.filter((w) => w.category === "merch").length
  };
  Object.entries(counts).forEach(([key, val]) => {
    const el = document.getElementById(`count-${key}`);
    if (el) el.textContent = val;
  });
}

// Render Portfolio Cards (Grid or YouTube Feed Preview Mode)
function renderPortfolio(filter = "all") {
  activeFilter = filter;
  visibleWorks =
    filter === "all"
      ? [...portfolioWorks]
      : portfolioWorks.filter((item) => item.category === filter);

  portfolioGrid.innerHTML = "";
  portfolioGrid.classList.toggle("yt-mode", ytPreviewMode);

  visibleWorks.forEach((item, idx) => {
    const card = document.createElement("article");
    card.className = "work-card";
    card.tabIndex = 0;
    card.setAttribute("role", "button");
    card.setAttribute("aria-label", `Preview ${item.title}`);

    if (ytPreviewMode) {
      const durations = ["14:28", "19:05", "22:41", "16:12", "24:09", "18:34"];
      const views = ["148K views", "94K views", "210K views", "175K views", "126K views", "89K views"];
      const dur = durations[idx % durations.length];
      const viewTxt = views[idx % views.length];

      card.innerHTML = `
        <div class="work-thumb">
          <img src="${item.image}" alt="${item.title}" loading="lazy" />
          <span class="yt-duration">${dur}</span>
          <div class="work-overlay">
            <span class="zoom-pill">${currentLang === "bn" ? "বড় করে দেখুন" : "Inspect"}</span>
          </div>
        </div>
        <div class="work-body">
          <div class="yt-meta-row">
            <div class="yt-ch-avatar">NG</div>
            <div class="yt-meta-text">
              <h3 class="work-title">${item.title}</h3>
              <span class="work-client">${item.client}</span>
              <span class="yt-stats">${viewTxt} &bull; ${currentLang === "bn" ? "২ সপ্তাহ আগে" : "2 weeks ago"}</span>
            </div>
          </div>
        </div>
      `;
    } else {
      card.innerHTML = `
        <div class="work-thumb">
          <img src="${item.image}" alt="${item.title}" loading="lazy" />
          <div class="work-overlay">
            <span class="zoom-pill">${currentLang === "bn" ? "বড় করে দেখুন" : "View Full"}</span>
          </div>
        </div>
        <div class="work-body">
          <span class="work-cat">${item.categoryLabel}</span>
          <h3 class="work-title">${item.title}</h3>
          <span class="work-client">${item.client}</span>
        </div>
      `;
    }

    card.addEventListener("click", () => openLightbox(idx));
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openLightbox(idx);
      }
    });

    portfolioGrid.appendChild(card);
  });
}

// YouTube Preview Toggle
if (ytPreviewToggle) {
  ytPreviewToggle.addEventListener("click", () => {
    ytPreviewMode = !ytPreviewMode;
    ytPreviewToggle.classList.toggle("active", ytPreviewMode);
    ytPreviewToggle.setAttribute("aria-pressed", String(ytPreviewMode));

    if (ytPreviewMode && activeFilter === "all") {
      filterButtons.forEach((b) => b.classList.toggle("active", b.dataset.filter === "thumbnails"));
      activeFilter = "thumbnails";
    }

    const labelSpan = ytPreviewToggle.querySelector("span");
    if (labelSpan) {
      const key = ytPreviewMode ? "yt_preview_btn_active" : "yt_preview_btn";
      labelSpan.textContent = translations[currentLang][key];
    }

    renderPortfolio(activeFilter);
  });
}

// Filter Events
filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderPortfolio(btn.dataset.filter);
  });
});

// Lightbox Logic
function openLightbox(index) {
  currentIndex = index;
  updateLightboxContent();
  lightbox.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeLightbox() {
  lightbox.hidden = true;
  document.body.style.overflow = "";
}

function updateLightboxContent() {
  const item = visibleWorks[currentIndex];
  if (!item) return;
  lbImg.src = item.image;
  lbImg.alt = item.title;
  lbCat.textContent = `${item.categoryLabel} • ${item.client}`;
  lbTitle.textContent = item.title;
  lbDesc.textContent = item.desc;
  lbTags.innerHTML = item.tags.map((t) => `<span>${t}</span>`).join("");
}

function stepLightbox(dir) {
  if (!visibleWorks.length) return;
  currentIndex = (currentIndex + dir + visibleWorks.length) % visibleWorks.length;
  updateLightboxContent();
}

lbClose.addEventListener("click", closeLightbox);
lbBackdrop.addEventListener("click", closeLightbox);
lbPrev.addEventListener("click", () => stepLightbox(-1));
lbNext.addEventListener("click", () => stepLightbox(1));

document.addEventListener("keydown", (e) => {
  if (lightbox.hidden) return;
  if (e.key === "Escape") closeLightbox();
  if (e.key === "ArrowLeft") stepLightbox(-1);
  if (e.key === "ArrowRight") stepLightbox(1);
});

// Language Toggle (EN / BN)
function applyLanguage(lang) {
  currentLang = lang;
  const dict = translations[lang];
  document.documentElement.lang = lang;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) {
      el.innerHTML = dict[key];
    }
  });

  document.querySelectorAll(".lang-pill").forEach((pill) => {
    pill.classList.toggle("active", pill.dataset.lang === lang);
  });

  if (ytPreviewToggle) {
    const labelSpan = ytPreviewToggle.querySelector("span");
    if (labelSpan) {
      const key = ytPreviewMode ? "yt_preview_btn_active" : "yt_preview_btn";
      labelSpan.textContent = dict[key];
    }
  }

  renderPortfolio(activeFilter);
}

langToggle.addEventListener("click", () => {
  applyLanguage(currentLang === "en" ? "bn" : "en");
});

// Mobile Menu
menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// Navbar Scroll State
window.addEventListener("scroll", () => {
  navbar.classList.toggle("scrolled", window.scrollY > 24);
});

// Subtle 3D Tilt on Hero Brand Card
if (tiltCard) {
  tiltCard.addEventListener("mousemove", (e) => {
    const rect = tiltCard.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    tiltCard.style.transform = `perspective(900px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg)`;
  });
  tiltCard.addEventListener("mouseleave", () => {
    tiltCard.style.transform = "perspective(900px) rotateY(0deg) rotateX(0deg)";
  });
}

// Copy Brand Palette Swatches
document.querySelectorAll(".swatch").forEach((btn) => {
  btn.addEventListener("click", async () => {
    const hex = btn.dataset.hex;
    try {
      await navigator.clipboard.writeText(hex);
      showToast(currentLang === "bn" ? `কালার কোড কপি হয়েছে: ${hex}` : `Copied brand color: ${hex}`);
    } catch {
      showToast(`Brand color: ${hex}`);
    }
  });
});

// Copy Email Chip
const copyEmailBtn = document.getElementById("copyEmailBtn");
if (copyEmailBtn) {
  copyEmailBtn.addEventListener("click", async () => {
    const email = copyEmailBtn.dataset.copy;
    try {
      await navigator.clipboard.writeText(email);
      showToast(currentLang === "bn" ? `ইমেইল কপি হয়েছে: ${email}` : `Email copied: ${email}`);
    } catch {
      showToast(email);
    }
  });
}

// FAQ Accordion
document.querySelectorAll(".faq-q").forEach((btn) => {
  btn.addEventListener("click", () => {
    const item = btn.closest(".faq-item");
    const isOpen = item.classList.toggle("open");
    btn.setAttribute("aria-expanded", String(isOpen));
  });
});

// Contact Form Submission (FormSubmit AJAX + Mailto Fallback)
const contactForm = document.getElementById("contactForm");
if (contactForm) {
  contactForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const name = document.getElementById("clientName").value.trim();
    const email = document.getElementById("clientEmail").value.trim();
    const type = document.getElementById("projectType").value;
    const message = document.getElementById("projectMessage").value.trim();
    const submitBtn = document.getElementById("submitBtn");

    if (submitBtn) submitBtn.disabled = true;

    try {
      const res = await fetch("https://formsubmit.co/ajax/nahiangraphic@gmail.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify({
          name,
          email,
          project_type: type,
          message,
          _subject: `[Nahiyan Graphic] ${type} Inquiry from ${name}`
        })
      });

      if (!res.ok) throw new Error("FormSubmit unavailable");

      contactForm.reset();
      showToast(
        currentLang === "bn"
          ? `ধন্যবাদ ${name}! আপনার মেসেজ সফলভাবে পাঠানো হয়েছে।`
          : `Thank you, ${name}! Your brief has been sent successfully.`
      );
    } catch {
      const subject = encodeURIComponent(`[Nahiyan Graphic] ${type} Inquiry from ${name}`);
      const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\nProject Type: ${type}\n\nDetails:\n${message}`);
      window.location.href = `mailto:nahiangraphic@gmail.com?subject=${subject}&body=${body}`;
      contactForm.reset();
      showToast(
        currentLang === "bn"
          ? `ধন্যবাদ ${name}! আপনার ইমেইল অ্যাপ খোলা হচ্ছে।`
          : `Thank you, ${name}! Opening your email draft.`
      );
    } finally {
      if (submitBtn) submitBtn.disabled = false;
    }
  });
}

// Scroll Reveal Observer
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

// Initialize
updateCounts();
renderPortfolio("all");
