'use client';

import React from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  BookOpen, 
  FileText, 
  Sparkles, 
  Search, 
  Quote as QuoteIcon, 
  BarChart2, 
  ShieldCheck,
  Zap,
  CheckCircle2,
  HelpCircle,
  ChevronDown as ChevronDownIcon
} from 'lucide-react';
import AdSlot from '@/components/AdSlot';

const tools = [
  {
    name: 'Word Counter',
    description: 'Count words, characters, and estimate reading time in real-time.',
    icon: <FileText className="text-gold" />,
    href: '/word-counter',
  },
  {
    name: 'Book Summary Generator',
    description: 'Get AI-powered summaries of any book by title and author.',
    icon: <Sparkles className="text-gold" />,
    href: '/book-summary',
  },
  {
    name: 'Genre Detector',
    description: 'Identify the genre of any book from its description automatically.',
    icon: <Search className="text-gold" />,
    href: '/genre-detector',
  },
  {
    name: 'Quote Generator',
    description: 'Generate beautiful, relevant book quotes for any mood or topic.',
    icon: <QuoteIcon className="text-gold" />,
    href: '/quote-generator',
  },
  {
    name: 'Reading Tracker',
    description: 'Track your personal reading goals and visualize your progress.',
    icon: <BarChart2 className="text-gold" />,
    href: '/reading-tracker',
  },
  {
    name: 'Plagiarism Checker',
    description: 'Quickly compare two texts for similarities and common phrases.',
    icon: <ShieldCheck className="text-gold" />,
    href: '/plagiarism-checker',
  },
  {
    name: 'Book Name Generator',
    description: 'AI-generated creative titles for your next bestseller.',
    icon: <Zap className="text-gold" />,
    href: '/book-name-generator',
  },
];

const faqs = [
  {
    q: "Are all tools free to use?",
    a: "Yes, all tools on BookBoss are 100% free to use. Our mission is to support the reading and writing community without barriers."
  },
  {
    q: "Do I need to create an account?",
    a: "No registration is required. You can start using any of our tools immediately without giving away your personal email."
  },
  {
    q: "Is my text data safe?",
    a: "Absolutely. We don&apos;t store any text you enter in our word counter, plagiarism checker, or generators. Your privacy is our priority."
  },
  {
    q: "Which tools use AI?",
    a: "Our Book Summary Generator, Quote Generator, Genre Detector, and Book Name Generator are all powered by advanced Gemini AI."
  },
  {
    q: "Can students use this for homework?",
    a: "Yes! Students find our word counter and summary tools particularly helpful for essays and literature studies."
  }
];

export default function Home() {
  return (
    <div>
      {/* JSON-LD Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebSite",
            "name": "BookBoss",
            "url": "https://bookboss.in/",
            "potentialAction": {
              "@type": "SearchAction",
              "target": "https://bookboss.in/search?q={search_term_string}",
              "query-input": "required name=search_term_string"
            }
          }),
        }}
      />

      {/* Hero Section */}
      <section className="relative overflow-hidden hero-gradient text-white pt-16 pb-20 px-8">
        <div className="max-w-7xl mx-auto relative z-10 text-left">
          <nav className="flex text-xs text-white/60 mb-6 items-center space-x-2">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <span>/</span>
            <span className="text-gold">Dashboard</span>
          </nav>
          
          <div className="max-w-4xl">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-5xl md:text-6xl font-bold font-serif mb-4 leading-tight"
            >
              Your Ultimate Book Companion
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-lg md:text-xl text-white/80 max-w-2xl mb-8"
            >
              Free AI-powered tools for readers, writers, and students. Summarize, detect, and track with ease.
            </motion.p>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Link href="#tools" className="btn-primary flex items-center justify-center">Explore All Tools →</Link>
              <Link href="/book-summary" className="btn-outline flex items-center justify-center">Try Book Summarizer</Link>
            </motion.div>
          </div>
        </div>
        
        {/* Decorative shape */}
        <div className="absolute right-[-50px] bottom-[-40px] opacity-10 text-[280px] pointer-events-none select-none">
          📖
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4">
        <div className="bg-white w-full flex justify-center py-4">
          <div className="ad-placeholder w-full max-w-[728px] h-16">AD SLOT: TOP LEADERBOARD</div>
        </div>
      </div>

      {/* Main Tools Section */}
      <section id="tools" className="py-20 bg-gray-50/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between mb-12 gap-6">
            <div className="text-center md:text-left">
              <h2 className="text-3xl md:text-4xl font-bold font-serif text-navy">Our Free Tools</h2>
              <p className="text-gray-500 text-sm mt-1">Specialized assistance for every step of your literary journey.</p>
            </div>
            <div className="flex space-x-6 text-xs font-semibold text-gray-500 bg-white p-3 rounded-full shadow-sm border border-gray-100">
              <span className="flex items-center"><span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span> 100% Free</span>
              <span className="flex items-center"><span className="w-2 h-2 bg-purple-500 rounded-full mr-2"></span> AI Powered</span>
              <span className="flex items-center"><span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span> No Login</span>
            </div>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {tools.map((tool) => (
              <Link key={tool.name} href={tool.href} className="tool-card flex flex-col items-start h-full group">
                <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
                  {/* Map icons back to emojis for the "Professional Polish" look or keep Lucide */}
                  {tool.name === 'Word Counter' && '📏'}
                  {tool.name === 'Book Summary Generator' && '✍️'}
                  {tool.name === 'Genre Detector' && '🔍'}
                  {tool.name === 'Quote Generator' && '✨'}
                  {tool.name === 'Reading Tracker' && '📊'}
                  {tool.name === 'Plagiarism Checker' && '📝'}
                  {tool.name === 'Book Name Generator' && 'Zap' === tool.icon.type.name ? '⚡' : '🏷️'}
                </div>
                <h3 className="text-xl font-bold mb-2 text-navy">{tool.name}</h3>
                <p className="text-gray-500 text-xs leading-relaxed mb-6 flex-grow">{tool.description}</p>
                <span className="text-gold font-bold text-xs uppercase tracking-wider group-hover:underline">
                  Use Tool →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-offwhite">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-navy text-gold rounded-full mb-6">
                <CheckCircle2 size={32} />
              </div>
              <h4 className="text-xl font-bold mb-3">100% Free</h4>
              <p className="text-gray-600">No subscriptions, no hidden costs. All our features are completely free for everyone.</p>
            </div>
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-navy text-gold rounded-full mb-6">
                <Sparkles size={32} />
              </div>
              <h4 className="text-xl font-bold mb-3">AI Powered</h4>
              <p className="text-gray-600">Utilizing state-of-the-art Gemini AI to provide you with the smartest analysis and generation.</p>
            </div>
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-navy text-gold rounded-full mb-6">
                <BookOpen size={32} />
              </div>
              <h4 className="text-xl font-bold mb-3">No Registration</h4>
              <p className="text-gray-600">Privacy first. Start using tools immediately without needing to create an account or login.</p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-24 bg-navy text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">How It Works</h2>
            <p className="text-gray-400">Simplifying your literary tasks in three easy steps.</p>
          </div>
          <div className="flex flex-col md:flex-row justify-center items-center gap-12 max-w-4xl mx-auto">
            <div className="flex-1 text-center">
              <div className="text-5xl font-bold text-gold opacity-30 mb-4">01</div>
              <h4 className="text-xl font-bold mb-2">Choose Tool</h4>
              <p className="text-gray-400">Select the specific book tool you need from our collection.</p>
            </div>
            <div className="hidden md:block w-12 h-0.5 bg-gold/20"></div>
            <div className="flex-1 text-center">
              <div className="text-5xl font-bold text-gold opacity-30 mb-4">02</div>
              <h4 className="text-xl font-bold mb-2">Enter Text</h4>
              <p className="text-gray-400">Input your book title, description, or text for analysis.</p>
            </div>
            <div className="hidden md:block w-12 h-0.5 bg-gold/20"></div>
            <div className="flex-1 text-center">
              <div className="text-5xl font-bold text-gold opacity-30 mb-4">03</div>
              <h4 className="text-xl font-bold mb-2">Get Results</h4>
              <p className="text-gray-400">Get your AI-generated response or analysis instantly.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Blog Teaser Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 tracking-tight">Reading Tips & Writing Guides</h2>
            <div className="w-20 h-1 bg-gold mx-auto"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <article className="border border-gray-100 rounded-xl overflow-hidden hover:shadow-lg transition-shadow">
              <div className="h-48 bg-gray-200"></div>
              <div className="p-6">
                <p className="text-gold text-xs font-bold uppercase mb-2">Reading</p>
                <h3 className="text-xl font-bold mb-3">10 Tips to Read More Books in 2025</h3>
                <p className="text-gray-600 text-sm mb-6">Discover proven strategies to clear your TBR pile and cultivate a consistent reading habit.</p>
                <div className="flex justify-between items-center text-xs text-gray-400">
                  <span>May 10, 2026</span>
                  <a href="#" className="font-bold text-navy hover:text-gold">Read More →</a>
                </div>
              </div>
            </article>
            <article className="border border-gray-100 rounded-xl overflow-hidden hover:shadow-lg transition-shadow">
              <div className="h-48 bg-gray-200"></div>
              <div className="p-6">
                <p className="text-gold text-xs font-bold uppercase mb-2">Writing</p>
                <h3 className="text-xl font-bold mb-3">How to Write Your First Book</h3>
                <p className="text-gray-600 text-sm mb-6">A complete beginner&apos;s guide to planning, drafting, and finishing your very first manuscript.</p>
                <div className="flex justify-between items-center text-xs text-gray-400">
                  <span>May 12, 2026</span>
                  <a href="#" className="font-bold text-navy hover:text-gold">Read More →</a>
                </div>
              </div>
            </article>
            <article className="border border-gray-100 rounded-xl overflow-hidden hover:shadow-lg transition-shadow">
              <div className="h-48 bg-gray-200"></div>
              <div className="p-6">
                <p className="text-gold text-xs font-bold uppercase mb-2">Technology</p>
                <h3 className="text-xl font-bold mb-3">Best AI Tools for Writers</h3>
                <p className="text-gray-600 text-sm mb-6">Why modern authors are embracing AI tools to streamline their research and brainstorming process.</p>
                <div className="flex justify-between items-center text-xs text-gray-400">
                  <span>May 15, 2026</span>
                  <a href="#" className="font-bold text-navy hover:text-gold">Read More →</a>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-offwhite">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Frequently Asked Questions</h2>
          </div>
          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <details key={idx} className="group bg-white rounded-lg shadow-sm border border-gray-100 open:ring-1 open:ring-gold overflow-hidden">
                <summary className="flex justify-between items-center p-6 cursor-pointer font-bold font-serif text-navy list-none">
                  <span>{faq.q}</span>
                  <span className="transition-transform group-open:rotate-180">
                    <ChevronDownIcon size={20} />
                  </span>
                </summary>
                <div className="p-6 pt-0 text-gray-600 border-t border-gray-50">
                  {faq.a}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 pb-12">
        <AdSlot type="responsive" />
      </div>
    </div>
  );
}

// End of file
