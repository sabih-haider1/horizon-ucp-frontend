import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Award, GraduationCap, Lightbulb } from "lucide-react"

export function Scholarships() {
  const faqs = [
    {
      question: "What types of scholarships are available?",
      answer: "We offer a wide range of scholarships, including merit-based awards for academic excellence, need-based grants to support students with financial hardship, and talent-based scholarships for achievements in sports, arts, and leadership.",
    },
    {
      question: "How do I apply for financial aid?",
      answer: "The financial aid application is integrated into our main admission application. Simply check the box indicating you'd like to be considered for financial aid, and you'll be prompted to provide the necessary information. Our team reviews applications holistically.",
    },
    {
      question: "Are there specific scholarships for international students?",
      answer: "Yes, we have several dedicated scholarships for international students to promote diversity and global collaboration. These are competitive and awarded based on academic merit and a personal statement.",
    },
    {
      question: "When is the deadline to apply for scholarships?",
      answer: "The scholarship application deadline coincides with the admission deadline for each semester. We recommend applying early to ensure you are considered for all available awards.",
    }
  ];

  return (
    <section id="scholarships" className="py-16 sm:py-24">
      <div className="container grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="font-headline text-3xl font-bold sm:text-4xl">Investing in Your Future</h2>
          <p className="mt-4 text-muted-foreground">
            We believe that financial constraints should never be a barrier to exceptional talent. Explore our comprehensive scholarship and financial aid programs.
          </p>
          <div className="mt-6 space-y-4">
             <div className="flex items-center gap-4">
                <div className="flex-shrink-0 bg-primary/10 text-primary p-3 rounded-full"><Award className="h-6 w-6" /></div>
                <div>
                    <h3 className="font-semibold">Merit-Based Awards</h3>
                    <p className="text-sm text-muted-foreground">Recognizing academic excellence and achievement.</p>
                </div>
             </div>
             <div className="flex items-center gap-4">
                <div className="flex-shrink-0 bg-primary/10 text-primary p-3 rounded-full"><GraduationCap className="h-6 w-6" /></div>
                <div>
                    <h3 className="font-semibold">Need-Based Grants</h3>
                    <p className="text-sm text-muted-foreground">Ensuring access for all deserving students.</p>
                </div>
             </div>
             <div className="flex items-center gap-4">
                <div className="flex-shrink-0 bg-primary/10 text-primary p-3 rounded-full"><Lightbulb className="h-6 w-6" /></div>
                <div>
                    <h3 className="font-semibold">Talent Scholarships</h3>
                    <p className="text-sm text-muted-foreground">For leaders in sports, arts, and innovation.</p>
                </div>
             </div>
          </div>
        </div>
        <div>
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger>{faq.question}</AccordionTrigger>
                <AccordionContent>
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  )
}
