"use client";

import Image from "next/image";
import Link from "next/link";
import { LandingNav } from "../components/LandingNav";
import { LandingFooter } from "../components/LandingFooter";
import { VideoPlayer } from "../components/VideoPlayer";
import { motion } from "framer-motion";
import {
  Brain,
  Wind,
  MapPin,
  Zap,
  Shield,
  Activity,
  CheckCircle2,
  ArrowRight,
  Quote
} from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-white dark:bg-black text-zinc-900 dark:text-white selection:bg-green-500 selection:text-white overflow-x-hidden">
      <LandingNav />

      <main>
        {/* Hero Section */}
        <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
          <div className="absolute inset-0 -z-10">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-green-500/20 rounded-full blur-[120px] opacity-50 dark:opacity-20 animate-pulse-slow" />
            <div className="absolute bottom-0 right-0 w-[800px] h-[600px] bg-blue-500/10 rounded-full blur-[100px] opacity-30 dark:opacity-10" />
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-green-50 dark:bg-green-900/30 border border-green-200 dark:border-green-800 text-green-700 dark:text-green-400 text-xs font-medium mb-8"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
              </span>
              v1.0 Now Available for macOS & Windows
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-5xl md:text-7xl font-bold tracking-tight mb-8 leading-tight"
            >
              Master Your <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-emerald-400 dark:from-green-400 dark:to-emerald-300">
                Environment
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-xl text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto mb-12 leading-relaxed"
            >
              The first air quality monitor designed for high-performance work. Track CO2 levels, optimize ventilation, and maintain your flow state with AI-powered insights.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <Link
                href="/download"
                className="group relative w-full sm:w-auto px-8 py-4 rounded-full bg-zinc-900 dark:bg-white text-white dark:text-black font-bold text-lg hover:scale-105 transition-transform shadow-xl shadow-green-500/10 overflow-hidden"
              >
                <span className="relative z-10 flex items-center justify-center gap-2">
                  Download Free
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-green-500 to-emerald-500 opacity-0 group-hover:opacity-10 transition-opacity" />
              </Link>
              <Link
                href="/blog"
                className="w-full sm:w-auto px-8 py-4 rounded-full border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-900 font-medium transition-colors"
              >
                Read the Science
              </Link>
            </motion.div>

            {/* Hero Image Asset (Nano Banana) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="mt-20 relative mx-auto max-w-5xl rounded-2xl overflow-hidden shadow-2xl border border-zinc-200 dark:border-zinc-800"
            >
              <Image
                src="/assets/hero_workspace_biofocus_1765193489936.png"
                alt="BioFocus Workspace"
                width={1920}
                height={1080}
                className="w-full h-auto"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-white dark:from-black via-transparent to-transparent opacity-20" />
            </motion.div>
          </div>
        </section>

        {/* Trusted By Strip */}
        {/* <section className="py-10 border-y border-zinc-100 dark:border-zinc-900 bg-zinc-50/50 dark:bg-zinc-900/20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <p className="text-sm font-semibold text-zinc-500 uppercase tracking-wider mb-6">Trusted by high-performers at</p>
            <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-50 grayscale hover:grayscale-0 transition-all duration-500"> */}
        {/* Simple Text Logos for Trust Strip */}
        {/* <span className="text-xl font-bold text-zinc-800 dark:text-zinc-200">ACME Corp</span>
              <span className="text-xl font-bold text-zinc-800 dark:text-zinc-200">Nebula</span>
              <span className="text-xl font-bold text-zinc-800 dark:text-zinc-200">FlowState</span>
              <span className="text-xl font-bold text-zinc-800 dark:text-zinc-200">Vertex</span>
              <span className="text-xl font-bold text-zinc-800 dark:text-zinc-200">Horizon</span>
            </div>
          </div>
        </section> */}

        {/* Science Section */}
        <section className="py-24 bg-white dark:bg-black relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row items-center gap-16">
              <div className="flex-1">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-900/30 border border-blue-200 dark:border-blue-800 text-blue-700 dark:text-blue-400 text-xs font-medium mb-6">
                  <Activity className="w-4 h-4" />
                  The Invisible Problem
                </div>
                <h2 className="text-3xl md:text-5xl font-bold mb-6 leading-tight">
                  Why you feel tired <br /> at 2:00 PM
                </h2>
                <p className="text-lg text-zinc-600 dark:text-zinc-400 mb-6 leading-relaxed">
                  It's not just lunch. It's <span className="font-bold text-zinc-900 dark:text-white">CO2</span>.
                </p>
                <p className="text-zinc-600 dark:text-zinc-400 mb-8 leading-relaxed">
                  Research from Harvard and Berkeley shows that cognitive function declines by <span className="font-bold text-red-500">50%</span> when CO2 levels double. In modern airtight offices and homes, this happens daily.
                </p>
                <div className="grid grid-cols-2 gap-6">
                  <div className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800">
                    <div className="text-3xl font-bold text-green-500 mb-1">400<span className="text-sm text-zinc-400 font-normal">ppm</span></div>
                    <div className="text-sm font-medium">Outdoors (Ideal)</div>
                  </div>
                  <div className="p-4 rounded-2xl bg-red-50 dark:bg-red-900/20 border border-red-100 dark:border-red-900/50">
                    <div className="text-3xl font-bold text-red-500 mb-1">1400<span className="text-sm text-zinc-400 font-normal">ppm</span></div>
                    <div className="text-sm font-medium">Stuffy Room (Brain Fog)</div>
                  </div>
                </div>
              </div>
              <div className="flex-1 relative">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-purple-500/20 blur-[100px] rounded-full" />
                <div className="relative bg-zinc-50 dark:bg-zinc-900 rounded-3xl p-8 border border-zinc-200 dark:border-zinc-800 shadow-2xl">
                  <h3 className="font-bold text-xl mb-6">Cognitive Impact</h3>
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <span>Basic Activity</span>
                        <span className="text-green-500">95%</span>
                      </div>
                      <div className="h-2 bg-zinc-200 dark:bg-zinc-800 rounded-full overflow-hidden">
                        <div className="h-full w-[95%] bg-green-500 rounded-full" />
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <span>Strategic Thinking</span>
                        <span className="text-yellow-500">70%</span>
                      </div>
                      <div className="h-2 bg-zinc-200 dark:bg-zinc-800 rounded-full overflow-hidden">
                        <div className="h-full w-[70%] bg-yellow-500 rounded-full" />
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <span>Crisis Response</span>
                        <span className="text-red-500">45%</span>
                      </div>
                      <div className="h-2 bg-zinc-200 dark:bg-zinc-800 rounded-full overflow-hidden">
                        <div className="h-full w-[45%] bg-red-500 rounded-full" />
                      </div>
                    </div>
                  </div>
                  <p className="mt-6 text-xs text-zinc-400 text-center">Source: Harvard T.H. Chan School of Public Health</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Bento Grid Features */}
        <section id="features" className="py-32 bg-zinc-50 dark:bg-black">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-20">
              <h2 className="text-3xl md:text-5xl font-bold mb-6">Everything you need to <br />stay in the zone</h2>
              <p className="text-xl text-zinc-500 dark:text-zinc-400 max-w-2xl mx-auto">
                BioFocus runs quietly in the background, providing you with the data you need without the distraction.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[300px]">
              {/* Large Card: Brain Score */}
              <motion.div
                whileHover={{ y: -5 }}
                className="md:col-span-2 row-span-1 bg-white dark:bg-zinc-900 rounded-3xl p-8 border border-zinc-200 dark:border-zinc-800 shadow-sm relative overflow-hidden group"
              >
                <div className="absolute top-0 right-0 w-64 h-64 bg-green-500/10 rounded-full blur-[60px] group-hover:bg-green-500/20 transition-colors" />
                <div className="relative z-10 h-full flex flex-col justify-between">
                  <div>
                    <div className="w-12 h-12 bg-green-100 dark:bg-green-900/50 rounded-2xl flex items-center justify-center mb-6 text-green-600 dark:text-green-400">
                      <Brain className="w-6 h-6" />
                    </div>
                    <h3 className="text-2xl font-bold mb-2">Brain Score™</h3>
                    <p className="text-zinc-500 dark:text-zinc-400 max-w-md">
                      Real-time cognitive fuel gauge. We translate complex air quality metrics into a single, actionable score (0-100%) so you know exactly when to open a window.
                    </p>
                  </div>
                  <div className="flex items-center gap-2 text-green-600 dark:text-green-400 font-medium">
                    <Activity className="w-4 h-4" />
                    <span>Live Analysis</span>
                  </div>
                </div>
              </motion.div>

              {/* Tall Card: Pro Shield */}
              <motion.div
                whileHover={{ y: -5 }}
                className="md:col-span-1 row-span-2 bg-zinc-900 dark:bg-zinc-800 rounded-3xl p-8 border border-zinc-800 shadow-sm relative overflow-hidden text-white group"
              >
                <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-black/50 to-transparent" />
                <div className="relative z-10 h-full flex flex-col">
                  <div className="w-12 h-12 bg-zinc-800 dark:bg-zinc-700 rounded-2xl flex items-center justify-center mb-6">
                    <Shield className="w-6 h-6" />
                  </div>
                  <h3 className="text-2xl font-bold mb-2">Pro Shield</h3>
                  <p className="text-zinc-400 mb-8">
                    Auto-update your Slack & Teams status when you need to step away for fresh air. Protect your deep work time.
                  </p>
                  <div className="mt-auto bg-zinc-800/50 rounded-xl p-4 backdrop-blur-sm border border-zinc-700">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                      <span className="text-xs font-mono text-zinc-400">STATUS UPDATE</span>
                    </div>
                    <p className="text-sm font-medium">"Taking a 5m air break 🌬️"</p>
                  </div>
                </div>
              </motion.div>

              {/* Small Card: Location */}
              <motion.div
                whileHover={{ y: -5 }}
                className="md:col-span-1 bg-white dark:bg-zinc-900 rounded-3xl p-8 border border-zinc-200 dark:border-zinc-800 shadow-sm group"
              >
                <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/50 rounded-2xl flex items-center justify-center mb-6 text-blue-600 dark:text-blue-400">
                  <MapPin className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold mb-2">Location Aware</h3>
                <p className="text-zinc-500 dark:text-zinc-400 text-sm">
                  Track air quality across home, office, and coffee shops.
                </p>
              </motion.div>

              {/* Small Card: Smart Alerts */}
              <motion.div
                whileHover={{ y: -5 }}
                className="md:col-span-1 bg-white dark:bg-zinc-900 rounded-3xl p-8 border border-zinc-200 dark:border-zinc-800 shadow-sm group"
              >
                <div className="w-12 h-12 bg-orange-100 dark:bg-orange-900/50 rounded-2xl flex items-center justify-center mb-6 text-orange-600 dark:text-orange-400">
                  <Zap className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold mb-2">Smart Alerts</h3>
                <p className="text-zinc-500 dark:text-zinc-400 text-sm">
                  Get notified only when it matters. No noise.
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Target Audience Section */}
        <section className="py-24 bg-zinc-50 dark:bg-zinc-900/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold mb-4">Who is BioFocus for?</h2>
              <p className="text-zinc-500 dark:text-zinc-400">Built for those who can't afford a bad day.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  title: "Developers",
                  desc: "Maintain flow state. Debug faster. Reduce cognitive load during complex system architecture.",
                  icon: <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/50 rounded-xl flex items-center justify-center text-blue-600 dark:text-blue-400 mb-4 font-mono">{'</>'}</div>
                },
                {
                  title: "Writers & Creatives",
                  desc: "Break through writer's block. Keep your mind sharp for storytelling and design work.",
                  icon: <div className="w-10 h-10 bg-purple-100 dark:bg-purple-900/50 rounded-xl flex items-center justify-center text-purple-600 dark:text-purple-400 mb-4">✎</div>
                },
                {
                  title: "Remote Leaders",
                  desc: "Stay sharp for back-to-back Zoom calls. Make better decisions in high-stakes meetings.",
                  icon: <div className="w-10 h-10 bg-orange-100 dark:bg-orange-900/50 rounded-xl flex items-center justify-center text-orange-600 dark:text-orange-400 mb-4">⚡</div>
                }
              ].map((item, i) => (
                <motion.div
                  key={i}
                  whileHover={{ y: -5 }}
                  className="bg-white dark:bg-zinc-900 p-8 rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-sm"
                >
                  {item.icon}
                  <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                  <p className="text-zinc-500 dark:text-zinc-400 leading-relaxed">{item.desc}</p>
                </motion.div>
              ))}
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
              </div>

              <div className="flex-1 w-full">
                <VideoPlayer />
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section className="py-32 bg-white dark:bg-black border-t border-zinc-100 dark:border-zinc-900">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-20">
              <h2 className="text-3xl font-bold mb-4">Loved by Remote Workers</h2>
              <p className="text-zinc-500 dark:text-zinc-400">Join thousands who have optimized their workspace.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  quote: "I didn't realize my home office CO2 was hitting 2000ppm every afternoon. BioFocus literally saved my productivity.",
                  author: "Sarah J.",
                  role: "Senior Engineer",
                  image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah"
                },
                {
                  quote: "The Brain Score is a game changer. It's like a fuel gauge for my mind. I know exactly when to take a walk.",
                  author: "Michael C.",
                  role: "Product Designer",
                  image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Michael"
                },
                {
                  quote: "Finally, an app that isn't annoying. It just sits in the menu bar and tells me what I need to know.",
                  author: "David L.",
                  role: "Writer",
                  image: "https://api.dicebear.com/7.x/avataaars/svg?seed=David"
                }
              ].map((testimonial, i) => (
                <motion.div
                  key={i}
                  whileHover={{ y: -5 }}
                  className="bg-zinc-50 dark:bg-zinc-900/50 p-8 rounded-3xl border border-zinc-100 dark:border-zinc-800 relative"
                >
                  <Quote className="w-8 h-8 text-green-500/20 mb-6" />
                  <p className="text-lg text-zinc-700 dark:text-zinc-300 mb-6 leading-relaxed">
                    "{testimonial.quote}"
                  </p>
                  <div className="flex items-center gap-4">
                    <img src={testimonial.image} alt={testimonial.author} className="w-10 h-10 rounded-full bg-zinc-200" />
                    <div>
                      <div className="font-bold text-zinc-900 dark:text-white">{testimonial.author}</div>
                      <div className="text-xs text-zinc-500 uppercase tracking-wide">{testimonial.role}</div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Why BioFocus Section */}
        <section className="py-24 bg-white dark:bg-black">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-zinc-900 dark:bg-zinc-900 rounded-3xl p-8 md:p-16 text-white overflow-hidden relative">
              <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-green-500/10 rounded-full blur-[100px]" />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-16 relative z-10">
                <div>
                  <h2 className="text-3xl md:text-4xl font-bold mb-6">Why choose BioFocus?</h2>
                  <div className="space-y-8">
                    <div className="flex gap-4">
                      <div className="w-12 h-12 bg-zinc-800 rounded-xl flex items-center justify-center flex-shrink-0">
                        <Shield className="w-6 h-6 text-green-400" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold mb-2">Privacy First</h3>
                        <p className="text-zinc-400">Your data stays on your device. We don't sell your location or health metrics. Ever.</p>
                      </div>
                    </div>
                    <div className="flex gap-4">
                      <div className="w-12 h-12 bg-zinc-800 rounded-xl flex items-center justify-center flex-shrink-0">
                        <Zap className="w-6 h-6 text-yellow-400" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold mb-2">Native Performance</h3>
                        <p className="text-zinc-400">Written in Rust and React. Lightweight (15MB), fast, and battery efficient.</p>
                      </div>
                    </div>
                    <div className="flex gap-4">
                      <div className="w-12 h-12 bg-zinc-800 rounded-xl flex items-center justify-center flex-shrink-0">
                        <CheckCircle2 className="w-6 h-6 text-blue-400" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold mb-2">Set and Forget</h3>
                        <p className="text-zinc-400">Runs in your menu bar. Alerts you only when necessary. No distraction.</p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-center">
                  <div className="relative">
                    <div className="absolute inset-0 bg-green-500/20 blur-[60px] rounded-full" />
                    <Image
                      src="/assets/app_dashboard_demo_1765193507089.png"
                      alt="BioFocus Interface"
                      width={500}
                      height={400}
                      className="relative rounded-xl border border-zinc-700 shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-500"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-32">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-zinc-900 dark:bg-zinc-800 rounded-[3rem] p-12 md:p-24 text-center relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-96 h-96 bg-green-500/20 rounded-full blur-[100px] group-hover:bg-green-500/30 transition-colors duration-1000" />
              <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-500/20 rounded-full blur-[100px] group-hover:bg-blue-500/30 transition-colors duration-1000" />

              <h2 className="text-4xl md:text-6xl font-bold text-white mb-8 relative z-10 tracking-tight">
                Ready to optimize <br />your workflow?
              </h2>
              <p className="text-zinc-400 text-xl mb-12 max-w-2xl mx-auto relative z-10">
                Join thousands of developers and designers who use BioFocus to maintain peak cognitive performance.
              </p>
              <Link
                href="/download"
                className="inline-flex items-center gap-2 px-10 py-5 rounded-full bg-green-500 text-white font-bold text-xl hover:bg-green-400 transition-all hover:scale-105 shadow-2xl shadow-green-500/25 relative z-10"
              >
                Get BioFocus Free
                <ArrowRight className="w-5 h-5" />
              </Link>
              <p className="mt-6 text-sm text-zinc-500 relative z-10">
                No credit card required • macOS & Windows
              </p>
            </div>
          </div>
        </section>
      </main>

      <LandingFooter />
    </div>
  );
}
