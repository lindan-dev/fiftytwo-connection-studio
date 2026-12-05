import { Heart } from "lucide-react";
import { Link } from "react-router-dom";
import { usePageMeta } from "@/hooks/use-page-meta";
import { founder, company } from "@/lib/siteFacts";

export default function About() {
  usePageMeta("About - fiftytwoormore", "/about");

  return (
    <div className="min-h-screen bg-background">
      <header className="py-6 px-6 border-b">
        <div className="container max-w-3xl mx-auto">
          <Link to="/" className="inline-flex items-center gap-2 font-semibold hover:text-primary transition-colors">
            <Heart className="w-5 h-5 text-primary fill-primary" />
            fiftytwoormore
          </Link>
        </div>
      </header>

      <main className="py-12 px-6">
        <div className="container max-w-3xl mx-auto space-y-10">
          <div className="space-y-4">
            <h1 className="text-4xl lg:text-5xl font-bold">About fiftytwoormore</h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              fiftytwoormore is a 52-week intimacy streak app for couples. Once a week you log one answer: did
              something intimate happen, yes or no. No details, no advice, no judgment.
            </p>
          </div>

          <section className="space-y-3">
            <h2 className="text-2xl font-bold">Who builds it</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              fiftytwoormore is built by {founder.names}, a couple who use it themselves. The app is operated by
              our company, {company.legalName}.
              {company.basedIn && ` We are based in ${company.basedIn}.`}
              {company.since && ` We have been building it since ${company.since}.`}
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-2xl font-bold">Why we built this</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">{founder.story}</p>
            <p className="font-medium">— {founder.names}</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-2xl font-bold">Contact</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Write to us at{" "}
              <a href={`mailto:${company.email}`} className="text-primary underline underline-offset-4 hover:opacity-80">
                {company.email}
              </a>
              . We read everything.
            </p>
          </section>

          <p className="text-muted-foreground">
            <Link to="/" className="text-primary underline underline-offset-4 hover:opacity-80">
              See how the weekly streak works
            </Link>
            {" · "}
            <Link to="/privacy" className="text-primary underline underline-offset-4 hover:opacity-80">
              Read how we handle your data
            </Link>
          </p>
        </div>
      </main>
    </div>
  );
}
