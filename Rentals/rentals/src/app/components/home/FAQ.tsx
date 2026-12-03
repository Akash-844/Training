"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronDown, ChevronUp } from "lucide-react";
import Container from "../ui/Container";
import { faqData } from "../../../data/faq";

const FAQ = () => {
  const [activeId, setActiveId] = useState<number | null>(null);

  const toggleFAQ = (id: number) => {
    setActiveId((prev) => (prev === id ? null : id));
  };

  return (
    <section className="py-6 sm:py-8 lg:py-10">
      <Container>
        {/* Section Header */}
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-xl font-semibold sm:text-2xl">Questions</h2>

          <Link
            href="#"
            className="flex shrink-0 items-center gap-2 font-semibold"
          >
            All questions <ArrowRight size={18} />
          </Link>
        </div>

        {/* FAQ Items */}
        <div className="mt-4 divide-y divide-border">
          {faqData.map((faq) => (
            <div key={faq.id} className="py-4">
              <button
                type="button"
                onClick={() => toggleFAQ(faq.id)}
                aria-expanded={activeId === faq.id}
                className="flex w-full cursor-pointer items-center justify-between gap-4 text-left"
              >
                <span className="text-base font-semibold sm:text-lg">
                  {faq.question}
                </span>

                {activeId === faq.id ? (
                  <ChevronUp size={20} className="shrink-0" />
                ) : (
                  <ChevronDown size={20} className="shrink-0" />
                )}
              </button>

              {activeId === faq.id && (
                <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
                  {faq.answer}
                </p>
              )}
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default FAQ;
