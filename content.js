/*
  ALL THE WORDS ON THE WEBSITE LIVE IN THIS FILE.

  How to edit it on github.com:
  1. Open this file and click the pencil icon.
  2. Change only the words between the "quote marks".
  3. Keep the quote marks, commas and brackets where they are.
  4. If you need a quote mark inside a sentence, use the curly ones: “like this”.
  5. Click "Commit changes". The site updates in a minute or two.

  To hide a photo or the CV buttons, leave the quotes empty, like this: ""

  One exception: the page title and description that Google and WhatsApp
  show are at the top of index.html, because those apps can't read this file.
*/

window.CONTENT = {

  // ---------- LINKS AND FILES ----------
  links: {
    email: "anushka246patil@gmail.com",
    linkedin: "https://www.linkedin.com/in/anushkapatil2406",
    cv: "assets/Anushka_Patil_CV.pdf" // to update the CV, upload a new PDF with this same name
  },

  // ---------- TOP MENU ----------
  // The part after # must match a section on the page, so only change the label.
  menu: [
    { label: "About", to: "#about" },
    { label: "Rainwater story", to: "#rainwater" },
    { label: "Research", to: "#research" },
    { label: "Projects", to: "#projects" },
    { label: "Experience", to: "#experience" },
    { label: "Contact", to: "#contact" }
  ],

  // ---------- 1. HERO ----------
  hero: {
    name: "Anushka Patil",
    sentence: "I’m a final-year biotechnology student in Navi Mumbai, working on the things we shouldn’t have to pay for: clean air and clean water.",
    cvButton: "Download CV",
    researchButton: "See my research"
  },

  // ---------- 2. NUMBERS STRIP ----------
  numbers: [
    { figure: "2", label: "published papers" },
    { figure: "305", label: "study participants" },
    { figure: "9.19/10", label: "CGPA" },
    { before: "volunteering alongside people from", figure: "10", label: "countries" }
  ],

  // ---------- 3. ABOUT ----------
  about: {
    title: "We break it, then we buy it back",
    photo: "assets/anushka-portrait.jpg",
    photoDescription: "Anushka Patil smiling outdoors, with trees behind her",
    paragraphs: [
      "Somewhere along the way, we started paying for the basics. We spoil the water, then buy purifiers and book tankers. We spoil the air, then buy inhalers, oxygen and air purifiers. Hardly anyone takes this cycle seriously. I do.",
      "It’s personal, too. I’ve watched people close to me struggle with breathing conditions linked to air quality. That changes how you read an AQI number.",
      "I study biotechnology with a minor in IT, and I’m happiest where science, data and policy overlap. Dirty air has never cared which department it belongs to.",
      "A lot of what shaped me came through a screen: experts teaching online, and more TED Talks than I should admit to. I’m grateful for every one of those chances."
    ]
  },

  // ---------- 4. THE RAINWATER STORY ----------
  rainwater: {
    title: "The rain was free.\nWe were ordering tankers.", // \n starts a new line
    intro: "How my housing society stopped letting the monsoon run down the drain.",
    steps: [
      {
        title: "A dry day",
        text: "On hard days, my housing society had to order water tankers. Water, by truck, to a city famous for its rain.",
        picture: "An apartment building on a dry day with a water tanker parked outside."
      },
      {
        title: "Then the monsoon",
        text: "Rain landed on our terrace, ran off the edge and was gone. We were buying water and wasting it at the same address.",
        picture: "Heavy rain falls on the building’s terrace and runs off the edge, wasted."
      },
      {
        title: "So I made a plan",
        text: "I planned a rainwater harvesting system and pitched it to the society committee. I helped them work out the budget too, because that’s where good ideas usually get stuck. In 2024 it was installed on my wing’s terrace.",
        picture: "Pipes and a tank appear on the terrace, and the tank fills with rainwater."
      },
      {
        title: "Then the neighbours wanted one",
        text: "Every other wing in the society later adopted it. That’s my favourite kind of result: the kind people copy.",
        picture: "Rooftops all around the building light up with rainwater tanks of their own."
      }
    ]
  },

  // The two sliders under the story
  calculator: {
    title: "Try it with your roof",
    intro: "Pick a roof and a spell of rain. The tank does the maths.",
    roofLabel: "Roof area",
    roofUnit: "square metres",
    rainLabel: "Rainfall",
    rainUnit: "mm",
    resultBefore: "You could collect about",
    resultUnit: "litres",
    note: "An estimate. It assumes about 80% of the rain is collected. These are not figures from my building."
  },

  // ---------- 5. ON STAGE ----------
  stage: {
    title: "On stage",
    talk: "Reimagining Crop Residue Management:\nAn Interdisciplinary Perspective",
    text: "Farmers burn stubble to clear a field, and the smoke travels a lot further than the field does. My talk took a systems approach to stubble burning and the air pollution it causes.",
    facts: [
      { label: "What", text: "Selected oral presentation" },
      { label: "Where", text: "National conference “Transforming India through Research & Innovation: Viksit Bharat @2047”, VES College (under PM-USHA)" },
      { label: "When", text: "31 January 2026" }
    ]
  },

  // ---------- 6. RESEARCH ----------
  research: {
    title: "Two papers out, one on the way",
    linkText: "Read the paper",
    papers: [
      {
        title: "Antibiotic Use Behaviour and Associated Factors: A Cross-Sectional Study",
        link: "https://journals.innovareacademics.in/index.php/ijhs/article/view/61893",
        role: "First author",
        journal: "Innovare Journal of Health Sciences, 2026, vol. 14, pp. 15–23",
        doi: "DOI: 10.22159/ijhs.2026.v14.61893",
        text: "A cross-sectional study of 305 participants. I worked across the whole study, including the statistical analysis."
      },
      {
        title: "Micro and Macroplastic Contamination Analysis and Detection in Water Bodies: A Secondary Data Synthesis",
        link: "https://iisppr.org.in/micro-and-macroplastic-contamination-analysis-and-detection-in-water-bodies-a-secondary-data-synthesis/",
        role: "Fourth of seven authors",
        journal: "IISPPR, October 2026",
        doi: "",
        text: "A research paper based on secondary data, written with co-authors in India and abroad. I contributed research, the literature review and writing."
      }
    ],
    upcoming: { role: "Up next", text: "A bioinformatics paper, planned for next semester." }
  },

  // ---------- 7. PROJECTS ----------
  projects: {
    title: "What I’m working on",
    main: {
      // Keep this one general until the work is published.
      title: "Waste to value",
      status: "Ongoing team research",
      paragraphs: [
        "We’re exploring how an underused agro-industrial by-product can be turned into something useful, as part of a circular economy. Leftovers deserve a second career.",
        "For the Aavishkar Inter-College Research Convention 2026–27, our team gave a 7-minute talk plus a 3-minute poster presentation, and cleared the college round."
      ],
      note: "Details shared once the work is published.",
      photo: "assets/aavishkar.jpg",
      photoDescription: "Anushka standing beside a research poster at the Aavishkar convention. The poster is blurred.",
      photoCaption: "At Aavishkar. The photo is edited to blur the poster, because the work isn’t published yet."
    },
    others: [
      {
        title: "AirAware",
        status: "In development",
        text: "A chatbot-style app: enter your details and get air-quality information, advice and graphs. It combines AI, data and environmental health. It’s awareness-first and meant to be affordable to scale, rather than profit-driven."
      },
      {
        title: "Disease-based comparative network analysis",
        status: "Ongoing, bioinformatics",
        text: "A paired module project using GeneCards, DisGeNET, STRING, GeneMANIA, NetworkAnalyst and Reactome. We’re aiming to publish it with our faculty guide."
      }
    ]
  },

  // ---------- 8. EXPERIENCE (newest first) ----------
  experience: {
    title: "Where I’ve worked",
    jobs: [
      {
        role: "Quality Control & Analytical Intern",
        place: "Mérieux NutriSciences India",
        dates: "6 Apr – 26 May 2026",
        text: "Covered microbiology, GMO detection with RT-PCR and chemical analysis, with exposure to HPLC, GC-MS and LC-MS."
      },
      {
        role: "Biotech Strategy & Insights Analyst",
        place: "Unique Biotech Ltd, through Deep Thought’s growth program",
        dates: "26 May – 30 Nov 2025",
        datesNote: "Training from 22 Apr 2025",
        text: "Built the company’s LinkedIn system: an SOP, a tagging library, custom GPT workflows and monthly analytics. By my estimate, it made post turnaround about 40 to 50% faster."
      },
      {
        role: "Biotechnology Content Writing",
        place: "Earth5R",
        dates: "Feb – Apr 2025",
        text: "Took on challenges such as going plastic-free and carrying my own bottle, which became daily habits. I also engaged with the audience and other creators."
      }
    ]
  },

  // ---------- 9. LEADERSHIP AND VOLUNTEERING ----------
  leadership: {
    title: "Leading and showing up",
    main: {
      title: "SWO Global Clean Air Campaign",
      role: "Community Outreach Volunteer, from July 2026",
      countriesIntro: "Working across time zones with teams from",
      countries: ["Indonesia", "Thailand", "the Philippines", "Myanmar", "India", "Bangladesh", "Sri Lanka", "Nepal", "Pakistan", "Afghanistan"],
      text: "In Mumbai, I did AQI and air-pollution outreach in English, Hindi and Marathi. I also ran a Diwali awareness drive and contributed to the social media team."
    },
    others: [
      { title: "Head, Environmental Protection Cell", text: "Pillai College, 2026" },
      { title: "Core member, Centre of Bioscience", text: "Pillai College, since first year. Awareness initiatives, workshops, biodiversity surveys and field visits." },
      { title: "Elected Class Representative", text: "First year" },
      { title: "Bhumi volunteer", text: "A mangrove clean-up and a donation drive" },
      { title: "Earlier", text: "School sports captain, Model UN participant, dance and the Alegria fest" }
    ]
  },

  // ---------- 10. EDUCATION, SKILLS, LANGUAGES, CERTIFICATIONS ----------
  background: {
    title: "Education and skills",
    education: {
      title: "Education",
      degree: "BSc Biotechnology, Minor in IT",
      college: "Pillai College of Arts, Commerce and Science (Autonomous), Navi Mumbai",
      dates: "June 2024 – April 2027 (expected)",
      grade: "CGPA 9.19 / 10 after five semesters",
      gradeDetail: "SGPA by semester: 9.45, 9.18, 9.36, 8.64, 9.29",
      courses: "IT-minor courses: Python Programming, Data Analysis using R, Data Visualization using Python, Introduction to Data Science, Introduction to AI"
    },
    skillsTitle: "Skills",
    skills: [
      { label: "Lab", text: "Microbiology, RT-PCR (exposure), analytical instrumentation (exposure)" },
      { label: "Data and digital", text: "Python, R, Excel, data visualisation, bioinformatics tools (STRING, Reactome and others), Canva, GPT workflows" },
      { label: "Research and people", text: "Research writing, statistical analysis, science communication, community outreach" }
    ],
    languagesTitle: "Languages",
    languages: [
      { label: "English", text: "Fluent. C1, IELTS Academic 7.5 overall" },
      { label: "Hindi", text: "Fluent" },
      { label: "Marathi", text: "Native" },
      { label: "German", text: "A1" }
    ],
    certificationsTitle: "Certifications",
    certifications: [
      { title: "Aspire Leaders Program", from: "Aspire Institute", date: "completed Dec 2026" },
      { title: "Climate Change AI Virtual Summer School", from: "Climate Change AI", date: "Sep 2026" },
      { title: "Environment, Climate and Health", from: "WHO Academy", date: "Jun 2026" },
      { title: "Climate Change International Legal Regime", from: "UN CC:Learn (UNITAR)", date: "Jun 2026" },
      { title: "Introduction to Bioinformatics", from: "Udemy", date: "Jun 2026" }
    ],
    moreLabel: "More",
    moreCertifications: [
      { title: "Emotional Intelligence", from: "SWAYAM", date: "Mar 2026" },
      { title: "Nutrition and sustainability", from: "Nestlé E-Learning", date: "Mar 2025" },
      { title: "Introduction to AI", from: "NASBA", date: "Jun 2024" }
    ]
  },

  // ---------- 11. WHAT'S NEXT ----------
  next: {
    title: "What’s next",
    big: "A fully funded master’s from September 2027, in environmental management, sustainability or policy.",
    paragraphs: [
      "I know my way around the science. Now I want to fill my gaps in policy and management, so I can work on clean air and clean water at a larger scale.",
      "After that, I’d like a manager role driving large-scale impact. Maybe a PhD later, because I do enjoy research."
    ]
  },

  // ---------- 12. CONTACT ----------
  contact: {
    title: "Got a roof, a river or a research question?",
    text: "I’d love to hear about it.",
    emailButton: "Email me",
    linkedinButton: "LinkedIn",
    cvButton: "Download CV"
  }
};
