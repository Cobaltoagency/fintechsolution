import { Lock, Eye, Server, FileCheck, Shield, Users } from "lucide-react";

const securityFeatures = [
  {
    icon: Lock,
    title: "Cifrado end-to-end",
    description: "Todos los datos sensibles se cifran con AES-256 en tránsito y en reposo.",
  },
  {
    icon: Eye,
    title: "Monitoreo 24/7",
    description: "Sistemas de detección de amenazas y respuesta automatizada a incidentes.",
  },
  {
    icon: Server,
    title: "Infraestructura redundante",
    description: "Múltiples data centers con failover automático y alta disponibilidad.",
  },
  {
    icon: FileCheck,
    title: "Auditorías regulares",
    description: "Revisiones de seguridad periódicas y pruebas de penetración por terceros.",
  },
  {
    icon: Shield,
    title: "Control de acceso",
    description: "Autenticación multifactor, roles granulares y logs de auditoría completos.",
  },
  {
    icon: Users,
    title: "Privacidad de datos",
    description: "Políticas de retención claras, anonimización y cumplimiento de normativas.",
  },
];

const complianceItems = [
  "Alineados con estándares PCI DSS",
  "Prácticas de seguridad ISO 27001",
  "Cumplimiento de normativas KYC/AML",
  "Políticas de privacidad GDPR-ready",
];

export function SecuritySection() {
  return (
    <section id="seguridad" className="py-24 lg:py-32 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0">
        <div
          className="absolute inset-0 opacity-[0.015]"
          style={{
            backgroundImage: "radial-gradient(circle at 1px 1px, hsl(var(--foreground)) 1px, transparent 0)",
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-sm font-medium text-primary mb-4 uppercase tracking-wider">Seguridad & Compliance</p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
            Tu tranquilidad es{" "}
            <span className="text-gradient">nuestra prioridad</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Infraestructura diseñada con seguridad desde el primer día.
            Prácticas alineadas a los más altos estándares de la industria.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Security Features Grid */}
          <div className="grid sm:grid-cols-2 gap-6">
            {securityFeatures.map((feature) => (
              <div key={feature.title} className="group">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary/20 transition-colors">
                    <feature.icon className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">{feature.title}</h3>
                    <p className="text-sm text-muted-foreground">{feature.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Compliance Card */}
          <div className="bg-card rounded-2xl border border-border/50 p-8">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-14 h-14 rounded-xl bg-gradient-fintech flex items-center justify-center">
                <Shield className="h-7 w-7 text-primary-foreground" />
              </div>
              <div>
                <h3 className="font-display text-xl font-semibold">Compliance</h3>
                <p className="text-sm text-muted-foreground">Estándares y certificaciones</p>
              </div>
            </div>

            <ul className="space-y-4">
              {complianceItems.map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center">
                    <div className="w-2 h-2 rounded-full bg-primary" />
                  </div>
                  <span className="text-foreground/90">{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 p-4 rounded-xl bg-secondary/50 border border-border/50">
              <p className="text-sm text-muted-foreground">
                <span className="text-foreground font-medium">Nota:</span> Nuestras prácticas están alineadas
                a buenas prácticas de la industria. Para certificaciones específicas confirmadas,
                contacta a nuestro equipo.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
