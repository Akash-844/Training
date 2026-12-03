import Image from "next/image";
import Container from "../ui/Container";
import rent from "../../../../public/images/home/rent-Anything.png";

const Rentout = () => {
  return (
    <section className="py-6 sm:py-8 lg:py-10">
      <Container>
        <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-2 lg:gap-10">
          <div className="w-full overflow-hidden rounded-xl">
            <Image
              src={rent}
              alt="Rental equipment"
              className="h-auto w-full object-cover"
            />
          </div>

          <div className="flex flex-col items-start">
            <h2 className="text-xl font-bold sm:text-2xl">
              Rent out what you already own
            </h2>

            <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base">
              List from anywhere in India: cameras, tents, tools, party gear,
              baby gear and more. Listing is free and you set the price; Lumo
              holds the renter&apos;s deposit.
            </p>

            <button className="mt-4 w-fit rounded-xl border border-border px-4 py-3 font-semibold">
              How renting out works
            </button>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default Rentout;
