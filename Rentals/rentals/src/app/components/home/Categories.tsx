import Link from "next/link";
import Container from "../ui/Container";
import { ArrowRight } from "lucide-react";
import Image from "next/image";

const categoriesItems = [
  {
    id: 1,
    name: "Cameras",
    image: "/images/home/camerac.jpg",
    description: "~1 km · Hyderabad · Miyapur",
    price: "1,500",
    deposite: "₹1,500 deposit, held by rentals"
  },
  {
    id: 2,
    name: "Camping",
    image: "/images/home/camerac.jpg",
    description: "~1 km · Hyderabad · Miyapur",
    price: "1,500",
    deposite: "₹1,500 deposit, held by rentals"
  },
  {
    id: 3,
    name: "Tools",
    image: "/images/home/camerac.jpg",
    description: "~1 km · Hyderabad · Miyapur",
    price: "1,500",
    deposite: "₹1,500 deposit, held by rentals"
  },
  {
    id: 4,
    name: "Electronics",
    image: "/images/home/camerac.jpg",
    description: "~1 km · Hyderabad · Miyapur",
    price: "1,500",
    deposite: "₹1,500 deposit, held by rentals"
  },
  {
    id: 5,
    name: "Sports",
    image: "/images/home/camerac.jpg",
    description: "~1 km · Hyderabad · Miyapur",
    price: "1,500",
    deposite: "₹1,500 deposit, held by rentals"
  },
  {
    id: 6,
    name: "Party & Events",
    image: "/images/home/camerac.jpg",
    description: "~1 km · Hyderabad · Miyapur",
    price: "1,500",
    deposite: "₹1,500 deposit, held by rentals"
  },
  {
    id: 7,
    name: "Tools",
    image: "/images/home/camerac.jpg",
    description: "~1 km · Hyderabad · Miyapur",
    price: "1,500",
    deposite: "₹1,500 deposit, held by rentals"
  },
  {
    id: 8,
    name: "Electronics",
    image: "/images/home/camerac.jpg",
    description: "~1 km · Hyderabad · Miyapur",
    price: "1,500",
    deposite: "₹1,500 deposit, held by rentals"
  },
  {
    id: 9,
    name: "Sports",
    image: "/images/home/camerac.jpg",
    description: "~1 km · Hyderabad · Miyapur",
    price: "1,500",
    deposite: "₹1,500 deposit, held by rentals"
  },
  {
    id: 10,
    name: "Party & Events",
    image: "/images/home/camerac.jpg",
    description: "~1 km · Hyderabad · Miyapur",
    price: "1,500",
    deposite: "₹1,500 deposit, held by rentals"
  }
];

const Categories = () => {
  return (
    <section className="bg-background py-6 sm:py-8 lg:py-10">
      <Container>
        {/* Section Header */}
        <div className="mb-5 flex flex-col gap-3 sm:mb-6 sm:flex-row sm:items-start sm:justify-between">
          <div className="min-w-0">
            <h2 className="text-lg font-bold text-foreground sm:text-xl lg:text-2xl">
              Rent near you in Hyderabad
            </h2>

            <p className="mt-1 text-sm text-muted sm:text-base">
              57 Listings ·{" "}
              <span className="cursor-pointer font-medium text-foreground underline underline-offset-4">
                Change Place
              </span>
            </p>
          </div>

          <Link
            href="/browse"
            className="flex w-fit shrink-0 items-center gap-2 text-sm font-semibold text-foreground hover:underline sm:text-base"
          >
            See all
            <ArrowRight size={18} className="shrink-0" />
          </Link>
        </div>

        {/* Rental Cards */}
        <div className="grid grid-cols-2 gap-x-3 gap-y-6 sm:gap-x-4 sm:gap-y-8 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {categoriesItems.map((categories) => (
            <div key={categories.id} className="group min-w-0">
              {/* Product Image */}
              <div className="relative aspect-square w-full overflow-hidden rounded-xl bg-surface sm:rounded-2xl">
                <Image
                  src={categories.image}
                  alt={categories.name}
                  fill
                  sizes="(min-width: 1280px) 20vw, (min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>

              {/* Product Name */}
              <Link href="#">
                <h3 className="mt-2 text-sm font-semibold wrap-break-word text-foreground hover:underline sm:mt-3 sm:text-base">
                  {categories.name}
                </h3>
              </Link>

              {/* Location */}
              <p className="mt-1 text-xs wrap-break-word text-muted sm:text-sm">
                {categories.description}
              </p>

              {/* Rental Price */}
              <p className="mt-2 text-base font-bold text-foreground sm:text-lg">
                ₹{categories.price}
                <span className="text-xs font-normal text-muted sm:text-sm">
                  /day
                </span>
              </p>

              {/* Deposit */}
              <p className="mt-1 text-xs leading-relaxed wrap-break-word text-muted sm:text-sm">
                {categories.deposite}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default Categories;
