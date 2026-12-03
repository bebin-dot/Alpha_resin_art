"use client";

import { useState } from "react";
import { CheckCircle2, MessageCircle, Mail } from "lucide-react";

export function VipSignup() {
  const [channel, setChannel] = useState<"whatsapp" | "email">("whatsapp");
  const [contact, setContact] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contact.trim()) return;
    setSubmitted(true);
  };

  return (
    <div className="rounded-3xl border border-[#E7E1D6] bg-gradient-to-br from-[#0A3D42] via-[#0F5E63] to-[#134E52] p-6 text-[#FAF8F5] shadow-xl sm:p-10">
      <div className="mx-auto max-w-2xl text-center">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-xs font-medium tracking-wider uppercase text-[#F4EBD4]">
          Studio Drop Alerts &amp; 10% First Order Code
        </span>
        <h2 className="font-display mt-3 text-3xl font-semibold sm:text-4xl">
          Join the Alpha Collector List
        </h2>
        <p className="mt-2 text-sm text-[#D8E7E8] sm:text-base">
          Get early access to small-batch geode pours, festive gift sets, and a
          welcome <strong className="text-[#F4EBD4]">ALPHA10</strong> code—delivered via WhatsApp or email.
        </p>

        {submitted ? (
          <div className="mt-6 inline-flex items-center gap-2.5 rounded-2xl border border-white/20 bg-white/15 px-5 py-3.5 text-sm font-medium text-white">
            <CheckCircle2 className="h-5 w-5 text-[#F4EBD4]" />
            <span>
              You&apos;re on the list! Use code <strong>ALPHA10</strong> on your first order.
            </span>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 space-y-3">
            <div className="inline-flex rounded-full bg-black/20 p-1 text-xs font-medium">
              <button
                type="button"
                onClick={() => setChannel("whatsapp")}
                className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 transition ${
                  channel === "whatsapp"
                    ? "bg-white text-[#0A3D42]"
                    : "text-[#D8E7E8] hover:text-white"
                }`}
              >
                <MessageCircle className="h-3.5 w-3.5" />
                WhatsApp Updates
              </button>
              <button
                type="button"
                onClick={() => setChannel("email")}
                className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 transition ${
                  channel === "email"
                    ? "bg-white text-[#0A3D42]"
                    : "text-[#D8E7E8] hover:text-white"
                }`}
              >
                <Mail className="h-3.5 w-3.5" />
                Email Newsletter
              </button>
            </div>

            <div className="mx-auto flex max-w-md flex-col gap-2.5 sm:flex-row">
              <input
                type={channel === "email" ? "email" : "tel"}
                required
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                placeholder={
                  channel === "whatsapp"
                    ? "Enter 10-digit WhatsApp number"
                    : "Enter your email address"
                }
                className="flex-1 rounded-full border border-white/25 bg-white/95 px-5 py-3 text-sm text-[#1C1917] placeholder:text-[#78716C] focus:outline-none"
              />
              <button
                type="submit"
                className="rounded-full bg-[#C59B43] px-6 py-3 text-sm font-semibold text-[#1C1917] transition hover:bg-[#D4AD56]"
              >
                Join Now
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
