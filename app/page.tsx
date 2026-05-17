export default function Home() {
  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-4xl mx-auto px-6 pt-24 pb-20 text-center">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          For DevOps &amp; SRE Teams
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-6">
          AI-Guided Incident Response<br />
          <span className="text-[#58a6ff]">with Automated Playbooks</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-2xl mx-auto mb-10">
          Stop scrambling during outages. Get instant AI-powered step-by-step response guidance, pre-built communication templates, and structured runbooks tailored to your incident patterns — so your team resolves issues faster and communicates clearly under pressure.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-4 rounded-lg text-lg transition-colors duration-200"
        >
          Start Responding Smarter — $59/mo
        </a>
        <p className="mt-4 text-sm text-[#8b949e]">Cancel anytime. No lock-in.</p>
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-6 text-left">
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <div className="text-2xl mb-3">🔍</div>
            <h3 className="font-semibold text-white mb-2">Pattern Recognition</h3>
            <p className="text-sm text-[#8b949e]">AI analyzes your error logs and monitoring alerts to identify incident types and surface the right playbook instantly.</p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <div className="text-2xl mb-3">📋</div>
            <h3 className="font-semibold text-white mb-2">Automated Playbooks</h3>
            <p className="text-sm text-[#8b949e]">Step-by-step runbooks generated for each incident type — from database outages to API failures and security events.</p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <div className="text-2xl mb-3">📣</div>
            <h3 className="font-semibold text-white mb-2">Comms Templates</h3>
            <p className="text-sm text-[#8b949e]">Pre-written stakeholder updates, status page messages, and postmortem drafts ready to send in seconds.</p>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-md mx-auto px-6 pb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-2xl p-8 text-center">
          <p className="text-[#58a6ff] font-semibold uppercase tracking-widest text-xs mb-4">Pro Plan</p>
          <p className="text-5xl font-bold text-white mb-2">$59<span className="text-xl font-normal text-[#8b949e]">/mo</span></p>
          <p className="text-[#8b949e] text-sm mb-8">Everything you need to respond faster</p>
          <ul className="text-left space-y-3 mb-8">
            {[
              "Unlimited incident playbooks",
              "AI pattern analysis & classification",
              "Communication templates library",
              "Real-time team collaboration",
              "Monitoring tool integrations",
              "Postmortem auto-drafting",
              "Priority email support"
            ].map((f) => (
              <li key={f} className="flex items-center gap-3 text-sm">
                <span className="text-[#58a6ff] font-bold">✓</span>
                <span>{f}</span>
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-6 py-3 rounded-lg transition-colors duration-200"
          >
            Get Started Now
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-10">Frequently Asked Questions</h2>
        <div className="space-y-6">
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <h3 className="font-semibold text-white mb-2">How does the AI know which playbook to use?</h3>
            <p className="text-sm text-[#8b949e]">You connect your monitoring tools (Datadog, PagerDuty, Grafana, etc.) and the AI classifies incoming alerts by pattern, severity, and affected service — then surfaces the matching runbook automatically.</p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <h3 className="font-semibold text-white mb-2">Can I customize the playbooks for my stack?</h3>
            <p className="text-sm text-[#8b949e]">Yes. Every playbook is fully editable. You can tailor steps, add your own runbooks, and train the AI on your team's past incidents to improve future recommendations.</p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <h3 className="font-semibold text-white mb-2">Is there a free trial?</h3>
            <p className="text-sm text-[#8b949e]">We offer a 14-day money-back guarantee. If you're not resolving incidents faster within two weeks, we'll refund you — no questions asked.</p>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#30363d] text-center py-8 text-xs text-[#8b949e]">
        © {new Date().getFullYear()} Incident Response Playbook AI. All rights reserved.
      </footer>
    </main>
  )
}
