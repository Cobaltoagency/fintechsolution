import { Plug, Settings, BarChart3, ArrowRight } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: Plug,
    title: "Conectá tu plataforma",
    description: "Integración simple con nuestras APIs y SDKs. Documentación clara y soporte técnico dedicado.",
  },
  {
    number: "02",
    icon: Settings,
    title: "Configurá reglas y flujos",
    description: "Personaliza reglas de riesgo, flujos de KYC y métodos de pago según tu modelo de negocio.",
  },
  {
    number: "03",
    icon: BarChart3,
    title: "Monitoreá y optimizá",
    description: "Dashboard en tiempo real con métricas clave. Alertas, reportes y herramientas de análisis.",
  },
];

export function HowItWorksSection() {
  return (
    <section id="solucion" className="py-24 lg:py-32 relative overflow-hidden">
      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-sm font-medium text-primary mb-4 uppercase tracking-wider">Cómo funciona</p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
            Implementación en{" "}
            <span className="text-gradient">3 pasos</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            De la integración a producción en días, no meses.
          </p>
        </div>

        {/* Steps */}
        <div className="grid lg:grid-cols-3 gap-8 lg:gap-4">
          {steps.map((step, index) => (
            <div key={step.number} className="relative">
              {/* Connector Line - Desktop */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-16 left-full w-full h-[2px] bg-gradient-to-r from-primary/50 to-transparent z-0" />
              )}

              <div className="relative bg-card rounded-2xl border border-border/50 p-8 h-full">
                {/* Step Number */}
                <div className="flex items-center justify-between mb-6">
                  <span className="text-5xl font-display font-bold text-primary/20">{step.number}</span>
                  <div className="w-14 h-14 rounded-xl bg-gradient-fintech flex items-center justify-center">
                    <step.icon className="h-7 w-7 text-primary-foreground" />
                  </div>
                </div>

                {/* Content */}
                <h3 className="font-display text-xl font-semibold mb-3">{step.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{step.description}</p>
              </div>

              {/* Mobile Arrow */}
              {index < steps.length - 1 && (
                <div className="lg:hidden flex justify-center py-4">
                  <ArrowRight className="h-6 w-6 text-primary/50 rotate-90" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
