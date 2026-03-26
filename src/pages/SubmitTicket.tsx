import { useState } from "react";
import { toast } from "sonner";
import { Send, CheckCircle, ChevronDown, Phone } from "lucide-react";

const faqs = [
  {
    q: "How does Skrapper work?",
    a: "Fill the form for your favourite platform, pay the fixed price according to your needs, and get your fresh leads delivered in under the given time.",
  },
  {
    q: "What fields are included in the Apollo CSV?",
    a: "First Name, Last Name, Email, Phone, Company, Title, LinkedIn URL, Location, Industry, and more — fully enriched data ready for outreach.",
  },
  {
    q: "Do you provide leads from other sources?",
    a: "Yes! We scrape from Apollo, LinkedIn, Clutch, Google Maps, and more. Check skrapper.co for all available sources.",
  },
  {
    q: "How long does delivery take?",
    a: "Depending on volume: 1K leads in 30 min–1 hour, up to 50K leads in 24–72 hours. Fast delivery add-ons are available.",
  },
  {
    q: "Are the emails validated?",
    a: "Yes, all emails go through validation checks. We deliver high-quality, verified data to keep your bounce rates low.",
  },
];

export default function SubmitTicket() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    whatsapp: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState<{
    ticketId: string;
    email: string;
  } | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.whatsapp || !form.message) {
      toast.error("Please fill in all fields");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/tickets", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();

      if (!res.ok) {
        toast.error(data.message || "Something went wrong");
        return;
      }

      setSubmitted({ ticketId: data.ticket.ticketId, email: data.ticket.email });
      toast.success("Ticket created! Check your email for confirmation.");
    } catch {
      toast.error("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full px-4 py-3 rounded-lg bg-[#141414] border border-[#2a2a2a] text-white placeholder-neutral-500 focus:outline-none focus:ring-1 focus:ring-white/30 focus:border-white/30 transition";

  if (submitted) {
    return (
      <div className="min-h-screen bg-[#0a0a0a] flex flex-col">
        <nav className="flex items-center justify-between px-8 py-4 border-b border-[#1a1a1a]">
          <div className="flex items-center gap-3">
            <span className="text-white font-bold text-lg tracking-tight">SKRAPPER</span>
            <span className="text-neutral-600">|</span>
            <span className="text-neutral-400 text-sm">Support</span>
          </div>
        </nav>

        <div className="flex-1 flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-[#111] border border-[#222] rounded-xl p-8 text-center">
            <div className="mx-auto mb-6 w-14 h-14 rounded-full bg-emerald-500/10 flex items-center justify-center">
              <CheckCircle className="w-7 h-7 text-emerald-400" />
            </div>
            <h2 className="text-2xl font-bold text-white mb-2">Ticket Created!</h2>
            <p className="text-neutral-400 mb-6">
              Your ticket{" "}
              <span className="text-white font-mono font-bold">{submitted.ticketId}</span>{" "}
              has been submitted.
            </p>
            <div className="bg-[#0a0a0a] rounded-lg p-4 mb-6 border border-[#222]">
              <p className="text-sm text-neutral-400">
                Confirmation sent to{" "}
                <span className="text-white font-medium">{submitted.email}</span>
              </p>
            </div>
            <button
              onClick={() => {
                setSubmitted(null);
                setForm({ name: "", email: "", whatsapp: "", message: "" });
              }}
              className="w-full py-3 rounded-lg bg-white text-black font-semibold hover:bg-neutral-200 transition-colors"
            >
              Submit Another Ticket
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a] flex flex-col">
      {/* Nav */}
      <nav className="flex items-center justify-between px-8 py-4 border-b border-[#1a1a1a]">
        <div className="flex items-center gap-3">
          <span className="text-white font-bold text-lg tracking-tight">SKRAPPER</span>
          <span className="text-neutral-600">|</span>
          <span className="text-neutral-400 text-sm">Support</span>
        </div>
      </nav>

      {/* Content: 2-column layout */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-[1fr,1fr] gap-0">
        {/* LEFT — Form */}
        <div className="px-8 lg:px-16 py-10 lg:border-r border-[#1a1a1a] flex justify-end">
          <div className="w-full max-w-lg">
            <div className="mb-6">
              <h1 className="text-3xl font-bold text-white mb-2">Submit a support ticket.</h1>
              <p className="text-neutral-500">
                Describe your issue, fill in your details — we'll get back to you.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <h3 className="text-xs font-semibold text-neutral-400 uppercase tracking-widest mb-3">
                  Your Details
                </h3>
                <div className="space-y-4">
                  <div>
                    <label className="text-xs font-semibold text-neutral-300 uppercase tracking-wider mb-1.5 block">
                      Full Name
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. John Smith"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className={inputClass}
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-semibold text-neutral-300 uppercase tracking-wider mb-1.5 block">
                        Email
                      </label>
                      <input
                        type="email"
                        placeholder="you@company.com"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-neutral-300 uppercase tracking-wider mb-1.5 block">
                        WhatsApp
                      </label>
                      <input
                        type="tel"
                        placeholder="+15550000000"
                        value={form.whatsapp}
                        onChange={(e) => setForm({ ...form, whatsapp: e.target.value })}
                        className={inputClass}
                      />
                    </div>
                  </div>
                </div>
              </div>

              <hr className="border-[#1a1a1a]" />

              <div>
                <h3 className="text-xs font-semibold text-neutral-400 uppercase tracking-widest mb-3">
                  Message
                </h3>
                <textarea
                  placeholder="Describe your issue in detail..."
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className={`${inputClass} resize-none`}
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 rounded-lg bg-white text-black font-semibold hover:bg-neutral-200 disabled:opacity-50 transition-colors flex items-center justify-center gap-2"
              >
                {loading ? (
                  <div className="w-5 h-5 border-2 border-black/20 border-t-black rounded-full animate-spin" />
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    Submit Ticket
                  </>
                )}
              </button>
            </form>

            <p className="text-xs text-neutral-600 mt-8">
              &copy; {new Date().getFullYear()} Koldify. All rights reserved.
            </p>
          </div>
        </div>

        {/* RIGHT — FAQs + Contact */}
        <div className="px-8 lg:px-16 py-10 bg-[#0d0d0d]">
          <div className="max-w-md">
            {/* Instant Contact */}
            <div className="mb-10 p-5 rounded-xl bg-[#141414] border border-[#2a2a2a]">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center">
                  <Phone className="w-4 h-4 text-white" />
                </div>
                <div>
                  <p className="text-white font-semibold text-sm">Need an instant reply?</p>
                  <p className="text-neutral-500 text-xs">Contact Brandon directly</p>
                </div>
              </div>
              <a
                href="https://wa.me/16478882391"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-white font-mono text-sm hover:text-neutral-300 transition-colors"
              >
                +1 (647) 888-2391
              </a>
            </div>

            {/* FAQs */}
            <div>
              <h2 className="text-xs font-semibold text-neutral-400 uppercase tracking-widest mb-5">
                Frequently Asked Questions
              </h2>
              <div className="space-y-2">
                {faqs.map((faq, i) => (
                  <div key={i} className="border border-[#1a1a1a] rounded-lg overflow-hidden">
                    <button
                      type="button"
                      onClick={() => setOpenFaq(openFaq === i ? null : i)}
                      className="w-full flex items-center justify-between px-4 py-3 text-left text-sm text-white hover:bg-[#141414] transition-colors"
                    >
                      {faq.q}
                      <ChevronDown
                        className={`w-4 h-4 text-neutral-500 shrink-0 transition-transform ${
                          openFaq === i ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {openFaq === i && (
                      <div className="px-4 pb-3 text-sm text-neutral-400">
                        {faq.a}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
