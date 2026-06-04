"use client";
import { useState } from "react";
import { ChevronDown } from "lucide-react";

interface FAQ {
  question: string;
  answer: string;
}

interface Props {
  faqs: FAQ[];
  title?: string;
}

export default function FAQAccordion({ faqs, title = "Frequently Asked Questions" }: Props) {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <div className="my-8">
      <h2 className="font-display text-2xl font-bold text-bark-800 mb-5">{title}</h2>
      <div className="space-y-2">
        {faqs.map((faq, i) => (
          <div key={i} className="border border-cream-300 rounded-xl overflow-hidden bg-white">
            <button
              onClick={() => setOpen(open === i ? null : i)}
              className="w-full flex items-center justify-between px-5 py-4 text-left hover:bg-cream-100 transition-colors"
            >
              <span className="font-semibold text-bark-800 text-sm pr-4">{faq.question}</span>
              <ChevronDown
                size={18}
                className={`text-terracotta-500 shrink-0 transition-transform ${open === i ? "rotate-180" : ""}`}
              />
            </button>
            {open === i && (
              <div className="px-5 pb-4 text-sm text-bark-600 leading-relaxed border-t border-cream-200">
                <div className="pt-3">{faq.answer}</div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
