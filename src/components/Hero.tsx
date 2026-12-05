import { Button } from "@/components/ui/button";
import appMockup544 from "@/assets/app-mockup-544.webp";
import appMockup1088 from "@/assets/app-mockup-1088.webp";
import { getAppUrlWithCt } from "@/lib/appLinks";

const Hero = () => {
  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="px-6 py-16 lg:py-20">
      <div className="container max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="text-center lg:text-left animate-fade-in relative z-10">
            <p className="text-lg font-medium text-primary mb-4">
              Because done is better than perfect ❤️
            </p>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              The 52-week intimacy streak for couples.
            </h1>
            <p className="text-xl lg:text-2xl text-muted-foreground mb-3">
              fiftytwoormore is the app for couples who want to make time for each other — and laugh about it too.
            </p>
            <p className="text-xl lg:text-2xl font-medium mb-8">
              Log once a week. No details. Just awareness.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button
                size="lg"
                className="text-lg px-8"
                onClick={() => window.open(getAppUrlWithCt(), "_blank")}
              >
                Get Streaky 🔥
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="text-lg px-8"
                onClick={() => scrollToSection("how-it-works")}
              >
                See how it works
              </Button>
            </div>
            <p className="mt-4 text-sm text-muted-foreground">
              Free on the App Store during beta. Built for real couples. Used privately.
            </p>
          </div>
          <div className="flex justify-center lg:justify-end relative z-0">
            <img
              src={appMockup1088}
              srcSet={`${appMockup544} 544w, ${appMockup1088} 1088w`}
              sizes="(min-width: 1024px) 490px, (min-width: 720px) 672px, 100vw"
              width={1088}
              height={960}
              loading="eager"
              fetchPriority="high"
              decoding="async"
              alt="fiftytwoormore app showing streak calendar and milestones"
              className="max-w-2xl w-full lg:w-[85%]"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
