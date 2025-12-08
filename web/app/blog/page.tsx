import Link from 'next/link';
import { LandingNav } from '../../components/LandingNav';
import { LandingFooter } from '../../components/LandingFooter';

const POSTS = [
    {
        slug: 'co2-and-cognitive-decline',
        title: 'The Hidden Enemy of Productivity: CO2',
        excerpt: 'New studies show that CO2 levels above 1000ppm can reduce cognitive function by 15%. Are you working in a swamp?',
        date: 'Dec 8, 2025',
        readTime: '5 min read'
    },
    {
        slug: 'science-of-brain-score',
        title: 'How We Calculate Your Brain Score',
        excerpt: 'BioFocus uses a proprietary algorithm combining CO2, PM2.5, and exposure duration to estimate your real-time cognitive capacity.',
        date: 'Dec 7, 2025',
        readTime: '4 min read'
    },
    {
        slug: 'remote-work-air-quality',
        title: 'Why Remote Teams Need Air Quality Standards',
        excerpt: 'Home offices are often poorly ventilated. Here is why forward-thinking companies are sending air monitors to their remote employees.',
        date: 'Dec 5, 2025',
        readTime: '6 min read'
    }
];

export default function BlogIndex() {
    return (
        <div className="min-h-screen bg-white dark:bg-black text-zinc-900 dark:text-white">
            <LandingNav />

            <main className="pt-32 pb-24">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h1 className="text-4xl font-bold mb-4">BioFocus Research</h1>
                        <p className="text-zinc-500 dark:text-zinc-400">The latest science on air quality, health, and peak performance.</p>
                    </div>

                    <div className="grid gap-12">
                        {POSTS.map(post => (
                            <article key={post.slug} className="group cursor-pointer border-b border-zinc-200 dark:border-zinc-800 pb-12 last:border-0">
                                <Link href={`/blog/${post.slug}`}>
                                    <div className="flex flex-col md:flex-row gap-6 items-start">
                                        <div className="flex-1">
                                            <div className="flex items-center gap-3 text-xs text-zinc-500 mb-3">
                                                <span>{post.date}</span>
                                                <span>•</span>
                                                <span>{post.readTime}</span>
                                            </div>
                                            <h2 className="text-2xl font-bold mb-3 group-hover:text-green-600 transition-colors">
                                                {post.title}
                                            </h2>
                                            <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">
                                                {post.excerpt}
                                            </p>
                                            <span className="inline-block mt-4 text-green-600 font-medium text-sm group-hover:translate-x-1 transition-transform">
                                                Read Article →
                                            </span>
                                        </div>
                                    </div>
                                </Link>
                            </article>
                        ))}
                    </div>
                </div>
            </main>

            <LandingFooter />
        </div>
    );
}
