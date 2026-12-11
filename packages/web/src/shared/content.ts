export const services = [
  {
    slug: "strategy-decision-making",
    title: "Strategy & decision-making",
    short: "A clearer direction. A stronger next move.",
    description:
      "Turn complex choices into a practical strategy, grounded in evidence and built around your business.",
    category: "Strategy",
    body: "When priorities compete and the way forward is unclear, more information is not always the answer. Better framing is.\n\nWe work with leadership teams to define the decision, test assumptions, identify trade-offs and create a roadmap that people can act on.\n\nTypical work includes strategic diagnostics, opportunity assessment, operating-model design and decision frameworks. Engagements begin with your context—not a predetermined solution.",
    deliverables:
      "Decision framework; Prioritized roadmap; Leadership alignment",
  },
  {
    slug: "data-analytics",
    title: "Data & business intelligence",
    short: "See what your data is trying to tell you.",
    description:
      "Connect scattered information to the decisions that matter. Make insight understandable, useful and actionable.",
    category: "Data",
    body: "Your organization has data. The challenge is making it work for the people who need it.\n\nWe help clarify business questions, assess data quality and design analytics that connect insight to action. From reporting foundations to executive dashboards, the focus stays on practical use.\n\nWe define meaningful measures, surface opportunities and build a roadmap for reliable, decision-ready information.",
    deliverables:
      "Data readiness assessment; Analytics roadmap; Decision-ready reporting",
  },
  {
    slug: "ai-intelligent-automation",
    title: "AI & intelligent automation",
    short: "Intelligence that moves business forward.",
    description:
      "Find the right opportunities for AI, LLMs and intelligent agents—with a path from experiment to responsible adoption.",
    category: "AI",
    body: "AI should solve a real problem, not create a new one. We start with the business need and assess where intelligent automation can meaningfully help.\n\nOur work spans use-case discovery, LLM and agent strategy, workflow automation, pilot design and adoption planning.\n\nHuman oversight, data privacy, evaluation and operational ownership are part of the design—not an afterthought.",
    deliverables:
      "Prioritized AI use cases; Pilot and evaluation plan; Adoption roadmap",
  },
  {
    slug: "revenue-operational-assurance",
    title: "Revenue & operational assurance",
    short: "Protect value. Strengthen how work gets done.",
    description:
      "Identify revenue leakage, process friction and control gaps, particularly across complex telecom operations.",
    category: "Operations",
    body: "Complex systems can hide simple weaknesses. We help teams understand where value is lost and where operations can become more resilient.\n\nWith a focus on telecom revenue assurance and enterprise operations, we examine processes, data flows and controls together.\n\nThe aim is a prioritized improvement plan with clear ownership, measurable checkpoints and sustainable ways of working.",
    deliverables:
      "Risk and control assessment; Improvement priorities; Operational monitoring plan",
  },
];
export const articles = [
  {
    slug: "beyond-ai-hype",
    title: "Beyond AI hype: turning complexity into intelligent action",
    category: "AI & automation",
    date: "2026-11-11",
    readTime: "4 min read",
    excerpt:
      "Why the most useful AI conversation starts with your business problem—not the technology.",
    body: "The opportunity in AI is not simply to do more. It is to make better choices about what deserves to be done.\n\nStart with the decision\n\nBefore selecting a model or designing an agent, name the business problem. Who makes the decision? What evidence do they need? What happens when the system is wrong? These questions shape a useful pilot.\n\nBuild a small, honest test\n\nChoose a bounded workflow and define what a better outcome looks like. Evaluate quality, privacy, cost and failure modes together. A convincing demo is not evidence of production readiness.\n\nKeep ownership human\n\nAutomation needs clear accountability. Decide who reviews outputs, who can override a recommendation and who maintains the system as the business changes.\n\nMove from insight to action\n\nThe strongest AI strategy connects experimentation to an operating plan. Start with the problem, test with evidence and scale only when the results justify it.",
  },
  {
    slug: "decision-ready-data",
    title: "From more dashboards to better decisions",
    category: "Data & insight",
    date: "2026-11-11",
    readTime: "3 min read",
    excerpt:
      "A practical way to connect your data, your people and the choices that drive progress.",
    body: "A dashboard is useful only when someone knows what to do with it.\n\nBegin with the questions\n\nWork backward from the decisions a team makes regularly. Define the questions, the relevant measures and the action that a change in each measure should trigger.\n\nMake meaning shared\n\nAgree on definitions before automating reporting. A shared understanding of revenue, customer activity or operational quality is more useful than a polished chart built on inconsistent assumptions.\n\nCreate a feedback loop\n\nReview whether the information changes behavior. Remove measures that do not support a decision. Improve the ones that do. Better business intelligence is a practice, not just a platform.",
  },
  {
    slug: "strategy-in-uncertainty",
    title: "Clarity is a competitive advantage",
    category: "Strategy",
    date: "2026-11-11",
    readTime: "3 min read",
    excerpt:
      "How to make a stronger next move when the full picture is still emerging.",
    body: "Uncertainty does not disappear because a strategy document is complete. A useful strategy helps people act while the picture is still changing.\n\nMake assumptions visible\n\nWrite down what must be true for your approach to work. Distinguish evidence from belief, and identify which assumptions need testing first.\n\nChoose what not to do\n\nPrioritization requires trade-offs. Connect each initiative to a clear objective and acknowledge the capacity it consumes.\n\nBuild in review points\n\nTreat a roadmap as a living decision framework. Set checkpoints at which evidence can change the plan. Clarity is not certainty—it is knowing why you are making the next move.",
  },
];
export const privacy = {
  title: "Privacy & your information",
  consent:
    "I agree that Noesis Consultancy may store and use these details to respond to my inquiry. I have read the privacy notice.",
  body: "Launch placeholder: the legal entity, jurisdiction and privacy contact must be added by the site owner before public launch.\n\nWhen you submit an inquiry, we store your name, work email, company, optional phone and job title, service interest, challenge description, explicit consent, submission source and timestamp. We use this information to assess and respond to your request, not to automatically enroll you in marketing.\n\nInquiry data is stored in a SQL database. Authorized staff can review, export and delete it. Hosting, database and authentication providers may process information as service providers. Do not submit passwords, sensitive personal data or confidential documents.\n\nThe default retention setting is 365 days. Authorized staff must run the retention purge; deletion is not automatic. The owner should review this duration, provider arrangements, legal basis and applicable rights before launch.\n\nTo request access, correction, withdrawal of consent or deletion, use the contact form and describe your privacy request. Replace this interim process with a dedicated privacy contact before launch.\n\nThis site uses essential authentication storage for staff access and includes the platform’s website analytics. Review analytics disclosures and any jurisdiction-specific consent requirements before publication.",
};
export type Service = (typeof services)[number];
export type Article = (typeof articles)[number];
export type Privacy = typeof privacy;
export type SiteContent = {
  services: Service[];
  articles: Article[];
  privacy: Privacy;
};
export const defaultContent: SiteContent = { services, articles, privacy };
