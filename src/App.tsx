import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Rocket, Coins, ShieldCheck, Zap, Menu, X, ArrowRight, Mail, CheckCircle2 } from "lucide-react";
import Logo from "./components/Logo";

interface NavItem {
  id: string;
  label: string;
}

interface Feature {
  icon: React.ReactNode;
  title: string;
  desc: string;
}

const navItems: NavItem[] = [
  { id: "home", label: "Home" },
  { id: "buy", label: "Buy Token" },
  { id: "get-started", label: "Get Started" },
  { id: "signup", label: "Sign Up" },
];

const features: Feature[] = [
  {
    icon: <Zap className="w-6 h-6" aria-hidden />,
    title: "Blazing Fast",
    desc: "A minimal frontend built for speed and snappy interactions.",
  },
  {
    icon: <ShieldCheck className="w-6 h-6" aria-hidden />,
    title: "Security First",
    desc: "Best practices for safety and secure wallet integrations (Phantom/Solflare).",
  },
  {
    icon: <Coins className="w-6 h-6" aria-hidden />,
    title: "Seamless Integrations",
    desc: "Easy links to DEXs and one-click swap widgets when available.",
  },
];

const gradientBg = "bg-gradient-to-b from-slate-900 via-slate-900 to-slate-800";

const UnstableSOLLanding: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState<boolean>(false);
  const [submitted, setSubmitted] = useState<boolean>(false);

  useEffect(() => {
    const onHashLink = (e: Event) => {
      const target = e.target as HTMLElement;
      const a = target.closest('a[href^="#"]') as HTMLAnchorElement;
      if (!a) return;
      const id = a.getAttribute('href')?.slice(1);
      if (!id) return;
      const el = document.getElementById(id);
      if (el) {
        e.preventDefault();
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        setMobileOpen(false);
      }
    };
    document.addEventListener('click', onHashLink);
    return () => document.removeEventListener('click', onHashLink);
  }, []);

  return (
    <div dir="ltr" className={`min-h-screen ${gradientBg} text-white selection:bg-white/20`}>
      {/* Header */}
      <header className="sticky top-0 z-50 backdrop-blur bg-slate-900/70 border-b border-white/5">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <a href="#home" className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-2xl bg-white/10 grid place-content-center">
              <Rocket className="w-5 h-5" />
            </div>
            <span className="font-semibold tracking-tight">unstableSOL</span>
          </a>

          <nav className="hidden md:flex items-center gap-4">
            {navItems.map((n) => (
              <a key={n.id} href={`#${n.id}`} className="px-3 py-2 rounded-xl hover:bg-white/10 transition text-sm">
                {n.label}
              </a>
            ))}
            <a
              href="#buy"
              className="ml-2 inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-900 font-semibold transition"
            >
              Buy Token <ArrowRight className="w-4 h-4" />
            </a>
          </nav>

          <button
            className="md:hidden p-2 rounded-xl bg-white/10"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            onClick={() => setMobileOpen((v) => !v)}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {mobileOpen && (
          <div className="md:hidden border-t border-white/10">
            <div className="max-w-6xl mx-auto px-4 py-3 grid gap-2">
              {navItems.map((n) => (
                <a key={n.id} href={`#${n.id}`} className="px-3 py-2 rounded-xl hover:bg-white/10 transition text-sm">
                  {n.label}
                </a>
              ))}
              <a href="#buy" className="px-4 py-2 rounded-xl bg-emerald-500 text-slate-900 font-semibold text-center">
                Buy Token
              </a>
            </div>
          </div>
        )}
      </header>

      {/* Hero */}
      <section id="home" className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 opacity-30" aria-hidden>
          <div className="absolute w-[60rem] h-[60rem] left-1/2 -translate-x-1/2 top-[-20rem] rounded-full bg-emerald-500 blur-3xl" />
        </div>

        <div className="max-w-6xl mx-auto px-4 py-20 md:py-28 grid md:grid-cols-2 gap-10 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <span className="inline-flex items-center gap-2 text-xs px-3 py-1 rounded-full bg-white/10 border border-white/10">
              <CheckCircle2 className="w-4 h-4" /> Official on Solana
            </span>
            <h1 className="text-4xl md:text-6xl leading-tight font-extrabold tracking-tight">
              Delightfully unstable — <span className="text-emerald-400">unstableSOL</span>
            </h1>
            <p className="text-white/80 text-lg">
              A cheeky memecoin with rocket-speed UX. No promises, no roadmap — just vibes and community.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <a href="#buy" className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-900 font-bold transition">
                Buy Token <ArrowRight className="w-4 h-4" />
              </a>
              <a href="#get-started" className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-white/10 hover:bg-white/20 transition">
                Get Started
              </a>
            </div>

            <div className="mt-6 grid sm:grid-cols-3 gap-4 text-sm">
              <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                <div className="text-white/70">Contract</div>
                <div className="font-mono break-all text-xs" title="Replace with real address">PLACEHOLDER_SOLANA_TOKEN_ADDRESS</div>
              </div>
              <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                <div className="text-white/70">Total Supply</div>
                <div className="font-semibold">1,000,000,000 U‑SOL</div>
              </div>
              <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                <div className="text-white/70">Tax</div>
                <div className="font-semibold">0% Buy / 0% Sell</div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="relative"
          >
            <div className="aspect-square rounded-3xl bg-white/5 border border-white/10 p-6 md:p-10 overflow-hidden">
              <div className="absolute -top-10 -left-10 w-56 h-56 bg-emerald-400 rounded-full blur-3xl opacity-20" />
              <div className="absolute -bottom-10 -right-10 w-56 h-56 bg-cyan-400 rounded-full blur-3xl opacity-20" />
              <div className="relative z-10 h-full grid place-content-center text-center">
                <Logo size="xl" className="mx-auto" />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Buy Token */}
      <section id="buy" className="border-t border-white/5">
        <div className="max-w-6xl mx-auto px-4 py-16 md:py-20">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div className="space-y-6">
              <h2 className="text-3xl md:text-4xl font-extrabold">Buy Token</h2>
              <p className="text-white/80">
                Purchase U‑SOL via your preferred DEX. Replace the links below with your actual swap URLs (Raydium, Jupiter, Orca).
              </p>
              <div className="grid sm:grid-cols-3 gap-3">
                <a
                  href="https://raydium.io/" target="_blank" rel="noreferrer"
                  className="px-4 py-3 rounded-2xl bg-white/10 hover:bg-white/20 text-center transition"
                >Raydium</a>
                <a
                  href="https://jup.ag/" target="_blank" rel="noreferrer"
                  className="px-4 py-3 rounded-2xl bg-white/10 hover:bg-white/20 text-center transition"
                >Jupiter</a>
                <a
                  href="https://www.orca.so/" target="_blank" rel="noreferrer"
                  className="px-4 py-3 rounded-2xl bg-white/10 hover:bg-white/20 text-center transition"
                >Orca</a>
              </div>
              <div className="text-xs text-white/60">Reminder: Always verify the correct contract address before buying.</div>
            </div>

            <div className="p-6 rounded-3xl bg-white/5 border border-white/10">
              <h3 className="text-xl font-bold mb-4">Quick Buy Widget (Optional)</h3>
              <p className="text-white/70 mb-4">You can embed a swap widget (Jupiter iframe or similar) here.</p>
              <div className="aspect-video rounded-2xl bg-black/40 grid place-content-center text-white/50 text-sm">
                Widget placeholder
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Get Started */}
      <section id="get-started" className="border-t border-white/5">
        <div className="max-w-6xl mx-auto px-4 py-16 md:py-20">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl md:text-4xl font-extrabold">Get Started</h2>
            <p className="text-white/80 mt-3">Simple steps to get you trading in under a minute.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {features.map((f, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="p-6 rounded-3xl bg-white/5 border border-white/10"
              >
                <div className="w-10 h-10 rounded-xl bg-white/10 grid place-content-center mb-4">{f.icon}</div>
                <h3 className="font-bold text-lg mb-1">{f.title}</h3>
                <p className="text-white/70 text-sm">{f.desc}</p>
              </motion.div>
            ))}
          </div>

          <div className="mt-10 p-6 rounded-3xl bg-emerald-500/10 border border-emerald-400/30">
            <ul className="list-decimal list-inside space-y-2 text-white/90">
              <li>Install a Solana wallet (Phantom or Solflare).</li>
              <li>Fund your wallet with SOL to cover network fees.</li>
              <li>Use the swap links above to exchange SOL for U‑SOL.</li>
              <li>Verify the contract address: <span className="font-mono">PLACEHOLDER_SOLANA_TOKEN_ADDRESS</span>.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Sign-up */}
      <section id="signup" className="border-t border-white/5">
        <div className="max-w-6xl mx-auto px-4 py-16 md:py-20 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-extrabold">Join the Community</h2>
            <p className="text-white/80 mt-3">
              Sign up with your email to receive launch news, contests and community drops.
            </p>
            <ul className="mt-6 space-y-2 text-white/80 text-sm">
              <li className="flex items-start gap-2"><CheckCircle2 className="w-5 h-5 mt-0.5" /> Weekly updates</li>
              <li className="flex items-start gap-2"><CheckCircle2 className="w-5 h-5 mt-0.5" /> Early access to features</li>
              <li className="flex items-start gap-2"><CheckCircle2 className="w-5 h-5 mt-0.5" /> Community rewards</li>
            </ul>
          </div>

          <div className="p-6 rounded-3xl bg-white/5 border border-white/10">
            {!submitted ? (
              <form
                onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }}
                className="grid gap-3"
              >
                <label className="grid gap-1">
                  <span className="text-sm text-white/80">Name</span>
                  <input
                    required
                    className="px-4 py-3 rounded-2xl bg-black/40 border border-white/10 focus:outline-none focus:ring-2 focus:ring-emerald-400 text-white placeholder-white/50"
                    placeholder="Your name"
                  />
                </label>
                <label className="grid gap-1">
                  <span className="text-sm text-white/80">Email</span>
                  <div className="relative">
                    <Mail className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 opacity-60" />
                    <input
                      type="email"
                      required
                      className="w-full pl-10 px-4 py-3 rounded-2xl bg-black/40 border border-white/10 focus:outline-none focus:ring-2 focus:ring-emerald-400 text-white placeholder-white/50"
                      placeholder="you@email.com"
                    />
                  </div>
                </label>
                <button
                  type="submit"
                  className="mt-2 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-900 font-bold transition"
                >
                  Subscribe
                </button>
                <p className="text-xs text-white/60">By subscribing you agree to our privacy policy.</p>
              </form>
            ) : (
              <div className="grid place-items-center text-center gap-3 py-6">
                <CheckCircle2 className="w-10 h-10 text-emerald-400" />
                <h3 className="text-xl font-bold">Subscription confirmed!</h3>
                <p className="text-white/70">Welcome aboard — we will send a welcome email soon.</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/5">
        <div className="max-w-6xl mx-auto px-4 py-10 md:py-12 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Rocket className="w-5 h-5" />
            <span className="text-white/70">© {new Date().getFullYear()} unstableSOL</span>
          </div>
          <div className="text-white/60 text-sm flex items-center gap-4">
            <a href="#" className="hover:text-white transition">Privacy</a>
            <a href="#" className="hover:text-white transition">Terms</a>
            <a href="#signup" className="hover:text-white transition">Join</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default UnstableSOLLanding;
