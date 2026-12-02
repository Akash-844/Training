"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Container from "../ui/Container";

const rentalItems = [
  {
    label: "Camera",
    image: "/images/home/camera.png"
  },
  {
    label: "Tent",
    image: "/images/home/tent.png"
  },
  {
    label: "Drill",
    image: "/images/home/drills.png"
  }
];

export default function Hero() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % rentalItems.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const currentItem = rentalItems[currentIndex];

  return (
    <section className="bg-black py-12 text-gray-300 lg:py-16">
      <Container>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
          <div className="flex flex-col gap-6">
            <p className="text-lg font-medium lg:text-xl">
              Rent things from people near you — cameras, tents, speakers and
              more
            </p>

            <h1 className="text-5xl font-bold tracking-tight text-white sm:text-6xl lg:text-6xl">
              Rent a <br />
              <span className="text-yellow-500">{currentItem.label}</span>
            </h1>

            <p className="max-w-xl text-lg leading-relaxed lg:text-xl">
              From people near you, across India. Pick it up yourself. Rental
              holds the deposit.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                className="cursor-pointer rounded-2xl bg-yellow-500 px-6 py-4 font-semibold text-black hover:bg-yellow-600"
              >
                Browse rentals
              </button>

              <button
                type="button"
                className="cursor-pointer rounded-2xl border-2 border-gray-700 px-6 py-4 font-semibold text-white hover:bg-white/10"
              >
                List your things
              </button>
            </div>
          </div>

          <div className="relative h-45 w-full lg:h-90">
            <Image
              src={currentItem.image}
              alt={currentItem.label}
              fill
              loading="eager"
              sizes="(min-width: 1024px) 50vw, 50vw"
              className="object-contain"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
