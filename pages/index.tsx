import Head from 'next/head';
import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white font-sans selection:bg-pink-500 selection:text-white">
      <Head>
        <title>No Insta Needed - Universal Reel Viewer</title>
        <meta name="description" content="Instantly generate universal links for Instagram Reels with one click." />
        <link rel="icon" href="/favicon.png" />
      </Head>

      <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))] opacity-20 pointer-events-none"></div>

      <main className="relative flex flex-col items-center justify-center min-h-screen p-6 text-center">

        {/* Hero Section */}
        <div className="mb-8 relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-pink-600 via-purple-600 to-blue-600 rounded-full blur opacity-75 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-tilt"></div>
          <img
            src="/favicon.png"
            alt="No Insta Needed Logo"
            className="relative w-24 h-24 rounded-full border-4 border-black shadow-2xl"
          />
        </div>

        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6">
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-pink-500 via-red-500 to-yellow-500 animate-gradient-x">
            No Insta Needed
          </span>
        </h1>

        <p className="text-xl md:text-2xl text-gray-400 max-w-2xl mb-12 leading-relaxed">
          Convert any Instagram Reel into a <span className="text-white font-semibold">universal link</span> instantly.
          Share without forcing others to login.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 mb-16">
          <a
            href="#"
            className="px-8 py-4 bg-white text-black font-bold rounded-xl hover:scale-105 transition-transform duration-300 shadow-[0_0_20px_rgba(255,255,255,0.3)] flex items-center justify-center gap-2"
          >
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" /></svg>
            Add to Chrome
          </a>
          <Link
            href="/view/demo"
            className="px-8 py-4 bg-gray-900 text-white font-bold rounded-xl border border-gray-700 hover:bg-gray-800 hover:border-gray-500 transition-colors duration-300"
          >
            View Demo
          </Link>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl w-full text-left">
          <FeatureCard
            title="Instant Extraction"
            description="One click to get the raw reel ID from any Instagram URL."
            icon="⚡"
          />
          <FeatureCard
            title="Universal Link"
            description="Generate a clean, ad-free viewer link that works for everyone."
            icon="🔗"
          />
          <FeatureCard
            title="Privacy First"
            description="No tracking, no login required, just content."
            icon="🛡️"
          />
        </div>

      </main>

      <footer className="py-8 text-center text-gray-600 border-t border-gray-900">
        <p>&copy; {new Date().getFullYear()} No Insta Needed. Built for speed.</p>
      </footer>
    </div>
  );
}

function FeatureCard({ title, description, icon }: { title: string, description: string, icon: string }) {
  return (
    <div className="p-6 rounded-2xl bg-gray-900/50 border border-gray-800 hover:border-pink-500/50 transition-colors duration-300 group">
      <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">{icon}</div>
      <h3 className="text-xl font-bold mb-2 text-white">{title}</h3>
      <p className="text-gray-400">{description}</p>
    </div>
  );
}
