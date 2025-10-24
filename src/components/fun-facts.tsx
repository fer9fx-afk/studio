import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { funFacts } from '@/app/lib/data';

export function FunFacts() {
  return (
    <Accordion type="single" collapsible className="w-full">
      {funFacts.map((fact) => (
        <AccordionItem key={fact.id} value={fact.id}>
          <AccordionTrigger className="text-lg text-left hover:text-accent font-semibold">
            {fact.title}
          </AccordionTrigger>
          <AccordionContent className="text-base text-muted-foreground">
            {fact.content}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
