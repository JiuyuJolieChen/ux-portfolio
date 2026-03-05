import projects from '../data/projects';
import CaseStudyCard from '../components/ui/CaseStudyCard';
import {
    useFadeInUp,
    usePageEntrance,
} from '../components/animations/useAnimations';

export default function Home() {
    const pageRef = usePageEntrance();
    const heroRef = useFadeInUp();
    const contactRef = useFadeInUp({ delay: 0.1 });

    return (
        <div ref={pageRef}>
            {/* ── Hero / Bio Section ── */}
            <section className="section-spacing">
                <div className="page-container">
                    <div ref={heroRef} className="flex flex-col-reverse md:flex-row items-center gap-10 md:gap-16">
                        {/* Bio Text */}
                        <div className="max-w-2xl flex-1">
                            <p className="text-sage-500 font-medium text-sm tracking-widest uppercase mb-4">
                                UX Researcher
                            </p>
                            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
                                Turning research into
                                <span className="text-gradient"> meaningful impact</span>
                            </h1>
                            <p className="text-lg text-muted leading-relaxed max-w-xl">
                                I'm an entry-level UX researcher passionate about understanding
                                people and translating insights into design decisions that matter.
                                My work centers on rigorous methodology, ethical practice, and
                                clear storytelling.
                            </p>
                        </div>
                        {/* Profile Picture */}
                        <div className="flex-shrink-0">
                            <div className="relative">
                                <div className="w-56 h-56 md:w-72 md:h-72 rounded-full overflow-hidden ring-4 ring-sage-200 ring-offset-4 ring-offset-cream shadow-lg">
                                    <img
                                        src="/profile.png"
                                        alt="Profile photo"
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                                {/* Decorative dot */}
                                <div className="absolute -bottom-2 -right-2 w-8 h-8 rounded-full bg-sage-400/40" />
                                <div className="absolute -top-3 -left-3 w-5 h-5 rounded-full bg-sage-300/30" />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── Case Study Previews ── */}
            <section className="pb-20">
                <div className="page-container">
                    <div className="mb-10">
                        <h2 className="text-2xl font-semibold">Selected Work</h2>
                        <div className="mt-2 w-12 h-0.5 bg-sage-400 rounded-full" />
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {projects.map((project, i) => (
                            <CaseStudyCard key={project.id} project={project} index={i} />
                        ))}
                    </div>
                </div>
            </section>

            {/* ── Contact Section ── */}
            <section className="section-spacing bg-sage-50/50">
                <div className="page-container">
                    <div ref={contactRef} className="max-w-lg mx-auto text-center">
                        <h2 className="text-2xl md:text-3xl font-semibold mb-4">
                            Let's connect
                        </h2>
                        <p className="text-muted mb-8 leading-relaxed">
                            I'm currently looking for UX research opportunities. If you'd like
                            to chat about research, design, or potential collaborations, I'd
                            love to hear from you.
                        </p>
                        <a
                            href="mailto:hello@example.com"
                            className="inline-flex items-center gap-2 px-8 py-3 bg-sage-500 text-white rounded-full font-medium text-sm hover:bg-sage-600 transition-colors shadow-sm hover:shadow-md"
                        >
                            <svg
                                className="w-4 h-4"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                                strokeWidth={2}
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                                />
                            </svg>
                            Get in touch
                        </a>
                    </div>
                </div>
            </section>
        </div>
    );
}
