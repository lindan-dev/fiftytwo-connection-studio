import { Heart } from "lucide-react";
import { Link } from "@/lib/router-compat";
import { Button } from "@/components/ui/button";
import { getAppUrlWithCt } from "@/lib/appLinks";

const linkClass = "text-muted-foreground hover:text-foreground transition-colors";

const Header = () => {
  return (
    <header className="sticky top-0 z-40 border-b bg-background/90 backdrop-blur-sm">
      <div className="container max-w-6xl mx-auto px-6 py-3 flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
        <Link to="/" className="inline-flex items-center gap-2 font-semibold">
          <Heart className="w-5 h-5 text-primary fill-primary" />
          fiftytwoormore
        </Link>
        <nav
          aria-label="Main"
          className="order-last sm:order-none w-full sm:w-auto sm:ml-auto flex justify-center gap-6 text-sm font-medium"
        >
          <a href="#how-it-works" className={linkClass}>
            How it works
          </a>
          <a href="#cost" className={linkClass}>
            Cost
          </a>
          <Link to="/privacy" className={linkClass}>
            Privacy
          </Link>
        </nav>
        <Button size="sm" onClick={() => window.open(getAppUrlWithCt(), "_blank")}>
          Get Streaky 🔥
        </Button>
      </div>
    </header>
  );
};

export default Header;
