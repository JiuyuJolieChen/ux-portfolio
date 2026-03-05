const projects = [
    {
        id: 'shuttle-service',
        title: 'Shuttle Service Optimization',
        subtitle: 'Improving campus transportation through user-centered research',
        tags: ['User Research', 'Survey Design', 'Data Analysis'],
        thumbnail: null,
        color: '#84B59F',
        context:
            'The university shuttle service received consistent complaints about unreliable schedules and overcrowded vehicles. Students reported missing classes due to unpredictable arrival times, while the transportation department lacked actionable data to optimize routes and frequency.',
        coreObjectives: [
            'Identify the primary pain points in the current shuttle experience',
            'Quantify ridership patterns and peak demand periods',
            'Develop data-driven recommendations for schedule optimization',
            'Measure student satisfaction before and after proposed changes',
        ],
        methodology:
            'I employed a mixed-methods approach combining quantitative surveys (n=342) with qualitative semi-structured interviews (n=18). Survey data was analyzed using descriptive statistics and cross-tabulation, while interview transcripts underwent thematic analysis using an inductive coding framework. I also conducted contextual inquiry at high-traffic shuttle stops during peak hours to observe rider behavior firsthand.',
        findings:
            "Three key themes emerged: (1) Schedule unpredictability was the top frustration, cited by 78% of respondents\u2014students could not plan around shuttle arrivals. (2) Overcrowding during the 8\u20139 AM window led 34% of riders to seek alternative transportation. (3) The existing mobile app lacked real-time tracking, which compounded the perception of unreliability. Interview participants consistently described a \"trust deficit\" with the shuttle system, using phrases like \"I just assume it won't come.\"",
        impact:
            'Recommendations were presented to the transportation advisory board and led to a pilot program that increased shuttle frequency by 20% during peak hours. A follow-up survey (n=186) showed a 31% improvement in satisfaction scores. The findings also informed the specification for a real-time GPS tracking feature in the campus transit app.',
        limitations: null,
    },
    {
        id: 'ipv-cause-exploration',
        title: 'IPV Cause Exploration',
        subtitle: 'Understanding contributing factors through qualitative research',
        tags: ['Qualitative Research', 'Thematic Analysis', 'Sensitive Topics'],
        thumbnail: null,
        color: '#7BA6C4',
        context:
            'Intimate partner violence (IPV) remains a critical public health issue, yet prevention programs often rely on surface-level risk factor models. This research project aimed to explore deeper structural and relational contributors to IPV by centering the voices of survivors and practitioners, producing richer contextual understanding to inform intervention design.',
        coreObjectives: [
            'Explore how survivors and practitioners conceptualize the causes of IPV',
            'Identify systemic and relational factors that existing models underrepresent',
            'Generate themes that can inform more nuanced prevention frameworks',
            'Ensure ethical, trauma-informed research practices throughout',
        ],
        methodology:
            'I conducted in-depth, semi-structured interviews with 12 IPV survivors and 8 practitioners (counselors, social workers, and shelter staff). Interviews were conducted in partnership with a local advocacy organization that provided participant referrals and safety planning. All protocols were IRB-approved with enhanced protections. Transcripts were analyzed using reflexive thematic analysis (Braun & Clarke, 2019), with two rounds of coding and peer debriefing to strengthen trustworthiness.',
        findings:
            "Four overarching themes emerged: (1) Economic entrapment\u2014financial dependence was described not just as a barrier to leaving but as a tool of control. (2) Normalization through social networks\u2014several participants described family or community environments where controlling behavior was modeled and implicitly sanctioned. (3) Institutional gaps\u2014survivors reported that interactions with law enforcement and healthcare providers often felt re-traumatizing rather than protective. (4) Identity erosion\u2014a gradual process where abusive dynamics reduced the survivor's sense of self-efficacy, making it harder to recognize the situation as abusive.",
        impact: null,
        limitations:
            'The sample was limited to English-speaking survivors connected to a single advocacy organization, which may not represent the experiences of more isolated individuals or those in marginalized communities with less access to services. Future research should incorporate more diverse recruitment strategies and consider longitudinal designs to capture how causal perceptions evolve over time.',
    },
    {
        id: 'digital-wellness-app',
        title: 'Digital Wellness App Evaluation',
        subtitle: 'Evaluating usability and engagement in a mental health tool',
        tags: ['Usability Testing', 'Heuristic Evaluation', 'Health Tech'],
        thumbnail: null,
        color: '#B59484',
        context:
            'A startup developing a digital wellness application for college students needed to understand why engagement dropped significantly after the first week of use. The app offered guided journaling, mood tracking, and mindfulness exercises, but retention data showed that over 60% of users became inactive within 10 days.',
        coreObjectives: [
            "Evaluate the app's usability across core features",
            'Identify friction points contributing to early drop-off',
            'Assess whether content and interactions met user expectations',
            'Provide actionable design recommendations to improve retention',
        ],
        methodology:
            "I conducted moderated usability tests with 10 participants (college students aged 18\u201324), using a think-aloud protocol as they completed key tasks: onboarding, logging a mood entry, starting a journaling prompt, and navigating to weekly insights. I supplemented this with a heuristic evaluation against Nielsen's 10 usability heuristics and a brief post-test questionnaire (SUS). Sessions were recorded and analyzed for task completion rates, error patterns, and qualitative friction themes.",
        findings:
            'Usability testing revealed three critical issues: (1) Onboarding overload\u2014the 7-screen onboarding flow caused 6 of 10 participants to disengage before reaching the main dashboard. (2) Journaling prompts felt generic\u2014participants described them as "not personal enough" and expressed a desire for prompts that adapted to their mood history. (3) The weekly insights feature was buried three levels deep in navigation; 8 of 10 participants could not locate it without assistance. SUS scores averaged 58 (below the acceptable threshold of 68), with navigation and learnability as the weakest dimensions.',
        impact:
            'Findings were delivered in a prioritized recommendation report to the product team. High-priority fixes included condensing onboarding to 3 screens, surfacing weekly insights on the home screen, and introducing adaptive journaling prompts. The team implemented the onboarding redesign in their next sprint, and A/B testing showed a 22% improvement in day-7 retention.',
        limitations:
            'Testing was conducted on a single platform (iOS) and with participants from one university. The findings may not generalize to Android users or non-student populations. Additionally, the study focused on usability rather than therapeutic efficacy\u2014improved engagement does not necessarily equate to improved well-being outcomes.',
    },
];

export default projects;
