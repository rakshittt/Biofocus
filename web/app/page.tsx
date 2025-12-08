import Image from "next/image";
import Link from "next/link";
import { LandingNav } from "../components/LandingNav";
import { LandingFooter } from "../components/LandingFooter";
import { VideoPlayer } from "../components/VideoPlayer";

export default function Home() {
  return (
    <div className="min-h-screen bg-white dark:bg-black text-zinc-900 dark:text-white selection:bg-green-500 selection:text-white">
      <LandingNav />

      <main>
        {/* Hero Section */}
        <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
          <div className="absolute inset-0 -z-10">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-green-500/20 rounded-full blur-[120px] opacity-50 dark:opacity-20" />
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-green-50 dark:bg-green-900/30 border border-green-200 dark:border-green-800 text-green-700 dark:text-green-400 text-xs font-medium mb-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
              </span>
              v1.0 Now Available for macOS & Windows
            </div>

            <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-8 animate-in fade-in slide-in-from-bottom-6 duration-700 delay-100">
              Master Your <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-emerald-400 dark:from-green-400 dark:to-emerald-300">
                Environment
              </span>
            </h1>

            <p className="text-xl text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto mb-12 leading-relaxed animate-in fade-in slide-in-from-bottom-8 duration-700 delay-200">
              The first air quality monitor designed for high-performance work. Track CO2 levels, optimize ventilation, and maintain your flow state with AI-powered insights.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-in fade-in slide-in-from-bottom-10 duration-700 delay-300">
              <Link
                href="/download"
                className="w-full sm:w-auto px-8 py-4 rounded-full bg-zinc-900 dark:bg-white text-white dark:text-black font-bold text-lg hover:scale-105 transition-transform shadow-xl shadow-green-500/10"
              >
                Download for Mac & Windows
              </Link>
              <Link
                href="/blog"
                className="w-full sm:w-auto px-8 py-4 rounded-full border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-900 font-medium transition-colors"
              >
                Read the Science
              </Link>
            </div>

            {/* Hero Image Asset (Nano Banana) */}
            <div className="mt-20 relative mx-auto max-w-5xl rounded-2xl overflow-hidden shadow-2xl border border-zinc-200 dark:border-zinc-800 animate-in fade-in zoom-in duration-1000 delay-500">
              <Image
                src="/assets/hero_workspace_biofocus_1765193489936.png"
                alt="BioFocus Workspace"
                width={1920}
                height={1080}
                className="w-full h-auto"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-white dark:from-black via-transparent to-transparent opacity-20" />
            </div>
          </div>
        </section>

        {/* Marketing Video Section */}
        <section className="py-24 bg-black text-white overflow-hidden relative">
          <div className="absolute inset-0 opacity-30">
            <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-green-900/40 via-black to-black" />
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="flex flex-col md:flex-row items-center gap-12">
              <div className="flex-1">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-green-900/50 border border-green-800 text-green-400 text-xs font-medium mb-6">
                  <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                  Watch the Film
                </div>
                <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
                  Designed for the <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-300">
                    Modern Workforce
                  </span>
                </h2>
                <p className="text-zinc-400 text-lg mb-8 leading-relaxed max-w-xl">
                  See how BioFocus transforms chaotic open offices and stifling home setups into havens of productivity.
                </p>
                <button className="flex items-center gap-3 text-white font-bold hover:text-green-400 transition-colors group">
                  <div className="w-12 h-12 rounded-full bg-white text-black flex items-center justify-center group-hover:scale-110 transition-transform">
                    <svg className="w-5 h-5 ml-1" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>
                  </div>
                  <span>Play Success Story (2:14)</span>
                </button>
              </div>

              <div className="flex-1 w-full">
                <VideoPlayer />
              </div>
            </div>
          </div>
        </section>

        {/* Demo Section (User Demo) */}
        <section id="demo" className="py-24 bg-zinc-50 dark:bg-zinc-900/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold mb-4">See it in action</h2>
              <p className="text-zinc-500 dark:text-zinc-400">Designed to be unobtrusive yet powerful.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div className="space-y-8">
                <div className="bg-white dark:bg-zinc-900 p-6 rounded-xl shadow-sm border border-zinc-200 dark:border-zinc-800">
                  <h3 className="font-bold text-lg mb-2">Real-time Menu Bar Stats</h3>
                  <p className="text-sm text-zinc-500">Always visible, never distracting. Check your Brain Score at a glance.</p>
                </div>
                <div className="bg-white dark:bg-zinc-900 p-6 rounded-xl shadow-sm border border-zinc-200 dark:border-zinc-800">
                  <h3 className="font-bold text-lg mb-2">Smart Notifications</h3>
                  <p className="text-sm text-zinc-500">Get alerted only when it matters—when your cognitive function is at risk.</p>
                </div>
              </div>

              <div className="relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-green-600 to-blue-600 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
                <div className="relative rounded-2xl overflow-hidden border border-zinc-200 dark:border-zinc-800 shadow-2xl">
                  <Image
                    src="/assets/app_dashboard_demo_1765193507089.png"
                    alt="BioFocus Dashboard"
                    width={1024}
                    height={768}
                    className="w-full h-auto"
                  />
                </div>
                {/* Floating Notification Asset */}
                <div className="absolute -bottom-10 -left-10 w-2/3 rounded-lg shadow-2xl border border-zinc-200 dark:border-zinc-700 overflow-hidden animate-bounce-subtle">
                  <Image
                    src="/assets/alert_demo_notification_1765193522600.png"
                    alt="BioFocus Alert"
                    width={800}
                    height={200}
                    className="w-full h-auto"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Grid */}
        <section id="features" className="py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold mb-4">Everything you need to stay focused</h2>
              <p className="text-zinc-500 dark:text-zinc-400">Powerful tools to monitor and optimize your workspace.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  icon: "🧠",
                  title: "Brain Score",
                  desc: "Real-time cognitive fuel gauge. Know exactly when high CO2 is impacting your ability to think."
                },
                {
                  icon: "🛡️",
                  title: "Pro Shield",
                  desc: "Auto-update your Slack & Teams status when you need to step away for fresh air."
                },
                {
                  icon: "📍",
                  title: "Location Aware",
                  desc: "Track air quality across multiple locations. Save your favorite spots for quick access."
                }
              ].map((feature, i) => (
                <div key={i} className="bg-white dark:bg-zinc-900 p-8 rounded-2xl border border-zinc-200 dark:border-zinc-800 hover:border-green-500/50 transition-colors shadow-sm">
                  <div className="text-4xl mb-6">{feature.icon}</div>
                  <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                  <p className="text-zinc-500 dark:text-zinc-400 leading-relaxed">
                    {feature.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-zinc-900 dark:bg-zinc-800 rounded-3xl p-12 md:p-20 text-center relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-green-500/20 rounded-full blur-[80px]" />
              <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-500/20 rounded-full blur-[80px]" />

              <h2 className="text-3xl md:text-5xl font-bold text-white mb-8 relative z-10">
                Ready to optimize your workflow?
              </h2>
              <p className="text-zinc-400 text-lg mb-10 max-w-2xl mx-auto relative z-10">
                Join thousands of developers and designers who use BioFocus to maintain peak cognitive performance.
              </p>
              <Link
                href="/download"
                className="inline-block px-8 py-4 rounded-full bg-green-500 text-white font-bold text-lg hover:bg-green-400 transition-colors shadow-lg shadow-green-500/25 relative z-10"
              >
                Get BioFocus Free
              </Link>
            </div>
          </div>
        </section>
      </main>

      <LandingFooter />
    </div>
  );
}
