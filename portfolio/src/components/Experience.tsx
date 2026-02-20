const experience = [
  {
    company: "Digni Digital LLC",
    role: "Founder & CEO",
    period: "July 2024 – Present",
    location: "Wyoming, United States",
    bullets: [
      "Designed AI-powered lead capture, follow-up, and booking systems for service businesses",
      "Replaced manual sales and CRM processes with automated growth infrastructure",
      "Helped clients increase response speed, conversion rates, and operational clarity",
    ],
  },
  {
    company: "Techfugees",
    role: "Social Media and Communication Manager",
    period: "April 2023 – Present",
    location: "Nairobi, Kenya",
    bullets: [
      "Built content and communication systems to grow and engage online communities",
      "Managed analytics and reporting to improve reach and engagement",
      "Coordinated messaging across teams to maintain brand consistency",
    ],
  },
  {
    company: "NeoEng Limited",
    role: "Business Development Consultant",
    period: "August 2022 – Present",
    location: "Kasarani, Nairobi County, Kenya",
    bullets: [
      "Built inbound and outbound lead generation systems using SEO, paid ads, and automation",
      "Improved lead tracking, reporting, and follow-up efficiency",
      "Redesigned and optimized the company website for conversion",
    ],
  },
  {
    company: "FreMo Medical and Birth Centre",
    role: "Business Development Manager",
    period: "January 2021 – Present",
    location: "Kenya",
    bullets: [
      "Managed and regularly posted on activities; ran and organized plans and budgets for local and digital marketing campaigns",
      "Drove brand awareness and informed residents of the Kawangware neighborhood about the clinic and its services",
    ],
  },
  {
    company: "Houses For Sale Kenya",
    role: "Managing Director",
    period: "November 2022 – 2023",
    location: "Kenya",
    bullets: [
      "Led a one-stop real estate platform for house hunters, connecting users with partner construction companies",
      "Provided search tools, resources, and support to help users find properties and make informed decisions",
    ],
  },
  {
    company: "Flashrankmedia",
    role: "Chief Executive Officer",
    period: "January 2018 – 2024",
    location: "Kenya",
    bullets: [
      "Built automated systems that perform daily tasks, saving clients up to 80% more time",
      "Delivered exclusive, pre-qualified prospects and guaranteed results; led discovery, strategy, and campaign execution",
    ],
  },
  {
    company: "Solidarity Initiative for Refugees (SIR)",
    role: "Learning Facilitator · Head of Marketing",
    period: "January 2018 – October 2022",
    location: "Kakuma, Kenya",
    bullets: [
      "Led digital skills mentorship and education to advance youth careers in coding and IT",
      "Supported sustainable development initiatives to address community challenges",
      "Managed all Solidarity social accounts and marketing initiatives",
    ],
  },
  {
    company: "StepUp.One",
    role: "Social Media Marketing Consultant",
    period: "January 2021 – May 2022",
    location: "United States",
    bullets: [
      "Re-skilled refugees in UNHCR camps in Social Media Marketing and connected them to global opportunities",
      "Built B2B sales pipelines (LinkedIn Sales Navigator), thought leadership on Twitter, and B2C brand awareness; delivered client stories via Lumen5 videos",
    ],
  },
  {
    company: "Source Humanitarian Network",
    role: "Information Technology Instructor",
    period: "2022",
    location: "Kenya",
    bullets: [
      "Facilitated Source Humanitarian Network operations at SIR offices under partnership",
      "Trained and facilitated refugees and youth in their coding learning journey; collaborated with cross-functional teams to align with partner targets",
    ],
  },
  {
    company: "Maggie's Centres",
    role: "Website Development Facilitator",
    period: "July 2021 – November 2021",
    location: "Kenya",
    bullets: [
      "Facilitated young refugees from Kakuma to learn to code and build professional websites",
      "Delivered training on HTML, CSS, JavaScript, Bootstrap 4, and PHP; guided deployment and freelance market preparation (Upwork, Fiverr, Freelancer.com)",
      "Successfully facilitated web development skills for 30 young refugees, improving employment prospects",
    ],
  },
  {
    company: "AdIYD2: Advocacy Initiative for Youth Development",
    role: "Mobile Application Developer Facilitator",
    period: "April 2021 – July 2021",
    location: "Kenya",
    bullets: [
      "Facilitated young entrepreneurs from Kakuma refugee camp to create sustainable mobile applications",
      "Supported solving community problems and monetizing skills or pursuing higher education",
    ],
  },
  {
    company: "WeAreCohere",
    role: "Information Technology Training Coordinator",
    period: "January 2021 – July 2021",
    location: "Kenya",
    bullets: [
      "Worked as trainer for the Advanced ICT training program in Kakuma; recruited community members, taught the program, and supervised learners' skills and professional development",
    ],
  },
];

export default function Experience() {
  return (
    <section
      id="experience"
      className="px-6 sm:px-12 lg:px-24 py-20 lg:py-28 border-t border-neutral-200 dark:border-neutral-800"
    >
      <h2 className="text-sm uppercase tracking-[0.2em] text-neutral-500 dark:text-neutral-400 mb-12">
        Work experience
      </h2>
      <div className="grid gap-12 sm:gap-16">
        {experience.map((job) => (
          <article
            key={`${job.company}-${job.role}-${job.period}`}
            className="group border-b border-neutral-200 dark:border-neutral-800 pb-12 last:border-0 last:pb-0"
          >
            <div className="flex flex-col gap-4">
              <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                <h3 className="font-display text-2xl sm:text-3xl text-foreground group-hover:opacity-80 transition-opacity">
                  {job.company}
                </h3>
                <span className="text-sm text-neutral-500 dark:text-neutral-400 tabular-nums shrink-0">
                  {job.period}
                </span>
              </div>
              <p className="text-neutral-600 dark:text-neutral-400 font-medium">
                {job.role}
                {job.location ? (
                  <span className="text-neutral-500 dark:text-neutral-500 font-normal">
                    {" · "}
                    {job.location}
                  </span>
                ) : null}
              </p>
              {job.bullets && job.bullets.length > 0 ? (
                <ul className="list-disc list-inside text-neutral-600 dark:text-neutral-400 leading-relaxed space-y-1 max-w-2xl">
                  {job.bullets.map((bullet, i) => (
                    <li key={i}>{bullet}</li>
                  ))}
                </ul>
              ) : null}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
