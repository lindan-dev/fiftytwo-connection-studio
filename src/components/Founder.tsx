import { founder } from "@/lib/siteFacts";

// "Why I built this" block. Renders nothing until the founder's real name and
// story are filled in (src/lib/siteFacts.ts).
const Founder = () => {
  if (!founder.firstName || !founder.story) return null;

  return (
    <section id="founder" className="py-16 px-6">
      <div className="container max-w-3xl mx-auto">
        <div className="bg-card rounded-2xl shadow-soft p-8 flex flex-col sm:flex-row gap-6 items-center sm:items-start">
          {founder.photoUrl && (
            <img
              src={founder.photoUrl}
              alt={`${founder.firstName}, founder of fiftytwoormore`}
              width={96}
              height={96}
              loading="lazy"
              className="w-24 h-24 rounded-full object-cover shrink-0"
            />
          )}
          <div className="text-center sm:text-left">
            <h2 className="text-2xl lg:text-3xl font-bold mb-3">Why I built this</h2>
            <p className="text-muted-foreground leading-relaxed whitespace-pre-line">{founder.story}</p>
            <p className="mt-4 font-medium">
              — {founder.firstName}
              {founder.profileUrl && (
                <>
                  {" · "}
                  <a
                    href={founder.profileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary underline underline-offset-4 hover:opacity-80"
                  >
                    Say hi
                  </a>
                </>
              )}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Founder;
