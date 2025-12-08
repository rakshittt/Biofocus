import { LandingNav } from "../../components/LandingNav";
import { LandingFooter } from "../../components/LandingFooter";

export default function Privacy() {
    return (
        <div className="min-h-screen bg-white dark:bg-black text-zinc-900 dark:text-white flex flex-col">
            <LandingNav />
            <main className="flex-grow pt-32 pb-12 px-4 sm:px-6 lg:px-8 max-w-3xl mx-auto w-full prose dark:prose-invert">
                <h1 className="text-4xl font-bold mb-8">Privacy Policy</h1>
                <p className="lead text-xl text-zinc-600 dark:text-zinc-400 mb-8">
                    Last updated: December 8, 2024
                </p>

                <h2>1. Introduction</h2>
                <p>
                    BioFocus ("we", "our", or "us") respects your privacy and is committed to protecting your personal data. This privacy policy will inform you as to how we look after your personal data when you visit our website or use our application.
                </p>

                <h2>2. Data We Collect</h2>
                <p>
                    We may collect, use, store and transfer different kinds of personal data about you which we have grouped together follows:
                </p>
                <ul>
                    <li><strong>Identity Data</strong> includes first name, last name, username or similar identifier.</li>
                    <li><strong>Contact Data</strong> includes email address.</li>
                    <li><strong>Technical Data</strong> includes internet protocol (IP) address, your login data, browser type and version, time zone setting and location.</li>
                    <li><strong>Usage Data</strong> includes information about how you use our website and application (e.g., CO2 levels, location names).</li>
                </ul>

                <h2>3. How We Use Your Data</h2>
                <p>
                    We will only use your personal data when the law allows us to. Most commonly, we will use your personal data in the following circumstances:
                </p>
                <ul>
                    <li>Where we need to perform the contract we are about to enter into or have entered into with you.</li>
                    <li>Where it is necessary for our legitimate interests (or those of a third party) and your interests and fundamental rights do not override those interests.</li>
                </ul>

                <h2>4. Data Security</h2>
                <p>
                    We have put in place appropriate security measures to prevent your personal data from being accidentally lost, used or accessed in an unauthorized way, altered or disclosed.
                </p>
            </main>
            <LandingFooter />
        </div>
    );
}
