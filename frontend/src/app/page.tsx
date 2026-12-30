
import Link from "next/link";

const features = [
  {
    number: "01",
    icon: "📍",
    title: "Report Local Issues",
    description:
      "Report road damage, water problems, waste management and other public issues.",
  },
  {
    number: "02",
    icon: "🔍",
    title: "Track Progress",
    description:
      "Stay updated on your complaints and follow every stage of the resolution.",
  },
  {
    number: "03",
    icon: "🤝",
    title: "Community Impact",
    description:
      "Work together with citizens to build cleaner, safer and better communities.",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#080812] text-white">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6 lg:px-10">
        <Link href="/" className="text-2xl font-bold tracking-tight">
          Civic<span className="text-violet-400">Connect.</span>
        </Link>

        <div className="hidden items-center gap-8 text-sm text-gray-400 md:flex">
          <a href="#home" className="hover:text-white">Home</a>
          <a href="#features" className="hover:text-white">Features</a>
          <a href="#about" className="hover:text-white">About</a>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/login"
            className="hidden rounded-xl px-5 py-2.5 text-sm text-gray-300 hover:text-white sm:block"
          >
            Login
          </Link>
          <Link
            href="/register"
            className="rounded-xl bg-violet-600 px-5 py-2.5 text-sm font-semibold transition hover:bg-violet-500"
          >
            Get Started
          </Link>
        </div>
      </nav>

      <section
        id="home"
        className="relative mx-auto flex min-h-[620px] max-w-7xl flex-col items-center justify-center px-6 py-24 text-center"
      >
        <div className="absolute left-1/2 top-20 -z-0 h-80 w-80 -translate-x-1/2 rounded-full bg-violet-700/20 blur-[120px]" />

        <div className="relative z-10">
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-violet-500/30 bg-violet-500/10 px-4 py-2 text-sm text-violet-300">
            <span className="h-2 w-2 rounded-full bg-violet-400" />
            Building Better Communities Together
          </div>

          <h1 className="mx-auto max-w-4xl text-5xl font-bold leading-tight tracking-tight md:text-7xl">
            Your City.
            <br />
            Your Voice.
            <br />
            <span className="bg-gradient-to-r from-violet-400 to-purple-300 bg-clip-text text-transparent">
              Your Impact.
            </span>
          </h1>

          <p className="mx-auto mt-8 max-w-2xl text-base leading-8 text-gray-400 md:text-lg">
            A smarter way to report public problems, track solutions
            and create meaningful change in your community.
            Together, let's make every voice count.
          </p>

          <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
            <Link
              href="/register"
              className="rounded-xl bg-violet-600 px-8 py-4 font-semibold shadow-lg shadow-violet-900/30 transition hover:-translate-y-1 hover:bg-violet-500"
            >
              Report an Issue →
            </Link>

            <a
              href="#features"
              className="rounded-xl border border-white/15 bg-white/5 px-8 py-4 font-semibold transition hover:bg-white/10"
            >
              Explore Features
            </a>
          </div>

          <div className="mt-16 flex flex-wrap justify-center gap-8 text-sm text-gray-500">
            <span>✦ Citizen Powered</span>
            <span>✦ Transparent Tracking</span>
            <span>✦ Community Focused</span>
          </div>
        </div>
      </section>

      <section
        id="features"
        className="mx-auto max-w-7xl px-6 py-24 lg:px-10"
      >
        <div className="mb-14 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-violet-400">
            What We Offer
          </p>
          <h2 className="text-3xl font-bold md:text-5xl">
            Change starts with <span className="text-violet-400">you.</span>
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-gray-400">
            Everything you need to make your community a better place.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature.number}
              className="group rounded-2xl border border-white/10 bg-white/[0.03] p-8 transition hover:-translate-y-2 hover:border-violet-500/50 hover:bg-violet-500/[0.05]"
            >
              <div className="mb-8 flex items-center justify-between">
                <span className="text-4xl">{feature.icon}</span>
                <span className="text-sm text-gray-600">
                  {feature.number}
                </span>
              </div>

              <h3 className="mb-4 text-xl font-semibold">
                {feature.title}
              </h3>

              <p className="leading-7 text-gray-400">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section id="about" className="px-6 pb-24">
        <div className="mx-auto max-w-5xl rounded-3xl border border-violet-500/20 bg-gradient-to-br from-violet-950/70 to-[#11101f] px-8 py-16 text-center md:px-16">
          <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-violet-300">
            Be the Change
          </p>
          <h2 className="text-3xl font-bold md:text-5xl">
            A better community begins with one voice.
          </h2>
          <p className="mx-auto mt-6 max-w-xl leading-7 text-gray-400">
            Join CivicConnect and take the first step towards
            creating a positive impact in your neighbourhood.
          </p>
          <Link
            href="/register"
            className="mt-9 inline-block rounded-xl bg-violet-600 px-8 py-4 font-semibold transition hover:bg-violet-500"
          >
            Join CivicConnect →
          </Link>
        </div>
      </section>

      <footer className="border-t border-white/10 px-6 py-8 text-center text-sm text-gray-500">
        © 2026 CivicConnect. Built for better communities.
      </footer>
    </main>
  );
}
