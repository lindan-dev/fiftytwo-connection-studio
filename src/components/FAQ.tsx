import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { SUPPORT_URL } from "@/lib/appLinks";
import { faqs } from "@/lib/faqs";

const FAQ = () => {
  return (
    <section id="faq" className="py-20 px-6 bg-secondary/30 scroll-mt-24">
      <div className="container max-w-3xl mx-auto">
        <h2 className="text-4xl lg:text-5xl font-bold text-center mb-4">
          A few questions you might have
        </h2>
        <p className="text-xl text-muted-foreground text-center mb-12">
          We're here to help.
        </p>
        {/* Every answer starts open so cost and privacy are readable without a click. */}
        <Accordion
          type="multiple"
          defaultValue={faqs.map((_, index) => `item-${index}`)}
          className="space-y-4"
        >
          {faqs.map((faq, index) => (
            <AccordionItem
              key={index}
              value={`item-${index}`}
              className="bg-card rounded-xl px-6 shadow-soft"
            >
              <AccordionTrigger className="text-lg font-semibold hover:no-underline">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                {faq.answer}
                {faq.supportLink && (
                  <>
                    {" "}
                    <a
                      href={SUPPORT_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary font-medium underline underline-offset-4 hover:opacity-80"
                    >
                      right here
                    </a>
                    .
                  </>
                )}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
};

export default FAQ;

