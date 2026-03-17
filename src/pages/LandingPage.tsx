import { Link } from "react-router-dom";
import { useTheme } from "@/components/ThemeProvider";
import { Sun, Moon, Menu, X, ArrowRight, Play, Shield, ChevronRight, Star } from "lucide-react";
import { useEffect, useRef, useState } from "react";

/* ──────────── HOOKS ──────────── */

function useInView(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setInView(true); obs.disconnect(); } }, { threshold });
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, inView };
}

/* ──────────── DATA ──────────── */

const navLinks = ["Features", "How it Works", "Channels", "Pricing", "Docs"];

const steps = [
  { emoji: "🔍", title: "Policy Detected", desc: "Database scanned nightly for expiring policies" },
  { emoji: "👤", title: "Profile Enriched", desc: "Customer data & renewal quote loaded instantly" },
  { emoji: "📡", title: "Message Dispatched", desc: "Personalised message sent on preferred channel" },
  { emoji: "💬", title: "Fallback Fires", desc: "No response? Next channel triggers automatically" },
  { emoji: "✅", title: "Policy Renewed", desc: "CRM updated, confirmation sent, done." },
];

const smallCards = [
  { emoji: "⚡", title: "Instant Fallback", desc: "Missed on WhatsApp? SMS fires in 4 hours. Then email. Then voice.", color: "purple" as const },
  { emoji: "🔑", title: "Secure Renewal Links", desc: "JWT-signed, customer-specific links that expire on renewal.", color: "green" as const },
  { emoji: "🌐", title: "12 Language Support", desc: "Sends in the customer's preferred language automatically.", color: "orange" as const },
  { emoji: "📊", title: "Live Analytics", desc: "Every send, open, click and renewal tracked in real time.", color: "cyan" as const },
];

const testimonials = [
  { initials: "RM", name: "Rajesh Mehta", role: "Head of Operations · SafeGuard Insurance", text: "RenewIQ cut our policy lapse rate by 34% in the first month. The WhatsApp automation alone paid for the entire platform within two weeks.", color: "bg-primary" },
  { initials: "AK", name: "Anita Krishnan", role: "Chief Digital Officer · PrimeLife Insurers", text: "We tried three tools before this. Nothing came close. The AI fallback logic is genuinely smart — it knows when to switch channels and when to stop.", color: "bg-success" },
  { initials: "VS", name: "Vikram Sinha", role: "CTO · Shield General Insurance", text: "Setup was 12 minutes. Our existing voice model plugged in on day one. By week two we had a 71% renewal rate on expiring policies.", color: "bg-purple" },
];

const starterFeatures = ["Up to 500 policies monitored", "WhatsApp + SMS + Email", "Basic fallback logic", "5 message templates", "Standard analytics", "Email support"];
const growthFeatures = ["Up to 5,000 policies", "All 4 channels incl. Voice", "Advanced fallback waterfall", "Unlimited templates", "Live analytics dashboard", "CRM integration (API)", "Priority support", "Multi-language (12 langs)"];
const enterpriseFeatures = ["Unlimited policies", "Dedicated AI agent instance", "Custom integrations", "SLA guarantee (99.9%)", "On-premise deployment option", "Dedicated account manager"];

const logos = ["SafeGuard", "PrimeLife", "ShieldGen", "BharatCover", "SecureFirst", "TrustPolicy", "NovaCare", "ZenInsure"];

/* ──────────── SECTION LABEL ──────────── */
function SectionLabel({ children }: { children: string }) {
  return <span className="font-mono text-[11px] font-semibold tracking-[0.15em] text-primary mb-4 block">{children}</span>;
}

/* ──────────── MAIN COMPONENT ──────────── */
export default function LandingPage() {
  const { theme, toggleTheme } = useTheme();
  const [mobileMenu, setMobileMenu] = useState(false);
  const [annual, setAnnual] = useState(true);

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      {/* ──── NAVBAR ──── */}
      <nav className="fixed top-0 left-0 right-0 z-50 h-16 flex items-center justify-between px-6 lg:px-10 border-b border-border bg-background/85 backdrop-blur-xl">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-cyan flex items-center justify-center">
            <Shield size={16} className="text-white" />
          </div>
          <span className="font-heading text-xl font-bold">RenewIQ</span>
        </div>

        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map(l => (
            <a key={l} href={`#${l.toLowerCase().replace(/ /g, "-")}`} className="text-sm text-text2 hover:text-primary transition-colors duration-200">{l}</a>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <button onClick={toggleTheme} className="p-2 rounded-lg hover:bg-accent text-muted transition-colors" aria-label="Toggle theme">
            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <a href="#" className="hidden sm:inline text-sm text-text2 hover:text-foreground transition-colors">Log in</a>
          <Link to="/dashboard" className="hidden sm:inline-flex px-[18px] py-2 text-sm font-semibold rounded-lg bg-primary text-white shadow-[0_0_20px_hsl(var(--primary)/0.2)] hover:brightness-110 hover:scale-[1.02] transition-all duration-200">
            Get Started Free
          </Link>
          <button onClick={() => setMobileMenu(!mobileMenu)} className="lg:hidden p-2 text-foreground" aria-label="Menu">
            {mobileMenu ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {/* Mobile menu overlay */}
      {mobileMenu && (
        <div className="fixed inset-0 z-40 bg-background pt-20 px-6 flex flex-col gap-6 lg:hidden">
          {navLinks.map(l => (
            <a key={l} href={`#${l.toLowerCase().replace(/ /g, "-")}`} onClick={() => setMobileMenu(false)} className="text-lg font-heading font-semibold text-foreground">{l}</a>
          ))}
          <a href="#" className="text-lg text-text2">Log in</a>
          <Link to="/dashboard" className="px-6 py-3 text-center rounded-lg bg-primary text-white font-semibold" onClick={() => setMobileMenu(false)}>Get Started Free</Link>
        </div>
      )}

      {/* ──── HERO ──── */}
      <section className="relative min-h-screen flex items-center justify-center pt-16">
        {/* Background effects */}
        <div className="absolute inset-0 pointer-events-none" style={{ background: theme === "dark"
          ? "radial-gradient(ellipse 900px 600px at 50% 40%, rgba(61,142,240,0.12) 0%, transparent 70%)"
          : "radial-gradient(ellipse 900px 600px at 50% 40%, rgba(61,142,240,0.08) 0%, transparent 70%)"
        }} />
        <div className="absolute inset-0 pointer-events-none opacity-100" style={{ backgroundImage: theme === "dark"
          ? "radial-gradient(rgba(255,255,255,0.06) 1px, transparent 1px)"
          : "radial-gradient(rgba(0,0,0,0.05) 1px, transparent 1px)", backgroundSize: "28px 28px"
        }} />
        <div className="absolute top-[10%] left-[10%] w-[500px] h-[500px] rounded-full pointer-events-none animate-landing-drift" style={{ background: "rgba(61,142,240,0.10)", filter: "blur(120px)" }} />
        <div className="absolute bottom-[10%] right-[10%] w-[400px] h-[400px] rounded-full pointer-events-none animate-landing-drift" style={{ background: "rgba(167,139,250,0.08)", filter: "blur(120px)", animationDelay: "4s" }} />

        <div className="relative z-10 text-center max-w-[1120px] mx-auto px-6">
          {/* Badge */}
          <div className="animate-landing-fade-down inline-flex items-center gap-2.5 px-4 py-2 mb-8 rounded-full border border-border2 bg-card text-[13px] text-text2">
            <span className="w-2 h-2 rounded-full bg-success animate-landing-pulse-dot inline-block" />
            <span>✦ Now with AI Voice Agent Integration</span>
            <span>→</span>
          </div>

          {/* Headline */}
          <h1 className="animate-landing-fade-up font-heading text-[42px] sm:text-[56px] lg:text-[72px] font-extrabold leading-[1.05] tracking-[-0.03em] mb-6" style={{ animationDelay: "0.1s" }}>
            Never Let a<br />Policy <span className="gradient-text">Lapse Again</span>
          </h1>

          {/* Sub */}
          <p className="animate-landing-fade-up text-text2 text-[17px] sm:text-[19px] leading-[1.65] max-w-[560px] mx-auto mb-10" style={{ animationDelay: "0.2s" }}>
            RenewIQ's AI agent detects expiring policies and automatically reaches customers via WhatsApp, SMS, Email & Voice — before they even think to leave.
          </p>

          {/* CTAs */}
          <div className="animate-landing-fade-up flex flex-col sm:flex-row items-center justify-center gap-4 mb-6" style={{ animationDelay: "0.3s" }}>
            <Link to="/dashboard" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-[10px] bg-primary text-white font-semibold text-[15px] shadow-[0_8px_32px_hsl(var(--primary)/0.2)] hover:-translate-y-0.5 hover:shadow-[0_12px_40px_hsl(var(--primary)/0.3)] transition-all duration-200">
              Start Free — No Card Needed <ArrowRight size={16} />
            </Link>
            <button className="inline-flex items-center gap-2 px-7 py-3.5 rounded-[10px] border border-border2 text-text2 font-semibold text-[15px] hover:border-primary hover:text-primary hover:bg-primary/10 transition-all duration-200">
              <Play size={14} /> Watch 2-min Demo
            </button>
          </div>

          {/* Trust */}
          <p className="animate-landing-fade-up text-[12px] text-muted mb-12" style={{ animationDelay: "0.4s" }}>
            🔒 SOC 2 Ready &nbsp;·&nbsp; ⚡ 5-min Setup &nbsp;·&nbsp; 🌍 Supports 12 Languages &nbsp;·&nbsp; ✅ IRDAI Compliant
          </p>

          {/* Agent Card */}
          <div className="animate-landing-fade-up mx-auto w-full max-w-[420px] bg-card border border-border2 rounded-2xl p-5 shadow-[0_20px_60px_rgba(0,0,0,0.25)]" style={{ animationDelay: "0.5s" }}>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2 font-mono text-xs text-foreground">
                <span className="w-2 h-2 rounded-full bg-success animate-landing-pulse-dot inline-block" />
                RenewIQ Agent — Live
              </div>
              <span className="font-mono text-xs text-success">● 3 active tasks</span>
            </div>

            {[
              { border: "border-l-primary", icon: "💬", title: "WhatsApp sent to Priya S.", sub: "Policy #H-2041 · Expires in 12 days", time: "Just now", delay: "0.6s" },
              { border: "border-l-success", icon: "✅", title: "Renewal confirmed — Arjun M.", sub: "₹14,200 · Motor Policy renewed", time: "2m ago", delay: "0.9s" },
              { border: "border-l-warning", icon: "📞", title: "Voice call triggered — Sunita R.", sub: "No WhatsApp response · Fallback fired", time: "5m ago", delay: "1.2s" },
            ].map((r) => (
              <div key={r.title} className={`animate-landing-fade-up border-l-2 ${r.border} pl-3 py-2 mb-2 last:mb-0`} style={{ animationDelay: r.delay }}>
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm font-medium">{r.icon} {r.title}</p>
                    <p className="text-xs text-muted">{r.sub}</p>
                  </div>
                  <span className="text-[11px] text-muted whitespace-nowrap ml-2">{r.time}</span>
                </div>
              </div>
            ))}

            <div className="mt-4 pt-3 border-t border-border">
              <div className="flex items-center justify-between text-xs mb-1.5">
                <span className="text-text2">Today's renewal rate</span>
                <span className="font-mono text-success font-semibold">68%</span>
              </div>
              <div className="h-2 rounded-full bg-border overflow-hidden">
                <div className="h-full rounded-full animate-landing-progress" style={{ background: "linear-gradient(90deg, hsl(var(--primary)), hsl(var(--cyan)))" }} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ──── SOCIAL PROOF ──── */}
      <section className="bg-bg2 border-y border-border py-5 overflow-hidden">
        <div className="max-w-[1120px] mx-auto px-6 flex items-center gap-8">
          <span className="text-[13px] text-muted whitespace-nowrap hidden sm:block">Trusted by leading insurers</span>
          <div className="flex-1 overflow-hidden">
            <div className="animate-landing-marquee flex items-center gap-0 whitespace-nowrap hover:[animation-play-state:paused]">
              {[...logos, ...logos].map((l, i) => (
                <span key={i} className="font-heading text-base font-semibold text-muted mx-4">{l}{i < logos.length * 2 - 1 && <span className="ml-8 text-border">·</span>}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ──── HOW IT WORKS ──── */}
      <HowItWorks />

      {/* ──── AI AGENT CAPABILITIES ──── */}
      <AgentCapabilities theme={theme} />

      {/* ──── CHANNEL SHOWCASE ──── */}
      <ChannelShowcase />

      {/* ──── METRICS ──── */}
      <MetricsSection />

      {/* ──── TESTIMONIALS ──── */}
      <TestimonialsSection />

      {/* ──── PRICING ──── */}
      <PricingSection annual={annual} setAnnual={setAnnual} />

      {/* ──── FINAL CTA ──── */}
      <FinalCTA theme={theme} />

      {/* ──── FOOTER ──── */}
      <Footer />
    </div>
  );
}

/* ──────────── HOW IT WORKS ──────────── */
function HowItWorks() {
  const { ref, inView } = useInView();
  return (
    <section id="how-it-works" className="bg-background py-[100px]" ref={ref}>
      <div className="max-w-[1120px] mx-auto px-6 text-center">
        <SectionLabel>HOW IT WORKS</SectionLabel>
        <h2 className="font-heading text-[36px] sm:text-[44px] font-extrabold leading-tight mb-3">
          Your agent works while<br /><span className="gradient-text">you sleep</span>
        </h2>
        <p className="text-text2 text-[17px] mb-16 max-w-md mx-auto">Five steps. Zero manual effort. Infinite scale.</p>

        {/* Desktop: horizontal */}
        <div className="hidden md:flex items-start justify-between relative">
          <div className="absolute top-5 left-[10%] right-[10%] border-t-2 border-dashed border-border2" />
          {steps.map((s, i) => (
            <div key={i} className={`relative flex flex-col items-center flex-1 transition-all duration-500 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`} style={{ transitionDelay: `${i * 0.15}s` }}>
              <div className="w-10 h-10 rounded-full border-2 border-primary bg-primary/10 flex items-center justify-center text-primary font-heading font-bold text-base mb-3 relative z-10">{i + 1}</div>
              <span className="text-lg mb-1">{s.emoji}</span>
              <h4 className="font-heading text-[15px] font-bold mb-1">{s.title}</h4>
              <p className="text-[13px] text-text2 max-w-[160px]">{s.desc}</p>
            </div>
          ))}
        </div>

        {/* Mobile: vertical */}
        <div className="md:hidden flex flex-col gap-6 items-start text-left pl-6 border-l-2 border-dashed border-border2">
          {steps.map((s, i) => (
            <div key={i} className={`relative transition-all duration-500 ${inView ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-4"}`} style={{ transitionDelay: `${i * 0.12}s` }}>
              <div className="absolute -left-[31px] top-0 w-10 h-10 rounded-full border-2 border-primary bg-primary/10 flex items-center justify-center text-primary font-heading font-bold text-base">{i + 1}</div>
              <div className="ml-6">
                <span className="text-lg">{s.emoji}</span>
                <h4 className="font-heading text-[15px] font-bold">{s.title}</h4>
                <p className="text-[13px] text-text2">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ──────────── AI AGENT CAPABILITIES ──────────── */
function AgentCapabilities({ theme }: { theme: string }) {
  const { ref, inView } = useInView();
  const colorMap = { purple: "hsl(var(--purple))", green: "hsl(var(--success))", orange: "hsl(var(--warning))", cyan: "hsl(var(--cyan))" };
  const bgMap = { purple: "bg-purple/15", green: "bg-success/15", orange: "bg-warning/15", cyan: "bg-cyan/15" };
  const borderMap = { purple: "border-t-purple", green: "border-t-success", orange: "border-t-warning", cyan: "border-t-cyan" };

  return (
    <section id="features" className="bg-bg2 py-[100px]" ref={ref}>
      <div className="max-w-[1120px] mx-auto px-6">
        <div className="text-center mb-14">
          <SectionLabel>AI AGENT CORE</SectionLabel>
          <h2 className="font-heading text-[36px] sm:text-[44px] font-extrabold leading-tight mb-3">
            Not just reminders.<br /><span className="gradient-text">A thinking agent.</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Large card */}
          <div className={`bg-card border border-border2 rounded-[20px] p-8 border-l-[3px] transition-all duration-500 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`} style={{ borderLeftColor: "hsl(var(--primary))" }}>
            <div className="w-12 h-12 rounded-xl bg-primary/15 flex items-center justify-center text-2xl mb-5">🧠</div>
            <h3 className="font-heading text-[22px] font-extrabold mb-3">Adaptive Channel Intelligence</h3>
            <p className="text-[15px] text-text2 leading-relaxed mb-5">The agent doesn't just blast messages. It learns which channel each customer responds to, adjusts timing based on past behaviour, and personalises every message with live policy data.</p>
            <ul className="space-y-2 mb-6">
              {["Learns preferred channel per customer", "Adjusts send time by timezone & behaviour", "Personalises with real policy data", "Stops outreach the moment renewal is detected"].map(f => (
                <li key={f} className="flex items-start gap-2 text-sm text-text2"><span className="text-primary mt-0.5">✦</span>{f}</li>
              ))}
            </ul>
            <div className="rounded-[10px] bg-background border border-border p-4 font-mono text-xs leading-relaxed overflow-x-auto">
              <pre className="text-foreground">
{`agent.`}<span className="text-primary">trigger</span>{`({
  `}<span className="text-primary">customer_id</span>{`: `}<span className="text-success">"C-20241"</span>{`,
  `}<span className="text-primary">channel</span>{`: `}<span className="text-success">"whatsapp"</span>{`,   `}<span className="text-muted">// ← auto-selected</span>{`
  `}<span className="text-primary">message</span>{`: template.`}<span className="text-primary">render</span>{`({
    `}<span className="text-primary">name</span>{`: `}<span className="text-success">"Priya"</span>{`,
    `}<span className="text-primary">expiry</span>{`: `}<span className="text-success">"Dec 31"</span>{`,
    `}<span className="text-primary">link</span>{`: jwt.sign(policy)
  })
})`}
              </pre>
            </div>
          </div>

          {/* 2x2 grid */}
          <div className="grid sm:grid-cols-2 gap-4">
            {smallCards.map((c, i) => (
              <div key={c.title} className={`bg-card2 border border-border rounded-2xl p-6 border-t-2 ${borderMap[c.color]} hover:-translate-y-[3px] hover:shadow-lg transition-all duration-250 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`} style={{ transitionDelay: `${0.2 + i * 0.1}s` }}>
                <div className={`w-11 h-11 rounded-lg ${bgMap[c.color]} flex items-center justify-center text-xl mb-4`}>{c.emoji}</div>
                <h4 className="font-heading text-base font-bold mb-1.5">{c.title}</h4>
                <p className="text-[13px] text-text2 leading-relaxed">{c.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ──────────── CHANNEL SHOWCASE ──────────── */
function ChannelShowcase() {
  const { ref, inView } = useInView();
  const channels = [
    { name: "WhatsApp", subtitle: "Highest open rate — 78%", color: "success", stat: "↑ 31% renewal conversion",
      content: <div className="rounded-xl bg-success/[0.08] border border-success/20 p-4 text-left text-sm space-y-1"><p className="font-semibold">Hi Priya 👋</p><p className="text-text2 text-[13px]">Your Health policy #H-2041 expires in 12 days.</p><button className="mt-2 px-3 py-1 rounded-md bg-success text-white text-xs font-semibold">Renew Now →</button></div>
    },
    { name: "SMS", subtitle: "Reaches every phone — always", color: "warning", stat: "↑ 22% renewal conversion",
      content: <div className="rounded-xl bg-warning/[0.08] border border-warning/20 p-4"><p className="font-mono text-[11px] text-text2">RenewIQ: Priya, your policy expires Dec 31. Renew now: rnwq.in/x9k → Reply STOP to opt out</p></div>
    },
    { name: "Email", subtitle: "Full details + PDF attached", color: "primary", stat: "↑ 18% renewal conversion",
      content: <div className="rounded-xl bg-primary/[0.08] border border-primary/20 p-4 text-left text-[12px] space-y-1"><p className="text-muted">From: RenewIQ &lt;hello@renewiq.in&gt;</p><p className="font-semibold text-sm">Your policy expires in 12 days</p><p className="text-text2">Dear Priya, your Health policy...</p><button className="mt-2 px-3 py-1 rounded-md bg-primary text-white text-xs font-semibold">Renew My Policy →</button></div>
    },
    { name: "AI Voice Call", subtitle: "Existing model — plug in ready", color: "purple", stat: "↑ 21% renewal conversion",
      content: <div className="rounded-xl bg-purple/[0.08] border border-purple/20 p-4 text-left"><p className="text-xs text-muted mb-1">🎙 AI Script:</p><p className="text-[12px] text-text2 italic">"Hello Priya, this is RenewIQ calling about your Health policy expiring December 31st. Press 1 to renew now, press 2 to call back later..."</p></div>
    },
  ];
  const colorIcon: Record<string, string> = { success: "from-success to-success/60", warning: "from-warning to-warning/60", primary: "from-primary to-cyan", purple: "from-purple to-purple/60" };
  const statColor: Record<string, string> = { success: "text-success", warning: "text-warning", primary: "text-primary", purple: "text-purple" };

  return (
    <section id="channels" className="bg-background py-[100px]" ref={ref}>
      <div className="max-w-[1120px] mx-auto px-6 text-center">
        <SectionLabel>OMNICHANNEL</SectionLabel>
        <h2 className="font-heading text-[36px] sm:text-[44px] font-extrabold leading-tight mb-3">One agent.<br /><span className="gradient-text">Four channels.</span></h2>
        <p className="text-text2 text-[17px] mb-14 max-w-md mx-auto">Reaches every customer, wherever they are.</p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {channels.map((ch, i) => (
            <div key={ch.name} className={`bg-card border border-border rounded-[20px] p-7 text-left border-t-[3px] border-t-${ch.color} hover:-translate-y-1 hover:shadow-xl transition-all duration-250 flex flex-col ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`} style={{ transitionDelay: `${i * 0.1}s` }}>
              <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${colorIcon[ch.color]} flex items-center justify-center text-white text-xl mb-4`}>
                {ch.name === "WhatsApp" ? "💬" : ch.name === "SMS" ? "📱" : ch.name === "Email" ? "✉️" : "📞"}
              </div>
              <h4 className="font-heading text-lg font-bold mb-1">{ch.name}</h4>
              <p className={`font-mono text-[12px] ${statColor[ch.color]} mb-4`}>{ch.subtitle}</p>
              <div className="flex-1 mb-4">{ch.content}</div>
              <p className={`font-mono text-[12px] ${statColor[ch.color]} font-semibold`}>{ch.stat}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ──────────── METRICS ──────────── */
function MetricsSection() {
  const { ref, inView } = useInView();
  const stats = [
    { end: 2.4, suffix: "M+", label: "Reminders Sent", sub: "across all channels", decimal: true },
    { end: 68, suffix: "%", label: "Avg Renewal Rate", sub: "industry avg is 41%", decimal: false },
    { end: 12, suffix: " min", label: "Avg Setup Time", sub: "from signup to first send", decimal: false },
    { end: 99.7, suffix: "%", label: "Uptime SLA", sub: "enterprise-grade reliability", decimal: true },
  ];

  return (
    <section className="bg-bg2 border-y border-border py-20" ref={ref}>
      <div className="max-w-[1120px] mx-auto px-6 grid grid-cols-2 lg:grid-cols-4 gap-8">
        {stats.map((s, i) => (
          <div key={s.label} className={`text-center ${i > 0 ? "lg:border-l lg:border-border" : ""}`}>
            <CountUpNumber end={s.end} suffix={s.suffix} inView={inView} decimal={s.decimal} />
            <p className="text-[15px] text-text2 mt-1">{s.label}</p>
            <p className="text-[12px] text-muted">{s.sub}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function CountUpNumber({ end, suffix, inView, decimal }: { end: number; suffix: string; inView: boolean; decimal?: boolean }) {
  const [val, setVal] = useState(0);
  const started = useRef(false);
  useEffect(() => {
    if (!inView || started.current) return;
    started.current = true;
    const target = decimal ? end * 10 : end;
    let start = 0;
    const step = (ts: number) => {
      if (!start) start = ts;
      const p = Math.min((ts - start) / 1800, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(Math.floor(eased * target));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [inView, end, decimal]);
  const display = decimal ? (val / 10).toFixed(1) : val;
  return <p className="font-heading text-[48px] sm:text-[56px] font-extrabold gradient-text">{display}{suffix}</p>;
}

/* ──────────── TESTIMONIALS ──────────── */
function TestimonialsSection() {
  const { ref, inView } = useInView();
  return (
    <section className="bg-background py-[100px]" ref={ref}>
      <div className="max-w-[1120px] mx-auto px-6 text-center">
        <SectionLabel>TESTIMONIALS</SectionLabel>
        <h2 className="font-heading text-[36px] sm:text-[44px] font-extrabold leading-tight mb-14">Insurers love<span className="gradient-text"> RenewIQ</span></h2>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <div key={t.name} className={`bg-card border border-border2 rounded-[20px] p-7 text-left hover:-translate-y-0.5 transition-all duration-200 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`} style={{ transitionDelay: `${i * 0.1}s` }}>
              <div className="flex gap-0.5 mb-4">{Array.from({ length: 5 }).map((_, j) => <Star key={j} size={14} className="fill-warning text-warning" />)}</div>
              <p className="text-[15px] text-text2 leading-[1.7] italic mb-6"><span className="text-primary text-5xl leading-[0.5] font-serif">"</span>{t.text}</p>
              <div className="flex items-center gap-3">
                <div className={`w-[42px] h-[42px] rounded-full ${t.color} flex items-center justify-center text-white font-heading text-sm font-bold`}>{t.initials}</div>
                <div><p className="text-sm font-semibold">{t.name}</p><p className="text-[12px] text-muted">{t.role}</p></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ──────────── PRICING ──────────── */
function PricingSection({ annual, setAnnual }: { annual: boolean; setAnnual: (v: boolean) => void }) {
  const { ref, inView } = useInView();
  const mult = annual ? 0.8 : 1;
  return (
    <section id="pricing" className="bg-bg2 py-[100px]" ref={ref}>
      <div className="max-w-[1120px] mx-auto px-6 text-center">
        <SectionLabel>PRICING</SectionLabel>
        <h2 className="font-heading text-[36px] sm:text-[44px] font-extrabold leading-tight mb-3">Simple, transparent pricing</h2>
        <p className="text-text2 text-[17px] mb-8">No setup fees. No per-message surprises. Cancel anytime.</p>

        <div className="inline-flex items-center gap-3 mb-14 text-sm">
          <span className={annual ? "text-muted" : "text-foreground font-semibold"}>Monthly</span>
          <button onClick={() => setAnnual(!annual)} className={`relative w-12 h-6 rounded-full transition-colors ${annual ? "bg-primary" : "bg-border"}`}>
            <div className={`absolute top-0.5 w-5 h-5 rounded-full bg-white shadow transition-transform ${annual ? "translate-x-[26px]" : "translate-x-0.5"}`} />
          </button>
          <span className={annual ? "text-foreground font-semibold" : "text-muted"}>Annually <span className="text-success text-xs">(Save 20%)</span></span>
        </div>

        <div className="grid md:grid-cols-3 gap-6 items-start">
          {/* Starter */}
          <PricingCard inView={inView} delay={0} title="Starter" price={`₹${Math.round(4999 * mult).toLocaleString("en-IN")}`} desc="Perfect for small insurance agencies just getting started." features={starterFeatures} cta="Get Started" />

          {/* Growth */}
          <div className="relative">
            <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-primary text-white text-xs font-semibold z-10">Most Popular</span>
            <PricingCard inView={inView} delay={0.1} title="Growth" price={`₹${Math.round(14999 * mult).toLocaleString("en-IN")}`} desc="For growing teams that need full-channel automation." features={growthFeatures} cta="Start Free Trial" highlighted />
          </div>

          {/* Enterprise */}
          <PricingCard inView={inView} delay={0.2} title="Enterprise" price="Custom" desc="Talk to our team" features={enterpriseFeatures} cta="Contact Sales" checkColor="text-purple" />
        </div>
      </div>
    </section>
  );
}

interface PricingCardProps {
  inView: boolean;
  delay: number;
  title: string;
  price: string;
  desc: string;
  features: string[];
  cta: string;
  highlighted?: boolean;
  checkColor?: string;
}

function PricingCard({
  inView,
  delay,
  title,
  price,
  desc,
  features,
  cta,
  highlighted,
  checkColor = "text-primary",
}: PricingCardProps) {
  return (
    <div className={`rounded-[20px] p-8 text-left transition-all duration-500 ${highlighted ? "bg-card border-2 border-primary shadow-[0_0_40px_hsl(var(--primary)/0.15)] scale-[1.02]" : "bg-card border border-border"} ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`} style={{ transitionDelay: `${delay}s` }}>
      <p className="font-heading text-sm text-muted mb-2">{title}</p>
      <p className="font-heading text-[42px] font-extrabold mb-1">{price}</p>
      <p className="text-sm text-muted mb-6">/month</p>
      <p className="text-sm text-text2 mb-6">{desc}</p>
      <ul className="space-y-3 mb-8">
        {features.map((f: string) => <li key={f} className="flex items-start gap-2 text-sm text-text2"><span className={`${checkColor} mt-0.5`}>✓</span>{f}</li>)}
      </ul>
      <button className={`w-full py-3 rounded-lg font-semibold text-sm transition-all duration-200 ${highlighted ? "bg-primary text-white shadow-[0_0_20px_hsl(var(--primary)/0.2)] hover:brightness-110" : "border border-border text-foreground hover:border-primary hover:text-primary"}`}>{cta}</button>
    </div>
  );
}

/* ──────────── FINAL CTA ──────────── */
function FinalCTA({ theme }: { theme: string }) {
  return (
    <section className="bg-background py-[100px]">
      <div className="max-w-[1120px] mx-auto px-6">
        <div className="relative rounded-[28px] border border-border2 p-10 sm:p-16 text-center overflow-hidden" style={{ background: "linear-gradient(135deg, rgba(61,142,240,0.12) 0%, rgba(167,139,250,0.10) 50%, rgba(16,217,138,0.08) 100%)" }}>
          <div className="absolute inset-0 pointer-events-none" style={{ backgroundImage: theme === "dark" ? "radial-gradient(rgba(255,255,255,0.04) 1px, transparent 1px)" : "radial-gradient(rgba(0,0,0,0.03) 1px, transparent 1px)", backgroundSize: "28px 28px" }} />
          <div className="relative z-10">
            <h2 className="font-heading text-[36px] sm:text-[48px] font-extrabold leading-tight mb-4">Ready to stop losing policies<br /><span className="gradient-text">to lapses?</span></h2>
            <p className="text-text2 text-[17px] mb-8 max-w-lg mx-auto">Join 200+ insurance companies using RenewIQ to automate renewals and retain more customers.</p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-4">
              <Link to="/dashboard" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-[10px] bg-primary text-white font-semibold shadow-[0_8px_32px_hsl(var(--primary)/0.2)] hover:-translate-y-0.5 transition-all duration-200">Start Free Trial <ArrowRight size={16} /></Link>
              <button className="px-7 py-3.5 rounded-[10px] border border-border2 text-text2 font-semibold hover:border-primary hover:text-primary transition-all duration-200">Schedule a Demo</button>
            </div>
            <p className="text-[12px] text-muted">No credit card · 14-day trial · Cancel anytime</p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ──────────── FOOTER ──────────── */
function Footer() {
  return (
    <footer className="bg-bg2 border-t border-border pt-16 pb-8">
      <div className="max-w-[1120px] mx-auto px-6">
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2.5 mb-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-cyan flex items-center justify-center"><Shield size={16} className="text-white" /></div>
              <span className="font-heading text-xl font-bold">RenewIQ</span>
            </div>
            <p className="text-[13px] text-muted mb-4 max-w-xs">AI-powered renewal agent for modern insurance teams.</p>
            <div className="flex gap-3">
              {["X", "in", "GH"].map(s => (
                <a key={s} href="#" className="w-8 h-8 rounded-lg bg-card border border-border flex items-center justify-center text-xs text-muted hover:text-primary hover:border-primary transition-colors">{s}</a>
              ))}
            </div>
          </div>
          {[
            { title: "Product", links: ["Features", "Channels", "Pricing", "Changelog", "Roadmap"] },
            { title: "Company", links: ["About", "Blog", "Careers", "Press", "Contact"] },
            { title: "Legal & Support", links: ["Privacy Policy", "Terms of Service", "Security", "Docs", "Status"] },
          ].map(col => (
            <div key={col.title}>
              <h5 className="font-heading text-sm font-semibold mb-4">{col.title}</h5>
              <ul className="space-y-2.5">
                {col.links.map(l => <li key={l}><a href="#" className="text-[13px] text-muted hover:text-foreground transition-colors duration-200">{l}</a></li>)}
              </ul>
            </div>
          ))}
        </div>
        <div className="border-t border-border pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-[12px] text-muted">© 2025 RenewIQ Technologies Pvt. Ltd. All rights reserved.</p>
          <p className="text-[12px] text-muted">🇮🇳 Made in India &nbsp;·&nbsp; IRDAI Compliant &nbsp;·&nbsp; SOC 2 Ready</p>
        </div>
      </div>
    </footer>
  );
}
