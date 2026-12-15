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
  role: 'AI Solutions Engineer | Data Analyst',
  eyebrow: 'AI Solutions Engineer · Data Analyst',
  tagline:
    'Software engineer in Ankara, Türkiye, building AI and data solutions for businesses: live dashboards, AI chatbots over company data, and web platforms that replace manual work.',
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
  sub: 'I pull data out of the systems it is trapped in, clean it, model it, and build the dashboard someone actually makes a decision with.',
  items: [
    {
      title: 'Data Cleaning',
      desc: 'Messy, inconsistent exports turned into analysis-ready tables. On one retail project this meant flagging 15 duplicate orders and 34 records with missing fields before any analysis could be trusted.',
      tags: ['Excel', 'Power Query', 'Python'],
    },
    {
      title: 'Power BI & DAX',
      desc: 'Full BI workflow: star-schema modelling, DAX measures, drill-throughs and report pages built for the person reading them.',
      tags: ['Power BI', 'DAX', 'Star Schema'],
    },
    {
      title: 'Data Modelling',
      desc: 'Fact and dimension tables designed so the questions people ask later are actually answerable. 1.7M call records modelled into a working star schema.',
      tags: ['Star Schema', 'Modelling'],
    },
    {
      title: 'ERP & CRM Data',
      desc: 'Extracting usable data out of Oracle ERP and Odoo — general ledgers, journals, chart of accounts — and mapping it to something a business can report on.',
      tags: ['Oracle ERP', 'Odoo', 'SQL'],
    },
    {
      title: 'Excel Reporting',
      desc: 'Advanced formulas, pivot tables and reporting templates that a non-technical team can maintain after I hand them over.',
      tags: ['Excel', 'Pivot Tables'],
    },
    {
      title: 'SQL',
      desc: 'Joins, aggregation and filtering to shape data at the source instead of dragging everything into the dashboard.',
      tags: ['SQL', 'Reporting'],
    },
    {
      title: 'AI & Automation',
      desc: 'Chatbots that answer questions directly from a client’s own data, and automated workflows that remove repeated manual steps.',
      tags: ['LLM Chatbots', 'Automation'],
    },
    {
      title: 'Analysis That Ends in a Decision',
      desc: 'Every project finishes with a recommendation, not a chart. What happened, why it matters, and what to do about it.',
      tags: ['KPIs', 'Reporting'],
    },
  ],
}

export const about = {
  label: 'About me',
  heading: ['Analyst at', 'the core'],
  body:
    'Software engineering graduate (OSTİM Teknik Üniversitesi, Ankara, 2026) working as a data analyst, and currently finishing a data analysis diploma. I work end-to-end: pulling data out of ERP exports and operational systems, cleaning it, modelling it, and building the reporting on top. Right now I am modelling around 70,000 general ledger lines from an Oracle export for a client, and building a chatbot that answers finance questions straight from that ledger. I also designed and shipped a bilingual therapy booking platform that is live in production today. Arabic, English and Turkish.',
  stats: [
    { value: '1.7M', name: 'Rows modelled in Power BI' },
    { value: '70K', name: 'Ledger lines in a live client model' },
    { value: '4', name: 'Analytics projects delivered' },
    { value: '3', name: 'Languages worked in' },
  ],
}

export const portfolio = {
  label: 'Portfolio Projects',
  heading: ['Selected', 'Work Samples'],
  sub: 'Real projects on real company data. Client names are withheld where the work was confidential.',
  items: [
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
      title: 'Safe Space — Therapy Booking Platform',
      tools: ['Full Stack', 'Live in Production'],
      summary:
        'Designed and shipped solo for a Turkish online therapy clinic: therapist profiles, scheduling, payments, refunds, a credit ledger and admin roles, fully bilingual English / Arabic with RTL. Serves 7 therapists and 200+ users, replacing a booking process that was entirely manual.',
      chart: 'area',
      url: 'https://safespace-online.com',
    },
  ],
}

export const contact = {
  label: 'Contact Information',
  heading: ['Let’s get', 'started'],
  formTitle: 'How can I help?',
  formSub: 'I would love to hear more about your project or company.',
  note: 'Open to data analyst roles in Türkiye and Kuwait. If the work above fits what you need, send me a note — share the goal, a link, and when you want to start. I’ll reply with the next step.',
}

export const footer = {
  marquee: 'Let’s work together',
  year: '2026',
}
