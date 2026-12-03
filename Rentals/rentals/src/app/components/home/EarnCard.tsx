import Container from "../ui/Container";

const cardItems = [
  {
    id: 1,
    name: "Smartphones",
    desc: "55 people searched in the last 14 days · Smartphones"
  },
  {
    id: 2,
    name: "Washing machines & fridges",
    desc: "13 people searched in the last 14 days · Washing machines & fridges"
  },
  {
    id: 3,
    name: "Beds & mattresses",
    desc: "10 people searched in the last 14 days · Beds & mattresses"
  }
];

const EarnCard = () => {
  return (
    <section className="bg-background py-6 sm:py-8">
      <Container>
        <div className="rounded-2xl border border-border p-4 sm:p-6">
          {/* Section Header */}
          <div>
            <h2 className="text-xl font-bold text-foreground sm:text-2xl">
              Earn money by renting out items people want
            </h2>

            <p className="mt-1 text-sm text-muted sm:text-base">
              People near you are looking for these.
            </p>
          </div>

          {/* Card Items */}
          <div className="mt-4 divide-y divide-border">
            {cardItems.map((card) => (
              <div
                key={card.id}
                className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="min-w-0">
                  <h3 className="font-semibold text-foreground">{card.name}</h3>

                  <p className="mt-1 text-sm text-muted">{card.desc}</p>
                </div>

                <button
                  type="button"
                  className="w-fit shrink-0 cursor-pointer rounded-lg border border-amber-500 px-4 py-2 text-sm font-semibold whitespace-nowrap text-amber-600 transition-colors hover:bg-amber-500/10 dark:text-amber-400"
                >
                  List one
                </button>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
};

export default EarnCard;
