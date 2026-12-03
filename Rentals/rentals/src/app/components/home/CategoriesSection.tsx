import Container from "../ui/Container";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export type RentalItem = {
  id: number;
  name: string;
  image: string;
};

type CategorySectionProps = {
  title: string;
  count: number;
  items: RentalItem[];
};

const CategorySection = ({ title, count, items }: CategorySectionProps) => {
  return (
    <section className="bg-background py-4 sm:py-5 lg:py-6">
      <Container>
        {/* Section Header */}
        <div className="relative mb-4">
          <h2 className="text-xl font-semibold text-foreground sm:text-2xl">
            {title}
          </h2>

          <p className="mt-1 text-sm text-muted sm:text-base">
            {count} across India
          </p>

          <Link
            href="#"
            className="mt-3 flex w-fit items-center gap-2 font-medium text-foreground hover:underline sm:absolute sm:right-0 sm:top-1/2 sm:mt-0 sm:-translate-y-1/2"
          >
            See all
            <ArrowRight size={18} />
          </Link>
        </div>

        {/* Category Grid */}
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {items.map((item) => (
            <Link key={item.id} href="#" className="group min-w-0">
              {/* Category Image */}
              <div className="relative aspect-square overflow-hidden rounded-2xl border border-border bg-[#f7f1e5]">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  loading="eager"
                  sizes="(min-width: 768px) 25vw, 50vw"
                  className="object-contain transition-transform duration-300 group-hover:scale-105"
                />
              </div>

              {/* Category Name */}
              <h3 className="mt-2 text-sm text-foreground group-hover:underline sm:text-base">
                {item.name}
              </h3>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default CategorySection;
