import { useState } from "react";
import { toast } from "sonner";
import { Send, CheckCircle, Plus, Minus, ArrowRight, Phone } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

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
  const [openFaq, setOpenFaq] = useState<number | null>(0);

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
    "w-full px-5 py-3.5 rounded-2xl bg-[#141414] border border-[#2a2a2a] text-white placeholder-neutral-600 focus:outline-none focus:ring-2 focus:ring-white/10 transition-all text-[15px]";

  if (submitted) {
    return (
      <div className="min-h-screen bg-[#0a0a0a] flex flex-col">
        <nav className="flex items-center justify-between px-8 py-5 border-b border-[#1a1a1a]">
          <div className="flex items-center gap-3">
            <span className="text-white font-bold text-lg tracking-tight">SKRAPPER</span>
            <span className="text-neutral-600">|</span>
            <span className="text-neutral-400 text-sm">Support</span>
          </div>
        </nav>

        <div className="flex-1 flex items-center justify-center p-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="w-full max-w-md bg-[#111] border border-[#222] rounded-[32px] p-10 text-center"
          >
            <div className="mx-auto mb-6 w-14 h-14 rounded-full bg-white/5 flex items-center justify-center">
              <CheckCircle className="w-7 h-7 text-white" />
            </div>
            <h2 className="text-2xl font-bold text-white mb-2">Ticket Created!</h2>
            <p className="text-neutral-400 mb-6">
              Your ticket{" "}
              <span className="text-white font-mono font-bold">{submitted.ticketId}</span>{" "}
              has been submitted.
            </p>
            <div className="bg-[#0a0a0a] rounded-2xl p-4 mb-6 border border-[#222]">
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
              className="w-full py-4 rounded-full bg-white text-black font-semibold hover:bg-neutral-200 transition-colors flex items-center justify-center gap-2 group"
            >
              Submit Another Ticket
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a] flex flex-col">
      {/* Nav */}
      <nav className="flex items-center justify-between px-8 py-5 border-b border-[#1a1a1a]">
        <div className="flex items-center gap-3">
          <span className="text-white font-bold text-lg tracking-tight">SKRAPPER</span>
          <span className="text-neutral-600">|</span>
          <span className="text-neutral-400 text-sm">Support</span>
        </div>
      </nav>

      {/* Main Content */}
      <section className="flex-1 py-16 md:py-24 px-6 md:px-12 lg:px-24">
        <div className="max-w-[1440px] mx-auto">

          {/* Header */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-8 pb-4">
            <div>
              <div className="flex items-center gap-2 mb-6">
                <div className="w-2 h-2 rounded-full bg-white" />
                <span className="text-[12px] font-bold tracking-[0.1em] text-neutral-400 uppercase">
                  Support
                </span>
              </div>
              <h2 className="text-white text-[32px] md:text-[48px] font-medium leading-[1.1] tracking-tight">
                Everything you wanted <br className="hidden md:block" /> to ask.
              </h2>
            </div>
            <a
              href="https://wa.me/16478882391"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#1a1a1a] border border-[#2a2a2a] text-white px-8 py-3 rounded-full font-semibold transition-all hover:bg-white hover:text-black text-[14px] whitespace-nowrap mb-2 flex items-center gap-2"
            >
              <Phone className="w-4 h-4" />
              Contact Brandon
            </a>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">

            {/* LEFT — Ticket Form Card */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-[#111] border border-[#222] rounded-[32px] p-8 md:p-10"
            >
              <h3 className="text-[28px] md:text-[32px] font-medium text-white mb-8">
                Submit a Ticket
              </h3>

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Name */}
                <div>
                  <label className="block text-[14px] font-semibold text-white mb-2">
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

                {/* Email + WhatsApp Row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[14px] font-semibold text-white mb-2">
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
                    <label className="block text-[14px] font-semibold text-white mb-2">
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

                {/* Message */}
                <div>
                  <label className="block text-[14px] font-semibold text-white mb-2">
                    Message
                  </label>
                  <textarea
                    placeholder="Describe your issue in detail..."
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className={cn(inputClass, "min-h-[140px] resize-none")}
                  />
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-white hover:bg-neutral-200 text-black py-5 rounded-full font-semibold text-[16px] flex items-center justify-center gap-2 transition-all duration-300 group disabled:opacity-50"
                >
                  {loading ? (
                    <div className="w-5 h-5 border-2 border-black/20 border-t-black rounded-full animate-spin" />
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      Send Message
                      <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                    </>
                  )}
                </button>
              </form>
            </motion.div>

            {/* RIGHT — FAQ Accordion */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="flex flex-col"
            >
              <div className="flex flex-col gap-0">
                {faqs.map((faq, i) => (
                  <div key={i} className="py-6 border-b border-[#1a1a1a] last:border-b-0">
                    <button
                      type="button"
                      onClick={() => setOpenFaq(openFaq === i ? null : i)}
                      className="w-full flex items-center justify-between text-left group"
                    >
                      <span className={cn(
                        "text-[16px] md:text-[18px] font-medium transition-colors duration-300",
                        openFaq === i ? "text-white" : "text-neutral-400"
                      )}>
                        {faq.q}
                      </span>
                      <div className={cn(
                        "w-8 h-8 rounded-full border flex items-center justify-center transition-all duration-300 shrink-0 ml-4",
                        openFaq === i
                          ? "bg-white border-white text-black"
                          : "border-[#333] text-neutral-500"
                      )}>
                        {openFaq === i ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                      </div>
                    </button>

                    <AnimatePresence>
                      {openFaq === i && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.4, ease: [0.04, 0.62, 0.23, 0.98] }}
                          className="overflow-hidden"
                        >
                          <p className="pt-4 text-neutral-500 text-[15px] leading-relaxed max-w-[90%]">
                            {faq.a}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ))}
              </div>

              {/* Contact Card */}
              <div className="mt-10 p-6 rounded-[24px] bg-[#111] border border-[#222]">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center">
                    <Phone className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <p className="text-white font-semibold text-[15px]">Need an instant reply?</p>
                    <p className="text-neutral-500 text-[13px]">Contact Brandon directly</p>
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

              <p className="text-xs text-neutral-600 mt-10">
                &copy; {new Date().getFullYear()} Koldify. All rights reserved.
              </p>
            </motion.div>

          </div>
        </div>
      </section>
    </div>
  );
}
