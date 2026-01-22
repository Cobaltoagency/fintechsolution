import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "¿Cuánto tarda la integración?",
    answer: "La integración básica puede completarse en 1-2 semanas. Ofrecemos documentación completa, SDKs y soporte técnico dedicado. Para implementaciones más complejas, trabajamos contigo en un plan personalizado.",
  },
  {
    question: "¿Qué tan seguro es?",
    answer: "La seguridad es nuestra prioridad. Utilizamos cifrado AES-256, infraestructura redundante, monitoreo 24/7 y prácticas alineadas a estándares PCI DSS e ISO 27001. Realizamos auditorías de seguridad periódicas.",
  },
  {
    question: "¿Cómo manejan los datos sensibles?",
    answer: "Los datos sensibles se cifran en tránsito y en reposo. Aplicamos políticas de retención claras, anonimización cuando es posible y control de acceso granular. Cumplimos con normativas de privacidad aplicables.",
  },
  {
    question: "¿Soportan mi región/moneda?",
    answer: "Operamos en múltiples países de Latinoamérica y soportamos las principales monedas de la región. Contactanos para confirmar disponibilidad específica en tu país y los métodos de pago locales.",
  },
  {
    question: "¿Cómo funciona el pricing?",
    answer: "Nuestro modelo varía según el servicio: puede incluir fee por transacción, porcentaje del volumen procesado o suscripción mensual. No hay costos ocultos. Contactanos para una propuesta personalizada.",
  },
  {
    question: "¿Qué soporte ofrecen?",
    answer: "Ofrecemos soporte técnico dedicado, documentación completa, sandbox para pruebas y un equipo de implementación. Los planes enterprise incluyen SLA garantizado y account manager dedicado.",
  },
];

export function FAQSection() {
  return (
    <section id="faq" className="py-24 lg:py-32 relative">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-secondary/10 to-background" />

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-sm font-medium text-primary mb-4 uppercase tracking-wider">FAQ</p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
            Preguntas{" "}
            <span className="text-gradient">frecuentes</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Respuestas a las dudas más comunes sobre nuestra plataforma.
          </p>
        </div>

        {/* FAQ Accordion */}
        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="bg-card rounded-xl border border-border/50 px-6 data-[state=open]:border-primary/30 transition-colors"
              >
                <AccordionTrigger className="text-left font-semibold hover:no-underline py-5">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground pb-5 leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <p className="text-muted-foreground">
            ¿Tenés otra pregunta?{" "}
            <a href="#contacto" className="text-primary hover:underline">
              Contactanos
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
