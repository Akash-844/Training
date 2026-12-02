import Link from "next/link";
import Container from "../ui/Container";
import { ArrowRight } from "lucide-react";
import Image from "next/image";

const recentItems = [
  {
    id: 1,
    label: "Cameras",
    image: "/images/home/camera.png"
  },
  {
    id: 2,
    label: "Camping",
    image: "/images/home/tent.png"
  },
  {
    id: 3,
    label: "Power Tools",
    image: "/images/home/drills.png"
  },
  {
    id: 4,
    label: "Speakers",
    image: "/images/home/camera.png"
  },
  {
    id: 5,
    label: "Gaming",
    image: "/images/home/camera.png"
  },
  {
    id: 6,
    label: "Sports",
    image: "/images/home/camera.png"
  },
  {
    id: 7,
    label: "Projectors",
    image: "/images/home/camera.png"
  },
  {
    id: 8,
    label: "Party & Events",
    image: "/images/home/camera.png"
  }
];

const RecentCategories = () => {
  return (
    <section className="bg-background py-6 sm:py-8 lg:py-10">
      <Container>
        <div className="relative mb-5 sm:mb-6">
          <h1 className="text-xl font-bold text-foreground sm:text-2xl">
            Rent across India
          </h1>

          <p className="mt-1 text-sm text-muted sm:text-base">
            Things people near you lend out
          </p>

          <Link
            href="/browse"
            className="mt-3 flex w-fit items-center gap-2 text-sm font-semibold text-foreground hover:underline sm:absolute sm:right-0 sm:top-0 sm:mt-0 sm:text-base"
          >
            See All
            <ArrowRight size={18} />
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4 lg:grid-cols-6 xl:grid-cols-8">
          {recentItems.map((recent) => (
            <div key={recent.id} className="group min-w-0 cursor-pointer">
              <div className="relative aspect-square w-full overflow-hidden rounded-xl bg-surface sm:rounded-2xl">
                <Image
                  src={recent.image}
                  alt={recent.label}
                  fill
                  sizes="(min-width: 1280px) 12.5vw, (min-width: 1024px) 16.7vw, (min-width: 640px) 25vw, 50vw"
                  className="object-contain p-3 transition-transform duration-300 group-hover:scale-105 sm:p-4"
                />
              </div>

              <h3 className="mt-2 text-center text-sm font-medium text-foreground hover:underline sm:text-base">
                {recent.label}
              </h3>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default RecentCategories;
