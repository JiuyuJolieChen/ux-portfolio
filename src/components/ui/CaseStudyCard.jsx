import { Link } from 'react-router-dom';
import { useFadeInUp } from '../animations/useAnimations';

export default function CaseStudyCard({ project, index }) {
    const ref = useFadeInUp({ delay: index * 0.12 });

    return (
        <Link
            ref={ref}
            to={`/case-study/${project.id}`}
            className="group block rounded-2xl overflow-hidden bg-white shadow-sm hover:shadow-lg transition-all duration-500 hover:-translate-y-1"
        >
            {/* Color Banner */}
            <div
                className="h-48 md:h-56 relative overflow-hidden"
                style={{ backgroundColor: project.color + '18' }}
            >
                <div className="absolute inset-0 flex items-center justify-center">
                    <div
                        className="w-20 h-20 rounded-full opacity-30 group-hover:scale-110 transition-transform duration-700"
                        style={{ backgroundColor: project.color }}
                    />
                </div>
                {/* Decorative dots */}
                <div className="absolute top-4 right-4 flex gap-1.5">
                    <div className="w-2 h-2 rounded-full bg-sage-300/40" />
                    <div className="w-2 h-2 rounded-full bg-sage-300/30" />
                    <div className="w-2 h-2 rounded-full bg-sage-300/20" />
                </div>
            </div>

            {/* Content */}
            <div className="p-6 md:p-8">
                <h3 className="text-xl font-semibold mb-2 group-hover:text-sage-600 transition-colors">
                    {project.title}
                </h3>
                <p className="text-muted text-sm leading-relaxed mb-4">
                    {project.subtitle}
                </p>
                <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                        <span
                            key={tag}
                            className="text-xs font-medium px-3 py-1 rounded-full bg-sage-50 text-sage-700"
                        >
                            {tag}
                        </span>
                    ))}
                </div>

                {/* Arrow */}
                <div className="mt-6 flex items-center gap-2 text-sm font-medium text-sage-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    View case study
                    <svg
                        className="w-4 h-4 group-hover:translate-x-1 transition-transform"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2}
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M17 8l4 4m0 0l-4 4m4-4H3"
                        />
                    </svg>
                </div>
            </div>
        </Link>
    );
}
