import { couplesCount } from "@/lib/siteFacts";

// Shows the real number of couples using the app. Renders nothing until the
// real number is filled in (src/lib/siteFacts.ts).
const CouplesCount = () => {
  if (!couplesCount) return null;

  return (
    <div className="pt-12 px-6 text-center bg-secondary/30">
      <p className="text-lg font-semibold">
        {couplesCount.toLocaleString("en-US")} couples in the beta
      </p>
    </div>
  );
};

export default CouplesCount;
