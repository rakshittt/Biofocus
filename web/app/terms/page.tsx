import { LandingNav } from "../../components/LandingNav";
import { LandingFooter } from "../../components/LandingFooter";

export default function Terms() {
    return (
        <div className="min-h-screen bg-white dark:bg-black text-zinc-900 dark:text-white flex flex-col">
            <LandingNav />
            <main className="flex-grow pt-32 pb-12 px-4 sm:px-6 lg:px-8 max-w-3xl mx-auto w-full prose dark:prose-invert">
                <h1 className="text-4xl font-bold mb-8">Terms of Service</h1>
                <p className="lead text-xl text-zinc-600 dark:text-zinc-400 mb-8">
                    Last updated: December 8, 2024
                </p>

                <h2>1. Agreement to Terms</h2>
                <p>
                    By accessing or using the BioFocus application and website, you agree to be bound by these Terms of Service and all applicable laws and regulations. If you do not agree with any of these terms, you are prohibited from using or accessing this site.
                </p>

                <h2>2. Use License</h2>
                <p>
                    Permission is granted to temporarily download one copy of the materials (information or software) on BioFocus's website for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title, and under this license you may not:
                </p>
                <ul>
                    <li>modify or copy the materials;</li>
                    <li>use the materials for any commercial purpose, or for any public display (commercial or non-commercial);</li>
                    <li>attempt to decompile or reverse engineer any software contained on BioFocus's website;</li>
                    <li>remove any copyright or other proprietary notations from the materials; or</li>
                    <li>transfer the materials to another person or "mirror" the materials on any other server.</li>
                </ul>

                <h2>3. Disclaimer</h2>
                <p>
                    The materials on BioFocus's website are provided on an 'as is' basis. BioFocus makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties including, without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property or other violation of rights.
                </p>

                <h2>4. Limitations</h2>
                <p>
                    In no event shall BioFocus or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on BioFocus's website.
                </p>
            </main>
            <LandingFooter />
        </div>
    );
}
