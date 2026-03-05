import { useParams, Link } from 'react-router-dom';
import projects from '../data/projects';
import {
    useFadeInUp,
    usePageEntrance,
} from '../components/animations/useAnimations';

const sectionConfig = [
    { key: 'context', label: 'Context' },
    { key: 'coreObjectives', label: 'Core Objectives' },
    { key: 'methodology', label: 'Methodology' },
    { key: 'findings', label: 'Findings' },
    { key: 'impact', label: 'Impact' },
    { key: 'limitations', label: 'Limitations' },
];

function Section({ label, children }) {
    const ref = useFadeInUp();
    return (
        <div ref={ref} className="mb-14">
            <h2 className="text-lg font-semibold text-dark mb-4 flex items-center gap-3">
                <span className="w-8 h-0.5 bg-sage-400 rounded-full" />
                {label}
            </h2>
            {children}
        </div>
    );
}

export default function CaseStudy() {
    const { slug } = useParams();
    const pageRef = usePageEntrance();
    const heroRef = useFadeInUp();
    const project = projects.find((p) => p.id === slug);

    if (!project) {
        return (
            <div className="page-container section-spacing text-center">
                <h1 className="text-2xl font-semibold mb-4">Case study not found</h1>
                <Link to="/" className="text-sage-500 link-underline font-medium">
                    ← Back to work
                </Link>
            </div>
        );
    }

    return (
        <div ref={pageRef}>
            {/* Hero */}
            <section
                className="section-spacing"
                style={{ backgroundColor: project.color + '0d' }}
            >
                <div className="page-container max-w-3xl">
                    <div ref={heroRef}>
                        <Link
                            to="/"
                            className="inline-flex items-center gap-2 text-sm text-muted hover:text-dark transition-colors mb-8"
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
                                    d="M10 19l-7-7m0 0l7-7m-7 7h18"
                                />
                            </svg>
                            Back to work
                        </Link>
                        <div className="flex flex-wrap gap-2 mb-4">
                            {project.tags.map((tag) => (
                                <span
                                    key={tag}
                                    className="text-xs font-medium px-3 py-1 rounded-full bg-white/70 text-sage-700"
                                >
                                    {tag}
                                </span>
                            ))}
                        </div>
                        <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
                            {project.title}
                        </h1>
                        <p className="text-lg text-muted leading-relaxed">
                            {project.subtitle}
                        </p>
                    </div>
                </div>
            </section>

            {/* Content */}
            <section className="section-spacing">
                <div className="page-container max-w-3xl">
                    {sectionConfig.map(({ key, label }) => {
                        const content = project[key];
                        if (!content) return null;

                        return (
                            <Section key={key} label={label}>
                                {Array.isArray(content) ? (
                                    <ul className="space-y-3">
                                        {content.map((item, i) => (
                                            <li
                                                key={i}
                                                className="flex items-start gap-3 text-muted leading-relaxed"
                                            >
                                                <span
                                                    className="w-1.5 h-1.5 rounded-full mt-2.5 flex-shrink-0"
                                                    style={{ backgroundColor: project.color }}
                                                />
                                                {item}
                                            </li>
                                        ))}
                                    </ul>
                                ) : (
                                    <p className="text-muted leading-relaxed">{content}</p>
                                )}
                            </Section>
                        );
                    })}

                    {/* Navigation between case studies */}
                    <div className="mt-20 pt-10 border-t border-sage-100">
                        <div className="flex justify-between items-center">
                            {(() => {
                                const idx = projects.findIndex((p) => p.id === slug);
                                const prev = idx > 0 ? projects[idx - 1] : null;
                                const next =
                                    idx < projects.length - 1 ? projects[idx + 1] : null;

                                return (
                                    <>
                                        {prev ? (
                                            <Link
                                                to={`/case-study/${prev.id}`}
                                                className="group text-left"
                                            >
                                                <p className="text-xs text-muted mb-1">
                                                    ← Previous
                                                </p>
                                                <p className="text-sm font-medium text-dark group-hover:text-sage-600 transition-colors">
                                                    {prev.title}
                                                </p>
                                            </Link>
                                        ) : (
                                            <div />
                                        )}
                                        {next ? (
                                            <Link
                                                to={`/case-study/${next.id}`}
                                                className="group text-right"
                                            >
                                                <p className="text-xs text-muted mb-1">
                                                    Next →
                                                </p>
                                                <p className="text-sm font-medium text-dark group-hover:text-sage-600 transition-colors">
                                                    {next.title}
                                                </p>
                                            </Link>
                                        ) : (
                                            <div />
                                        )}
                                    </>
                                );
                            })()}
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
