import { LandingNav } from '../../../components/LandingNav';
import { LandingFooter } from '../../../components/LandingFooter';

export default async function BlogPost({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    return (
        <div className="min-h-screen bg-white dark:bg-black text-zinc-900 dark:text-white">
            <LandingNav />

            <main className="pt-32 pb-24">
                <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 prose dark:prose-invert lg:prose-lg">
                    <span className="text-green-600 font-bold tracking-wider text-sm uppercase">Research Study</span>
                    <h1 className="mt-4 mb-8 text-4xl md:text-5xl font-bold leading-tight">
                        The Hidden Enemy of Productivity: CO2
                    </h1>

                    <div className="flex items-center gap-4 mb-12 border-b border-zinc-200 dark:border-zinc-800 pb-8">
                        <div className="w-10 h-10 rounded-full bg-zinc-200 dark:bg-zinc-800" />
                        <div>
                            <div className="font-bold">Dr. Sarah Chen</div>
                            <div className="text-sm text-zinc-500">Chief Science Officer</div>
                        </div>
                    </div>

                    <p className="lead text-xl text-zinc-600 dark:text-zinc-400 mb-8">
                        We often blame our afternoon slump on a heavy lunch or lack of caffeine. But new research suggests a different culprit: the air we breathe.
                    </p>

                    <h2>The 1000ppm Threshold</h2>
                    <p>
                        Carbon dioxide (CO2) is a natural byproduct of respiration. In a well-ventilated outdoor space, levels sit around 420ppm. However, in a closed room—like your home office—levels can spike to 1500ppm or higher within just two hours.
                    </p>
                    <p>
                        A landmark study by the Harvard T.H. Chan School of Public Health found that cognitive function scores were <strong>15% lower</strong> at 950ppm and <strong>50% lower</strong> at 1400ppm compared to well-ventilated conditions (~550ppm).
                    </p>

                    <h2>How BioFocus Helps</h2>
                    <p>
                        This is why we built the <strong>Brain Score</strong>. Instead of giving you raw numbers, we calculate the impact on your cognition. When your Brain Score drops below 60%, it's not just a number—it's a signal that your ability to strategize, focus, and create is compromised.
                    </p>

                    <div className="bg-green-50 dark:bg-green-900/20 border-l-4 border-green-500 p-6 my-8 not-prose">
                        <h3 className="text-lg font-bold text-green-800 dark:text-green-400 mb-2">Key Takeaway</h3>
                        <p className="text-green-700 dark:text-green-300">
                            Ventilating your room for just 5 minutes every hour can maintain CO2 levels below 800ppm, keeping your cognitive performance at near-optimal levels throughout the day.
                        </p>
                    </div>

                    <h2>Conclusion</h2>
                    <p>
                        Air quality is the invisible foundation of productivity. By monitoring it, you stop fighting your biology and start working with it.
                    </p>
                </article>
            </main>

            <LandingFooter />
        </div>
    );
}
