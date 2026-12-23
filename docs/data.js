// Original RDS rows in source order. The significance labels are inherited from the Shiny dataset.
const levels = ["Not actionable at all", "Not very actionable", "A little bit actionable", "Quite actionable", "Very actionable"];
const predictors = [
  {
    "id": 0,
    "name": "Abilities and skills",
    "category": "Individual attributes",
    "rho": -0.06,
    "se": 0.03,
    "action": "Not very actionable",
    "significance": "Significant",
    "definition": "Proficiency in doing something,whether learned or innate. In this context, it refers to abilities or skills that are relevant to the job (e.g., cognitive ability, managerial skills)."
  },
  {
    "id": 1,
    "name": "Age",
    "category": "Individual attributes",
    "rho": -0.21,
    "se": 0.01,
    "action": "Not very actionable",
    "significance": "Significant",
    "definition": "Chronological number of years an individual has lived."
  },
  {
    "id": 2,
    "name": "Agreeableness",
    "category": "Individual attributes",
    "rho": -0.08,
    "se": 0.04,
    "action": "Not very actionable",
    "significance": "Significant",
    "definition": "Personality trait capturing the extent to which individuals are courteous, trusting, cooperative, and empathic. Part of the five-factormodel of personality (the Big Five, McCrae & Costa, 1987)."
  },
  {
    "id": 3,
    "name": "Children",
    "category": "Individual attributes",
    "rho": -0.2,
    "se": 0.02,
    "action": "Not very actionable",
    "significance": "Significant",
    "definition": "Number of children an individual reports having, primarily, the number of children living at home (dependents)."
  },
  {
    "id": 4,
    "name": "Conscientiousness",
    "category": "Individual attributes",
    "rho": -0.16,
    "se": 0.05,
    "action": "Not very actionable",
    "significance": "Significant",
    "definition": "Personality trait capturing the extent to which individuals are dependable, organized, persistent, and achievement-oriented. Part of the five-factormodel of personality (the Big Five, McCrae & Costa, 1987)."
  },
  {
    "id": 5,
    "name": "Education",
    "category": "Individual attributes",
    "rho": 0.04,
    "se": 0.02,
    "action": "Not very actionable",
    "significance": "Significant",
    "definition": "An individual's maximum level of education attained."
  },
  {
    "id": 6,
    "name": "Emotional stability",
    "category": "Individual attributes",
    "rho": -0.19,
    "se": 0.05,
    "action": "Not very actionable",
    "significance": "Significant",
    "definition": "Personality trait capturing the extent to which individuals are calm, secure, and not moody; part of the five-factormodel of personality (the Big Five,McCrae & Costa, 1987)."
  },
  {
    "id": 7,
    "name": "Ethnicity/race (0=White, 1=non-White)",
    "category": "Individual attributes",
    "rho": 0.02,
    "se": 0.02,
    "action": "Not very actionable",
    "significance": "Not significant",
    "definition": "An individual's identification as being 0 = White or 1 = non-White. Often, studies do not disclose how this information is assessed. It is possible our dataset includes studies that inquired about biological distinctions (race), whereas others inquired about cultural distinctions (ethnicity)."
  },
  {
    "id": 8,
    "name": "Extraversion",
    "category": "Individual attributes",
    "rho": 0.02,
    "se": 0.02,
    "action": "Not very actionable",
    "significance": "Not significant",
    "definition": "Personality trait capturing the extent to which individuals are sociable, talkative, active, and ambitious (Barrick &Mount, 1996); part of the five-factormodel of personality (the Big Five, McCrae & Costa, 1987)."
  },
  {
    "id": 9,
    "name": "Internal motivation",
    "category": "Individual attributes",
    "rho": -0.16,
    "se": 0.04,
    "action": "Not very actionable",
    "significance": "Significant",
    "definition": "Motivation based on internal factors such as enjoyment of the task, a sense of confidence, or a normative belief in the importance of work in general."
  },
  {
    "id": 10,
    "name": "Locus of control (higher=external)",
    "category": "Individual attributes",
    "rho": 0.1,
    "se": 0.04,
    "action": "Not very actionable",
    "significance": "Significant",
    "definition": "Personality trait capturing the extent to which an individual attributes the cause of personal events—whether successes or failures—either to the self (internal locus of control) or to the\nenvironment (external locus of control)."
  },
  {
    "id": 11,
    "name": "Marital status (0=nonmarried, 1=married)",
    "category": "Individual attributes",
    "rho": -0.1,
    "se": 0.02,
    "action": "Not very actionable",
    "significance": "Significant",
    "definition": "Whether an individual is currently married (0 = nonmarried, 1 = married)."
  },
  {
    "id": 12,
    "name": "Openness to experience",
    "category": "Individual attributes",
    "rho": 0.14,
    "se": 0.06,
    "action": "Not very actionable",
    "significance": "Significant",
    "definition": "Personality trait capturing the extent to which individuals are imaginative, cultured, broad-minded, and flexible (Barrick &Mount, 1996); part of the five-factormodel of personality (the Big Five, McCrae & Costa, 1987)."
  },
  {
    "id": 13,
    "name": "Sex (0=female, 1=male)",
    "category": "Individual attributes",
    "rho": -0.01,
    "se": 0.01,
    "action": "Not very actionable",
    "significance": "Not significant",
    "definition": "Biologically based categories of 0 = female and 1 = male."
  },
  {
    "id": 14,
    "name": "Tenure",
    "category": "Individual attributes",
    "rho": -0.27,
    "se": 0.02,
    "action": "Not very actionable",
    "significance": "Significant",
    "definition": "Time employed with one's current organization (measured in years)."
  },
  {
    "id": 15,
    "name": "Instrumental communication",
    "category": "Aspects of the job",
    "rho": -0.14,
    "se": 0.02,
    "action": "A little bit actionable",
    "significance": "Significant",
    "definition": "Degree to which organizations formally transmit information to employees about their job."
  },
  {
    "id": 16,
    "name": "Job characteristics (VISAF)",
    "category": "Aspects of the job",
    "rho": -0.18,
    "se": 0.03,
    "action": "Quite actionable",
    "significance": "Significant",
    "definition": "Composite including five core features of Hackman andOldham's (1976) job characteristicsmodel: variety (degree to which the job offers different proficiencies), task identity (degree to which the job provides tasks with visible outcomes), task significance (degree towhich the job is important for other people), autonom (degree to which the job provides discretion in how to do the work), and feedback (degree to which the job provides specific and actionable information about one's performance/results)."
  },
  {
    "id": 17,
    "name": "Job security",
    "category": "Aspects of the job",
    "rho": -0.23,
    "se": 0.04,
    "action": "Quite actionable",
    "significance": "Significant",
    "definition": "Degree to which one is confident about having stable present or future employment in their current job."
  },
  {
    "id": 18,
    "name": "Participation",
    "category": "Aspects of the job",
    "rho": -0.13,
    "se": 0.03,
    "action": "Quite actionable",
    "significance": "Significant",
    "definition": "Degree to which an individual can exercise power, has opportunity for input, and canmake decisions on the job (Price & Mueller, 1981)."
  },
  {
    "id": 19,
    "name": "Pay",
    "category": "Aspects of the job",
    "rho": -0.17,
    "se": 0.01,
    "action": "Quite actionable",
    "significance": "Significant",
    "definition": "Amount of money an individual receives for the job. We include all basic monetary compensation such as base salary and commission."
  },
  {
    "id": 20,
    "name": "Role ambiguity",
    "category": "Aspects of the job",
    "rho": 0.15,
    "se": 0.04,
    "action": "Quite actionable",
    "significance": "Significant",
    "definition": "Degree to which role expectations are unclear."
  },
  {
    "id": 21,
    "name": "Role conflict",
    "category": "Aspects of the job",
    "rho": 0.15,
    "se": 0.03,
    "action": "Quite actionable",
    "significance": "Significant",
    "definition": "Degree to which employee role expectations are conflicting or incompatible."
  },
  {
    "id": 22,
    "name": "Routinization",
    "category": "Aspects of the job",
    "rho": -0.12,
    "se": 0.04,
    "action": "A little bit actionable",
    "significance": "Significant",
    "definition": "Degree to which the job is repetitive and is subject to rules and regulations (Price & Mueller, 1981)."
  },
  {
    "id": 23,
    "name": "Task complexity",
    "category": "Aspects of the job",
    "rho": -0.01,
    "se": 0.04,
    "action": "Quite actionable",
    "significance": "Not significant",
    "definition": "Degree to which the job is intricate and has many cognitive requirements."
  },
  {
    "id": 24,
    "name": "Workload",
    "category": "Aspects of the job",
    "rho": -0.1,
    "se": 0.02,
    "action": "Quite actionable",
    "significance": "Significant",
    "definition": "Amount of work required by the individual; includes mostly measures of hours worked or how hard and fast an individual works."
  },
  {
    "id": 25,
    "name": "Job involvement",
    "category": "Traditional job attitudes",
    "rho": -0.19,
    "se": 0.04,
    "action": "A little bit actionable",
    "significance": "Significant",
    "definition": "Degree to which an individual identifies with his or her job."
  },
  {
    "id": 26,
    "name": "Job satisfaction",
    "category": "Traditional job attitudes",
    "rho": -0.28,
    "se": 0.01,
    "action": "Very actionable",
    "significance": "Significant",
    "definition": "Degree to which an individual likes his or her job, measured globally or via the job's different facets (e.g., pay, the work itself, peers, etc.)."
  },
  {
    "id": 27,
    "name": "Organizational commitment",
    "category": "Traditional job attitudes",
    "rho": -0.29,
    "se": 0.01,
    "action": "A little bit actionable",
    "significance": "Significant",
    "definition": "Degree to which an individual experiences loyalty to the organization and desires to stay. Includes all three facets of organizational commitment: affective (a desire to stay), normative (an obligation to stay), and continuance (a need to stay) commitment (Meyer & Allen, 1991)."
  },
  {
    "id": 28,
    "name": "Other commitment",
    "category": "Traditional job attitudes",
    "rho": -0.34,
    "se": 0.05,
    "action": "A little bit actionable",
    "significance": "Significant",
    "definition": "Degree to which an individual experiences loyalty to targets other than the organization, such as his or her occupation or career."
  },
  {
    "id": 29,
    "name": "Other satisfaction",
    "category": "Traditional job attitudes",
    "rho": -0.43,
    "se": 0.05,
    "action": "A little bit actionable",
    "significance": "Significant",
    "definition": "Degree to which an individual likes other aspects relevant to employment, such as his or her career or life in general."
  },
  {
    "id": 30,
    "name": "Coping",
    "category": "Newer personal conditions",
    "rho": -0.39,
    "se": 0.09,
    "action": "A little bit actionable",
    "significance": "Significant",
    "definition": "An individual's abilities tomanage internal and external demands that are perceived as exceeding\navailable resources."
  },
  {
    "id": 31,
    "name": "Engagement",
    "category": "Newer personal conditions",
    "rho": -0.2,
    "se": 0.03,
    "action": "A little bit actionable",
    "significance": "Significant",
    "definition": "Degree to which an individual invests their entire self into their work role; their dedication, vigor, and devotion toward work."
  },
  {
    "id": 32,
    "name": "Stress/exhaustion",
    "category": "Newer personal conditions",
    "rho": 0.21,
    "se": 0.03,
    "action": "Quite actionable",
    "significance": "Significant",
    "definition": "Various well-being-related variables such as strain (an aversive psychological reaction to stressful work), burnout (a state where emotional resources are depleted and can no longer be recovered), tension (being bothered by stressful work incidents), and emotional exhaustion (the experience of being emotionally depleted)."
  },
  {
    "id": 33,
    "name": "Centralization",
    "category": "Organizational context",
    "rho": -0.06,
    "se": 0.07,
    "action": "Not very actionable",
    "significance": "Not significant",
    "definition": "Degree to which power is concentrated and held by few individuals in an organization at higher hierarchical levels."
  },
  {
    "id": 34,
    "name": "Climate",
    "category": "Organizational context",
    "rho": -0.24,
    "se": 0.06,
    "action": "Quite actionable",
    "significance": "Significant",
    "definition": "The shared experiences, perceptions, and behavioral tendencies among a group of employees. A higher score denotes amore positive climate."
  },
  {
    "id": 35,
    "name": "Organization prestige",
    "category": "Organizational context",
    "rho": -0.06,
    "se": 0.07,
    "action": "A little bit actionable",
    "significance": "Not significant",
    "definition": "Degree to which an organization is well regarded or is perceived as being high-status (Mael & Ashforth, 1992)."
  },
  {
    "id": 36,
    "name": "Organization size",
    "category": "Organizational context",
    "rho": 0.03,
    "se": 0.03,
    "action": "Not very actionable",
    "significance": "Not significant",
    "definition": "Number of employees of a focal organization."
  },
  {
    "id": 37,
    "name": "Organization support",
    "category": "Organizational context",
    "rho": -0.19,
    "se": 0.04,
    "action": "Very actionable",
    "significance": "Significant",
    "definition": "Degree to which an individual believes that the organization values their contributions and cares about their well-being (Eisenberger, Huntington, Hutchison, & Sowa, 1986)."
  },
  {
    "id": 38,
    "name": "Reward contingency",
    "category": "Organizational context",
    "rho": -0.2,
    "se": 0.11,
    "action": "Very actionable",
    "significance": "Not significant",
    "definition": "Degree to which compensation is based on an individual's performance."
  },
  {
    "id": 39,
    "name": "Rewards offered",
    "category": "Organizational context",
    "rho": -0.28,
    "se": 0.03,
    "action": "Very actionable",
    "significance": "Significant",
    "definition": "Rewards provided to employees beyond pay. Includes benefits, career/growth opportunities, and training time."
  },
  {
    "id": 40,
    "name": "Fit",
    "category": "Person-context interface",
    "rho": -0.29,
    "se": 0.06,
    "action": "A little bit actionable",
    "significance": "Significant",
    "definition": "Compatibility between an individual and a work environment that occurs when their characteristics\nare wellmatched” (Kristof-Brown, Zimmerman, & Johnson, 2005, p. 281). Includes various facets, but most prominently coded as person-organization fit and person-job fit."
  },
  {
    "id": 41,
    "name": "Influence",
    "category": "Person-context interface",
    "rho": -0.09,
    "se": 0.02,
    "action": "Not very actionable",
    "significance": "Significant",
    "definition": "The effect an individual can have on another person, for example, by persuasion or informal leadership."
  },
  {
    "id": 42,
    "name": "Job embeddedness",
    "category": "Person-context interface",
    "rho": -0.26,
    "se": 0.02,
    "action": "Not very actionable",
    "significance": "Significant",
    "definition": "A broad constellation of influences on why an individual stays within their job. An individual's “stuckness” within a larger social system as a function of external forces within the organization (on-the-job) and the community (off-the-job). Encompasses links (connections to other people and activities), fit (environmental compatible with the individual's values and needs), and sacrifice (what an individual would give up by quitting)."
  },
  {
    "id": 43,
    "name": "Justice",
    "category": "Person-context interface",
    "rho": -0.17,
    "se": 0.02,
    "action": "Very actionable",
    "significance": "Significant",
    "definition": "Experience of fairness within one's work. Includes all facets of justice: distributive (fairness of outcomes), procedural (fairness of processes used to arrive at outcomes), informational (fairness of information provided), and interpersonal (fairness of interpersonal treatment received) justice (Colquitt, Conlon,Wesson, Porter, & Ng, 2001)."
  },
  {
    "id": 44,
    "name": "Leadership",
    "category": "Person-context interface",
    "rho": -0.24,
    "se": 0.03,
    "action": "Quite actionable",
    "significance": "Significant",
    "definition": "A process whereby intentional influence is exerted by one person over other people to guide, structure, facilitate activities and relationships in a group or organization” (Yukl, 2002). Primarily measured with leadership styles (e.g., transformational leadership) and quality of leader–follower relationship (e.g., leader-member exchange). A higher score denotes more positive leadership."
  },
  {
    "id": 45,
    "name": "Met expectations",
    "category": "Person-context interface",
    "rho": -0.12,
    "se": 0.07,
    "action": "Quite actionable",
    "significance": "Not significant",
    "definition": "Degree to which what an individual encounters atwork is in line with the expectations they had for such experiences (Porter & Steers, 1973)."
  },
  {
    "id": 46,
    "name": "Peer/group relations",
    "category": "Person-context interface",
    "rho": -0.14,
    "se": 0.03,
    "action": "A little bit actionable",
    "significance": "Significant",
    "definition": "Degree to which an individual reports positive interpersonal experiences with coworkers or group members. Most often measured by coworker support but also with feelings of cohesion or social integration."
  },
  {
    "id": 47,
    "name": "Psychological contract breach",
    "category": "Person-context interface",
    "rho": 0.18,
    "se": 0.02,
    "action": "Quite actionable",
    "significance": "Significant",
    "definition": "An individual's cognition that the employer has failed to meet one or more obligations of the employment relationship (Morrison & Robinson, 1997)."
  },
  {
    "id": 48,
    "name": "Work–life conflict",
    "category": "Person-context interface",
    "rho": 0.19,
    "se": 0.03,
    "action": "A little bit actionable",
    "significance": "Significant",
    "definition": "Degree to which one's work role interferes with nonwork roles, and vice versa."
  },
  {
    "id": 49,
    "name": "Alternatives",
    "category": "External job market",
    "rho": 0.23,
    "se": 0.02,
    "action": "Not actionable at all",
    "significance": "Significant",
    "definition": "Availability of employment opportunities. Includes subjective (e.g., perceived alternatives) and objective (e.g., unemployment rate) measures."
  },
  {
    "id": 50,
    "name": "Withdrawal cognitions",
    "category": "Attitudinal withdrawal",
    "rho": 0.56,
    "se": 0.02,
    "action": "Not actionable at all",
    "significance": "Significant",
    "definition": "Thoughts about leaving or related withdrawal attitudes. Encompasses turnover intentions, thoughts of quitting, search intentions, and expected utility of withdrawal (Hom, Caranikas-Walker, Prussia, & Griffeth, 1992)."
  },
  {
    "id": 51,
    "name": "Absenteeism",
    "category": "Employee behaviors",
    "rho": 0.23,
    "se": 0.03,
    "action": "Not actionable at all",
    "significance": "Significant",
    "definition": "Missing from work entirely when one is expected to be in attendance."
  },
  {
    "id": 52,
    "name": "Employee performance",
    "category": "Employee behaviors",
    "rho": -0.21,
    "se": 0.02,
    "action": "A little bit actionable",
    "significance": "Significant",
    "definition": "Activities that contribute to the technical core of the organization, often prescribed by an employee's job description."
  },
  {
    "id": 53,
    "name": "Job search",
    "category": "Employee behaviors",
    "rho": 0.4,
    "se": 0.03,
    "action": "Not actionable at all",
    "significance": "Significant",
    "definition": "Behavioral methods to general alternative employment opportunities."
  },
  {
    "id": 54,
    "name": "Lateness",
    "category": "Employee behaviors",
    "rho": 0.14,
    "se": 0.04,
    "action": "Not actionable at all",
    "significance": "Significant",
    "definition": "Arriving to work at a time beyond expected by the employer."
  },
  {
    "id": 55,
    "name": "OCBs",
    "category": "Employee behaviors",
    "rho": -0.1,
    "se": 0.02,
    "action": "Not very actionable",
    "significance": "Significant",
    "definition": "Individual discretionary actions that are not explicitly recognized by an organization's reward system, but that promote organizational effectiveness in the broader psychological and social environment."
  },
  {
    "id": 56,
    "name": "Selection process performance",
    "category": "Employee behaviors",
    "rho": -0.11,
    "se": 0.02,
    "action": "A little bit actionable",
    "significance": "Significant",
    "definition": "How an individual has performed on a given task during the selection process (i.e., on prehire performance tasks or an interview)."
  }
];
