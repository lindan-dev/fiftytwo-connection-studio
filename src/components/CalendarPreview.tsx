import calendar480 from "@/assets/calendar-preview-480.webp";
import calendar800 from "@/assets/calendar-preview-800.webp";
import calendar1306 from "@/assets/calendar-preview-1306.webp";

const CalendarPreview = () => {
  return (
    <section className="py-10 px-6">
      <div className="container max-w-4xl mx-auto">
        <div className="rounded-3xl overflow-hidden shadow-card w-3/4 mx-auto">
          <img 
            src={calendar1306}
            srcSet={`${calendar480} 480w, ${calendar800} 800w, ${calendar1306} 1306w`}
            sizes="(min-width: 944px) 636px, 75vw"
            width={1306}
            height={1352}
            loading="lazy"
            decoding="async"
            alt="Calendar preview showing October 2025 with emoji tracking for special moments"
            className="w-full h-auto"
          />
        </div>
      </div>
    </section>
  );
};

export default CalendarPreview;
