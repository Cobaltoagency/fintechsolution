import { CreditCard, UserCheck, ShieldAlert, Database, Wallet, Code } from "lucide-react";

const services = [
  {
    icon: CreditCard,
    title: "Pagos",
    description: "Orquestación de pagos con tarjetas, transferencias y múltiples métodos. Alta tasa de aprobación.",
  },
  {
    icon: UserCheck,
    title: "Onboarding & KYC",
    description: "Verificación de identidad automatizada. Validación de documentos y biometría facial.",
  },
  {
    icon: ShieldAlert,
    title: "Prevención de Fraude",
    description: "Risk scoring en tiempo real con machine learning. Reglas personalizables y alertas.",
  },
  {
    icon: Database,
    title: "Open Banking",
    description: "Acceso a datos financieros con consentimiento. Agregación de cuentas y verificación de ingresos.",
  },
  {
    icon: Wallet,
    title: "Wallets & Cuentas",
    description: "Cuentas digitales y wallets white-label. Gestión de saldos y movimientos.",
  },
  {
    icon: Code,
    title: "APIs & Integraciones",
    description: "SDKs para web y móvil. Webhooks, documentación completa y sandbox para pruebas.",
  },
];

export function ServicesSection() {
  return (
    <section id="servicios" className="py-24 lg:py-32 relative">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-secondary/20 to-background" />

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-sm font-medium text-primary mb-4 uppercase tracking-wider">Servicios</p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
            Todo lo que necesitas para{" "}
            <span className="text-gradient">operar</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Infraestructura financiera completa en una sola plataforma.
            Sin múltiples proveedores, sin fricción.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <div
              key={service.title}
              className="group relative bg-card rounded-2xl border border-border/50 p-6 hover:border-primary/30 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Icon */}
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <service.icon className="h-6 w-6 text-primary" />
              </div>

              {/* Content */}
              <h3 className="font-display text-xl font-semibold mb-2">{service.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {service.description}
              </p>

              {/* Hover Gradient */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
