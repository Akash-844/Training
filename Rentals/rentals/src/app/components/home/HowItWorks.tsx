import React from "react";
import Container from "../ui/Container";
import Link from "next/link";
import {
  ArrowBigDownDashIcon,
  ArrowRight,
  CalendarCheck,
  StoreIcon
} from "lucide-react";

const steps = [
  {
    id: 1,
    icon: CalendarCheck,
    title: "Book and pay in the app",
    description:
      " You pay the owner's price and a refundable deposit, which Lumo holds. The total is shown before you pay"
  },
  {
    id: 2,
    icon: StoreIcon,
    title: "Pick it up from the owner",
    description:
      "Meet them in their area. You both photograph the item at handover"
  },
  {
    id: 3,
    icon: ArrowBigDownDashIcon,
    title: "Return it",
    description:
      "Photos again at return. Lumo settles the deposit after the owner confirms the return"
  }
];
const HowItWorks = () => {
  return (
    <section className="py-4 sm:py-8 lg:py-10">
      <Container>
        {/* Section Header */}
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-lg font-semibold sm:text-2xl">
            How renting works
          </h2>

          <Link
            href="/how-it-works"
            className="flex shrink-0 items-center gap-2 font-bold"
          >
            More <ArrowRight size={18} />
          </Link>
        </div>

        {/* Steps */}
        <div className="mt-4 flex flex-col">
          {steps.map((step, index) => (
            <div key={step.id} className="flex items-start gap-3 py-3 sm:gap-4">
              <step.icon size={28} className="mt-1 shrink-0" />

              <div
                className={`min-w-0 flex-1 pb-5 ${
                  index !== steps.length - 1 ? "border-b border-border" : ""
                }`}
              >
                <h3 className="text-base font-semibold sm:text-lg">
                  {step.title}
                </h3>

                <p className="mt-1 text-sm sm:text-base">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
};
export default HowItWorks;
