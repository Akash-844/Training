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
    <div>
      <section className="bg-background py-8 lg:py-10">
        <Container>
          <div className="relative mb-6">
            <h2 className="text-xl font-bold text-foreground sm:text-xl">
              Rent near you in Hyderabad
            </h2>

            <p className="mt-1 text-sm text-muted sm:text-base">
              57 Listing .{" "}
              <span className="cursor-pointer font-medium text-foreground underline underline-offset-4">
                Change Place
              </span>
            </p>

            <Link
              href="/browse"
              className="mt-3 flex w-fit items-center gap-2 font-semibold text-foreground hover:underline sm:absolute sm:right-0 sm:top-0 sm:mt-0"
            >
              See all
              <ArrowRight size={18} />
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
            {categoriesItems.map((categories) => (
              <div key={categories.id} className="group min-w-0">
                <div className="relative aspect-square w-full overflow-hidden rounded-2xl bg-surface">
                  <Image
                    src={categories.image}
                    alt={categories.name}
                    fill
                    sizes="(min-width: 1280px) 20vw, (min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>

                <Link href="#">
                  <h3 className="mt-3 truncate text-base font-semibold text-foreground hover:underline">
                    {categories.name}
                  </h3>
                </Link>

                <p className="mt-1 truncate text-sm text-muted">
                  {categories.description}
                </p>

                <p className="mt-2 text-lg font-bold text-foreground">
                  ₹{categories.price}
                  <span className="text-sm font-normal text-muted">/day</span>
                </p>
                <p className="text-gray-500">{categories.deposite}</p>
              </div>
            ))}

            <p></p>
          </div>
        </Container>
      </section>
    </div>
  );
};

export default Categories;
