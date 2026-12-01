import Container from "../ui/Container";
import Link from "next/link";
import Toggle from "./Toggle";
import ThemeToggle from "./ThemeToggle";

const navLinks = [
  { label: "Browse", href: "/browse" },
  { label: "List your things", href: "/host" },
  { label: "How it works", href: "/how-it-works" }
];

const Navbar = () => {
  return (
    <div>
      <header>
        <Container>
          <nav className="flex items-center justify-between py-4">
            {/* Logo */}
            <Link href="/" className="text-2xl font-bold">
              Rental
            </Link>
            {/* Header Navs */}

            <div className="hidden items-center gap-8 lg:flex">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="whitespace-nowrap text-sm font-medium text-foreground transition-colors hover:text-primary"
                >
                  {link.label}
                </Link>
              ))}
            </div>

            <div className="flex items-center gap-4">
              {/* <div className="flex items-center gap-2">
                <button>User</button>
                <Link href="/host">Host</Link>
              </div> */}
              <Toggle />

              <Link
                href="/login"
                className="whitespace-nowrap text-sm font-medium text-foreground transition-colors hover:text-muted"
              >
                Log in
              </Link>

              <ThemeToggle />

              {/* <button
                type="button"
                className="flex cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg bg-foreground px-4 py-2.5 text-sm font-medium text-background transition-opacity hover:opacity-80"
              >
                <Smartphone size={16} />
                Open in app
              </button> */}
            </div>
          </nav>
        </Container>
      </header>
    </div>
  );
};

export default Navbar;
