import { TrendingUp, Clock, Shield, Users } from "lucide-react";

const caseStudies = [
  {
    company: "E-commerce líder",
    industry: "Retail",
    problem: "Alta tasa de fraude y baja conversión en checkout",
    solution: "Implementación de scoring de riesgo + optimización de pagos",
    results: [
      { metric: "+34%", label: "Conversión" },
      { metric: "-67%", label: "Fraude" },
    ],
  },
  {
    company: "Fintech de préstamos",
    industry: "Lending",
    problem: "Proceso de onboarding lento con alta deserción",
    solution: "KYC automatizado con verificación biométrica",
    results: [
      { metric: "2 min", label: "Tiempo KYC" },
      { metric: "+52%", label: "Completados" },
    ],
  },
  {
    company: "Marketplace B2B",
    industry: "Comercio",
    problem: "Complejidad en conciliación y pagos a vendedores",
    solution: "Split payments y wallet de vendedor integrado",
    results: [
      { metric: "-80%", label: "Tiempo admin" },
      { metric: "24h", label: "Liquidación" },
    ],
  },
];

const stats = [
  { icon: TrendingUp, value: "$2.8B+", label: "Procesado anualmente" },
  { icon: Users, value: "500+", label: "Empresas confían en nosotros" },
  { icon: Shield, value: "99.9%", label: "Uptime garantizado" },
  { icon: Clock, value: "< 200ms", label: "Latencia promedio" },
];

export function SocialProofSection() {
  return (
    <section id="casos" className="py-24 lg:py-32 relative">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-secondary/10 to-background" />

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-sm font-medium text-primary mb-4 uppercase tracking-wider">Casos de éxito</p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
            Resultados{" "}
            <span className="text-gradient">comprobados</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Empresas que transformaron su operación financiera con nuestra plataforma.
          </p>
        </div>

        {/* Stats Bar */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center p-6 rounded-xl bg-card border border-border/50">
              <stat.icon className="h-6 w-6 text-primary mx-auto mb-3" />
              <p className="text-3xl font-display font-bold text-gradient">{stat.value}</p>
              <p className="text-sm text-muted-foreground mt-1">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Case Studies */}
        <div className="grid lg:grid-cols-3 gap-6">
          {caseStudies.map((study, index) => (
            <div
              key={study.company}
              className="bg-card rounded-2xl border border-border/50 p-6 hover:border-primary/30 transition-all duration-300"
            >
              {/* Header */}
              <div className="mb-4">
                <span className="inline-block px-3 py-1 text-xs font-medium bg-primary/10 text-primary rounded-full mb-3">
                  {study.industry}
                </span>
                <h3 className="font-display text-lg font-semibold">{study.company}</h3>
              </div>

              {/* Problem/Solution */}
              <div className="space-y-3 mb-6">
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Desafío</p>
                  <p className="text-sm text-foreground/80">{study.problem}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Solución</p>
                  <p className="text-sm text-foreground/80">{study.solution}</p>
                </div>
              </div>

              {/* Results */}
              <div className="flex gap-4 pt-4 border-t border-border/50">
                {study.results.map((result) => (
                  <div key={result.label}>
                    <p className="text-2xl font-display font-bold text-primary">{result.metric}</p>
                    <p className="text-xs text-muted-foreground">{result.label}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Logos Section */}
        <div className="mt-16 text-center">
          <p className="text-sm text-muted-foreground mb-6">Confían en nosotros empresas de todos los tamaños</p>
          <div className="flex flex-wrap justify-center gap-8 lg:gap-12 opacity-50">
            {["Empresa A", "Empresa B", "Empresa C", "Empresa D", "Empresa E"].map((name) => (
              <div key={name} className="h-8 w-24 bg-muted-foreground/20 rounded flex items-center justify-center text-xs text-muted-foreground">
                Logo
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
