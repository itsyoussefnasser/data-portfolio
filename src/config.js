// ============================================================
//  EDIT THIS FILE ONLY to personalize the entire website.
//  Every section pulls its content from here.
//
//  RULE FOR THIS FILE: everything here must be true and
//  checkable. No invented numbers, no placeholder quotes.
// ============================================================

export const site = {
  firstName: 'Youssef',
  lastName: 'Shawky',
  role: 'Software Engineer',
  eyebrow: 'Software Engineer · AI · Data · Full-Stack · Product',
  tagline:
    'I’m a software engineer interested in AI, data, full-stack and product engineering. I build the whole thing: the data underneath, the app on top, and the details people notice when they use it.',
  location: 'Ankara, Türkiye',
  timezone: 'GMT+3',
  email: 'y.nasser2022@gmail.com',
  linkedin: 'https://www.linkedin.com/in/youssef-shawky-6058712a4/',
  github: '', // leave empty until the GitHub profile is live — the button hides itself
  cvUrl: '/Youssef_Shawky_CV.pdf',
}

export const skills = {
  label: 'Services, Skills, Abilities',
  heading: ['What I do', 'best?'],
  sub: 'I build web products from the database to the interface, put AI to work on real business data, and turn messy exports into numbers people can act on.',
  items: [
    {
      title: 'Front End',
      desc: 'Fast, responsive interfaces that work on a phone first, including Arabic versions with proper right-to-left layouts.',
      tags: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'Arabic RTL'],
    },
    {
      title: 'Back End & Databases',
      desc: 'APIs, business rules and databases behind the screens, from a clinic’s bookings to a company’s accounts.',
      tags: ['Node.js', 'Python', 'FastAPI', 'REST APIs', 'PostgreSQL', 'Prisma'],
    },
    {
      title: 'Payments, Accounts & Launch',
      desc: 'The parts a real product needs: sign-in, user roles, card payments, refunds, owner dashboards and hosting.',
      tags: ['Stripe', 'Clerk', 'Admin dashboards', 'Vercel', 'Git / GitHub'],
    },
    {
      title: 'AI & Automation',
      desc: 'Assistants that answer from a company’s own live data, tested against known answers, and workflows that remove manual steps.',
      tags: ['LLM APIs', 'AI Agents', 'Function Calling', 'Prompt Engineering', 'LLM Evaluation'],
    },
    {
      title: 'Data Analysis & BI',
      desc: 'From a messy export to a clear report: cleaning, modelling, dashboards and a recommendation at the end.',
      tags: ['Power BI', 'DAX', 'Power Query', 'Star Schema', 'Excel'],
    },
    {
      title: 'Python & SQL for Data',
      desc: 'Extracting, cleaning and reshaping data in code, so that a report can be rebuilt any time the data changes.',
      tags: ['SQL', 'pandas', 'NumPy', 'ETL', 'Streamlit', 'Plotly'],
    },
    {
      title: 'Finance & ERP Data',
      desc: 'Turning ledgers and journals into cash flow, money owed and budget reports that match the accountant’s figures.',
      tags: ['Oracle ERP', 'Oracle Database', 'Odoo', 'General Ledger', 'Reconciliation'],
    },
    {
      title: '3D & Motion on the Web',
      desc: 'Real-time 3D scenes and scroll-driven stories that run in the browser, on phones too.',
      tags: ['Three.js', 'React Three Fiber', 'WebGL', 'GSAP'],
    },
    {
      title: 'Product Engineering',
      desc: 'Working out what the owner and their customers need, deciding what to build first, and improving it from feedback.',
      tags: ['Requirements', 'UX', 'Stakeholders', 'Agile'],
    },
  ],
}

export const about = {
  label: 'About me',
  heading: ['Engineer at', 'the core'],
  body:
    'I’m a software engineer (BSc, OSTİM Technical University, Ankara, 2026) interested in AI, data, full-stack and product engineering. I like owning a product end to end: working out what people need, modelling the data, building the app, and improving it once it is in use. I designed and built a bilingual therapy booking platform that is live today, online shops and catalogues their owners run themselves, and a finance dashboard on a company’s Oracle ERP with an AI assistant that answers managers’ questions. I work in Arabic, English and Turkish.',
  stats: [
    { value: '1.7M', name: 'Rows modelled in Power BI' },
    { value: '70K', name: 'Ledger lines in a client finance system' },
    { value: '9', name: 'Websites designed and built' },
    { value: '3', name: 'Languages worked in' },
  ],
}

// Websites. `image` lives in public/work (retake with scripts/capture-sites.mjs).
// Leave `url` empty until a site is online: the card then shows no link.
export const websites = {
  label: 'Projects, part one',
  heading: ['Full-Stack', 'Engineering'],
  sub: 'Websites and apps I designed and coded, from the database to the screen. Client work first, then my own ideas.',
  groups: [
    {
      title: 'For clients',
      items: [
        {
          title: 'Safe Space',
          kind: 'Online therapy clinic',
          summary:
            'A booking platform for a therapy clinic: therapist profiles, scheduling, payments, refunds, session packages and separate areas for patients, therapists and admins. Serves 7 therapists and 200+ users, replacing a process that was done by hand.',
          tools: ['Next.js', 'TypeScript', 'PostgreSQL', 'Stripe', 'Arabic / English'],
          image: '/work/safespace.webp',
          url: 'https://www.safespace-online.com',
        },
        {
          title: 'ANTIKATKO',
          kind: 'Vintage and antiques shop, Egypt',
          summary:
            'A walk through a dark room where each real piece gets its own stop, with a 3D mode and sound. The owners add, sell and reorder pieces from their own dashboard.',
          tools: ['Three.js', 'Vite', 'Owner dashboard', 'SEO'],
          image: '/work/antikatko.webp',
          url: 'https://antikatko.com',
        },
        {
          title: 'INSYNC',
          kind: 'Winter robes, bandanas and bags',
          summary:
            'An online shop with an animated brand intro, basket and checkout, in English and Arabic. The owner manages orders, products, prices and page text from an admin page.',
          tools: ['JavaScript', 'PostgreSQL', 'Admin page', 'Arabic / English'],
          image: '/work/insync.webp',
          url: 'https://insynnc.com',
        },
      ],
    },
    {
      title: 'Concepts and own projects',
      note: 'Built to explore an idea. Names, people and figures on these sites are samples.',
      items: [
        {
          title: 'Molar House',
          kind: 'Dental clinic concept',
          summary:
            'A 3D dollhouse clinic you can look inside before you visit: six rooms, the team, and a guide to how long a visit takes and what it costs.',
          tools: ['Three.js', '3D', 'Demo booking'],
          image: '/work/molar.webp',
          url: 'https://molar-house.vercel.app',
        },
        {
          title: 'Halden & Vey',
          kind: 'Dental atelier concept',
          summary: 'A porcelain crown is carved out of a solid block as you scroll, rendered live in the browser. It also includes a shade picker.',
          tools: ['WebGL', 'Scroll story'],
          image: '/work/halden.webp',
          url: '',
        },
        {
          title: 'The Case File',
          kind: 'Law firm concept, Arabic',
          summary: 'One case file tied with a red ribbon travels from a Cairo rooftop to the courtroom. The film was rendered in code, and scrolling plays it.',
          tools: ['Three.js', 'Scroll film', 'Arabic RTL'],
          image: '/work/lawyerfilm.webp',
          url: '',
        },
        {
          title: 'Scales of Justice',
          kind: 'Lawyer landing page concept, Arabic',
          summary: 'A cinematic 3D opening for a lawyer’s site, with Egyptian details such as the papyrus column and the feather of Ma’at.',
          tools: ['Next.js', 'React Three Fiber', 'Arabic RTL'],
          image: '/work/lawyerhero.webp',
          url: '',
        },
        {
          title: 'Clinic Studio',
          kind: 'Clinic website service',
          summary: 'A sales site for done-for-you clinic websites. Visitors pick a clinic type and colour, and the small 3D clinic changes with them.',
          tools: ['Next.js', 'Three.js', 'Arabic / English'],
          image: '/work/clinic.webp',
          url: 'https://clinic-studio-three.vercel.app/en/light?clean',
        },
        {
          title: 'BlueInc',
          kind: 'Data and software company concept',
          summary: 'A one-page company site where text lights up as you scroll and the services slide sideways, each with its own small data animation.',
          tools: ['React', 'GSAP', 'Tailwind'],
          image: '/work/blueinc.webp',
          url: 'https://blueinc.vercel.app',
        },
        {
          title: 'Midnight Mischief',
          kind: '3D browser game',
          summary: 'Two kids pull three pranks at night and have to be back in bed before Mum works out who did it. Voiced characters, and it plays on a phone or a computer.',
          tools: ['JavaScript', '3D', 'Game design'],
          image: '/work/mischief.webp',
          url: '',
        },
      ],
    },
  ],
}

export const portfolio = {
  label: 'Projects, part two',
  heading: ['Data', 'Analysis'],
  sub: 'Dashboards, reports and AI assistants built on data. The first four use real company data, with names withheld where the work was confidential.',
  items: [
    {
      title: 'Finance Dashboard & AI Assistant',
      tools: ['Oracle ERP', 'Next.js', 'Python', 'LLM Function Calling'],
      summary:
        'A live management dashboard on an education company’s Oracle ERP: cash position, money owed, cash flow and budget against actual, with an AI assistant that answers managers’ questions from the same data. Built on about 70,000 ledger lines, with yearly profit matching the accountant’s closing entries to the cent.',
      chart: 'area',
      url: '',
    },
    {
      title: 'Call Centre Performance Dashboard',
      tools: ['Power BI', 'DAX', 'Star Schema'],
      summary:
        '1.7M calls across 3 service streams and 16 agents. The headline service level looked healthy at 91% — the dashboard found the failure hiding underneath: one stream below baseline, one day where abandonment hit 11.81% against a 5% target, traced to answer speed breaching 20 seconds, down to the individual agents responsible.',
      chart: 'bars',
      url: '',
    },
    {
      title: 'Retail Sales & Operations Analysis',
      tools: ['Excel', 'Data Cleaning'],
      summary:
        'Seven months of order data for an Egyptian furniture retailer (EGP 1.29M). Found that only 35% of orders arrived on time — 82 of 126 were late or cancelled — and quantified a concentration risk the business had never measured: one sales channel at 67% of revenue, one product at 65%.',
      chart: 'line',
      url: '',
    },
    {
      title: 'Pharmacy Sales & Inventory Dashboard',
      tools: ['Power BI', 'Arabic Data'],
      summary:
        'Built from Arabic-language inventory data: supplier performance, top-10 products, and a high / medium / low demand segmentation — one view of what to keep stocking and what to drop.',
      chart: 'donut',
      url: '',
    },
    {
      title: 'ReadTheGame: Football Tactics Analysis',
      tools: ['Python', 'FastAPI', 'SQLite', 'Graph Analysis', 'AI Chat'],
      summary:
        'My graduation project, built with a teammate. It turns World Cup 2022 match events for 8 teams into 15 tactical measures: who holds a team together, what breaks if that player is missing, and how two teams compare. Coaches can also ask it questions in plain words.',
      chart: 'network',
      url: '',
    },
    {
      title: 'Live Contracts Dashboard & Chatbot',
      tools: ['Python', 'Streamlit', 'SQL', 'LLM Function Calling'],
      summary:
        'A demo on sample data for a student recruitment agency working in three countries and three currencies. The dashboard refreshes while new contracts and payments arrive, and the chatbot queries the database for every question, so its answers stay current.',
      chart: 'live',
      url: '',
    },
  ],
}

export const contact = {
  label: 'Contact Information',
  heading: ['Let’s get', 'started'],
  formTitle: 'How can I help?',
  formSub: 'I would love to hear more about your project or company.',
  note: 'Open to software, AI and data roles in Türkiye and Kuwait. If the work above fits what you need, send me a note — share the goal, a link, and when you want to start. I’ll reply with the next step.',
}

export const footer = {
  marquee: 'Let’s work together',
  year: '2026',
}
