import Container from "../components/ui/Container";

export default function Home() {
  return (
    <main>
      <section className="bg-surface py-16">
        <Container>
          <h1 className="text-3xl font-bold text-foreground md:text-txl">
            Rent Anything From people near you
          </h1>
          <p className="mt-4 text-muted">
            Discover affordable rentals in your city.
          </p>
          <button className="mt-6 rounded-lg bg-primary px-6 py-3 font-medium text-white transition-colors hover:bg-primary-hover">
            Browse rentals
          </button>
        </Container>
      </section>
    </main>
  );
}
