import {
    useFadeInUp,
    usePageEntrance,
    useStaggerIn,
} from '../components/animations/useAnimations';

export default function About() {
    const pageRef = usePageEntrance();
    const bioRef = useFadeInUp();
    const skillsRef = useStaggerIn({ stagger: 0.1 });
    const valuesRef = useFadeInUp({ delay: 0.15 });

    const skills = [
        'User Interviews',
        'Survey Design',
        'Usability Testing',
        'Thematic Analysis',
        'Heuristic Evaluation',
        'Affinity Diagramming',
        'Contextual Inquiry',
        'A/B Testing',
        'Card Sorting',
        'SPSS & Qualtrics',
        'Figma & Miro',
        'Research Synthesis',
    ];

    return (
        <div ref={pageRef}>
            <section className="section-spacing">
                <div className="page-container max-w-3xl">
                    {/* Heading */}
                    <div ref={bioRef}>
                        <p className="text-sage-500 font-medium text-sm tracking-widest uppercase mb-4">
                            About Me
                        </p>
                        <h1 className="text-3xl md:text-4xl font-bold mb-8">
                            Researcher, storyteller, advocate for the user.
                        </h1>

                        {/* Bio */}
                        <div className="space-y-5 text-muted leading-relaxed">
                            <p>
                                {"I'm a UX researcher with a background in social science and a deep belief that good research is the foundation of good design. My training spans qualitative and quantitative methods, and I'm drawn to projects where understanding human behavior can drive real, measurable change."}
                            </p>
                            <p>
                                I earned my degree in Psychology with a concentration in
                                Human Factors, where I developed a strong foundation in research
                                methodology, statistics, and ethical research practices. My
                                academic work included projects on campus transportation
                                experiences, intimate partner violence prevention, and digital
                                wellness tools.
                            </p>
                            <p>
                                What excites me most about UX research is the moment an insight
                                clicks&#8212;when messy data tells a clear story, and that story gives
                                a team the confidence to make better decisions. I believe in
                                being rigorous without being rigid, and in making research
                                accessible to every stakeholder.
                            </p>
                        </div>
                    </div>

                    {/* Research Philosophy */}
                    <div ref={valuesRef} className="mt-16">
                        <h2 className="text-xl font-semibold mb-6">Research Philosophy</h2>
                        <div className="grid md:grid-cols-2 gap-6">
                            {[
                                {
                                    title: 'Rigor with empathy',
                                    desc: "Methodological soundness doesn't mean cold detachment. I approach every participant interaction with care and genuine curiosity.",
                                },
                                {
                                    title: 'Transparency in process',
                                    desc: 'I document my reasoning, assumptions, and limitations. Honest research builds trust with stakeholders and produces better outcomes.',
                                },
                                {
                                    title: 'Insight over data',
                                    desc: 'Numbers and quotes are only valuable when they answer a meaningful question. I focus on the "so what" that moves teams forward.',
                                },
                                {
                                    title: 'Inclusive by default',
                                    desc: 'I actively consider who might be excluded from research and design, and I advocate for representation in every study I run.',
                                },
                            ].map((value) => (
                                <div
                                    key={value.title}
                                    className="p-6 rounded-xl bg-white border border-sage-100 shadow-sm"
                                >
                                    <h3 className="font-semibold mb-2 text-dark">
                                        {value.title}
                                    </h3>
                                    <p className="text-sm text-muted leading-relaxed">
                                        {value.desc}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Skills */}
                    <div className="mt-16">
                        <h2 className="text-xl font-semibold mb-6">Skills & Tools</h2>
                        <div ref={skillsRef} className="flex flex-wrap gap-3">
                            {skills.map((skill) => (
                                <span
                                    key={skill}
                                    className="px-4 py-2 text-sm font-medium rounded-full bg-sage-50 text-sage-700 border border-sage-100"
                                >
                                    {skill}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
