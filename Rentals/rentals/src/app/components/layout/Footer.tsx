import Link from "next/link";
import Image from "next/image";
import Container from "../ui/Container";
import { footerData, appLinks } from "../../../data/footerData";

const Footer = () => {
  return (
    <footer className="border-t border-border bg-background py-8 sm:py-10">
      <Container>
        <div className="grid grid-cols-2 gap-6 md:grid-cols-3">
          {footerData.map((group) => (
            <div key={group.id}>
              <h3 className="mb-4 text-lg font-semibold text-foreground">
                {group.title}
              </h3>

              <ul className="flex flex-col gap-2">
                {group.links.map((link) => (
                  <li key={link.id}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted hover:underline sm:text-base"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* App Download Section */}
        <div className="mt-10">
          <h3 className="mb-5 text-lg font-semibold text-foreground">
            Get the Rentals app
          </h3>

          <div className="flex flex-wrap items-center gap-4">
            {appLinks.map((app) => (
              <Link
                key={app.id}
                href={app.href}
                className="relative h-12 w-36 sm:w-40"
              >
                <Image
                  src={app.image}
                  alt={`Download on ${app.name}`}
                  fill
                  sizes="(min-width: 640px) 160px, 144px"
                  className="object-contain"
                />
              </Link>
            ))}
          </div>

          <Link
            href="#"
            className="mt-3 flex w-fit max-w-full items-center gap-2 rounded-full border border-border px-4 py-2"
          >
            <div className="relative size-6 shrink-0">
              <Image
                src="/images/footer/google.svg"
                alt=""
                fill
                sizes="24px"
                className="object-contain"
              />
            </div>

            <span className="text-sm sm:text-base">
              Add Rentals as a preferred source on Google
            </span>
          </Link>
        </div>

        <div className="mt-10">
          <p className="text-sm text-muted">
            © 2026 Rentals · Made in Hyderabad
          </p>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;
