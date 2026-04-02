import React from 'react';
import { motion } from 'framer-motion';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
const faqs = [
  {
    q: "How long does the typical quoting process take?",
    a: "For residential projects, we usually provide a preliminary estimate within 3-5 business days. Commercial tenders may take 10-15 days depending on the complexity of the bill of quantities."
  },
  {
    q: "Do you offer services across the entire island of Mauritius?",
    a: "Yes, ASB Construction operates island-wide. We have active project sites in the North, West, and Central Plateau regions."
  },
  {
    q: "Are architectural drawings included in your service?",
    a: "We offer both design-build packages (including full architectural services) and standard construction services if you already have plans from an external firm."
  },
  {
    q: "What kind of building warranties do you provide?",
    a: "We provide a standard 10-year structural guarantee on all new builds, along with specific manufacturer warranties on materials and finishes."
  },
  {
    q: "Can you help with the BLP (Building and Land Use Permit) process?",
    a: "Absolutely. Our project management team handles all regulatory filings and liaison with local authorities to ensure a smooth permit acquisition."
  }
];
export function ContactFAQ() {
  return (
    <section className="bg-black/20 py-20 border-t border-white/5">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-sand font-bold tracking-widest uppercase text-sm mb-4 block">Help Center</span>
          <h2 className="text-4xl font-bold text-white mb-6">Common Questions</h2>
          <p className="text-white/60 text-lg">Quick answers to help you prepare for your construction journey.</p>
        </div>
        <Accordion type="single" collapsible className="space-y-4">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <AccordionItem value={`item-${i}`} className="border-white/10 glass-panel bg-white/5 rounded-2xl overflow-hidden px-4">
                <AccordionTrigger className="text-white hover:text-sand text-left font-bold py-6 text-lg">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-white/60 text-base leading-relaxed pb-6">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            </motion.div>
          ))}
        </Accordion>
      </div>
    </section>
  );
}