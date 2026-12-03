import Container from "../ui/Container";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const rentcity = [
  { id: 1, city: "Hyderabad" },
  { id: 2, city: "Bengaluru" },
  { id: 3, city: "Mumbai" },
  { id: 4, city: "Delhi NCR" },
  { id: 5, city: "Chennai" },
  { id: 6, city: "Pune" },
  { id: 7, city: "Kolkata" },
  { id: 8, city: "Ahmedabad" },
  { id: 9, city: "Jaipur" },
  { id: 10, city: "Kochi" }
];

const RentByCity = () => {
  return (
    <section className="bg-background py-6 sm:py-8 lg:py-10">
      <Container>
        {/* Section Header */}
        <div className="relative mb-6">
          <h2 className="text-xl font-bold text-foreground sm:text-2xl">
            Rent by city
          </h2>

          <p className="mt-1 text-sm text-muted sm:text-base">
            Rental is open all over India
          </p>

          <Link
            href="#"
            className="mt-3 flex w-fit items-center gap-2 text-sm font-semibold text-foreground hover:underline sm:absolute sm:right-0 sm:top-0 sm:mt-0 sm:text-base"
          >
            All cities
            <ArrowRight size={18} />
          </Link>
        </div>

        {/* City List */}
        <div className="flex flex-wrap gap-3">
          {rentcity.map((rent) => (
            <Link
              key={rent.id}
              href="#"
              className="rounded-xl border border-border px-5 py-3 text-sm font-medium text-foreground transition-colors hover:bg-surface sm:text-base"
            >
              {rent.city}
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default RentByCity;
