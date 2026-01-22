import { Button } from "@/components/ui/button";
import { ArrowRight, Shield, Zap, Clock, Eye } from "lucide-react";

const trustSignals = [
  { icon: Shield, text: "Seguridad bancaria" },
  { icon: Zap, text: "Integración en días" },
  { icon: Clock, text: "Soporte 24/7" },
  { icon: Eye, text: "100% transparente" },
];

export function HeroSection() {
  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="inicio" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Gradient orbs */}
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-primary/20 rounded-full blur-3xl" />
        <div className="absolute top-1/2 -left-40 w-80 h-80 bg-accent/15 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-primary/10 rounded-full blur-3xl" />

        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: "linear-gradient(hsl(var(--foreground)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--foreground)) 1px, transparent 1px)",
            backgroundSize: "80px 80px",
          }}
        />
      </div>

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left Content */}
          <div className="max-w-2xl animate-in fade-in slide-in-from-bottom-4 duration-700">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/50 border border-border mb-6 animate-in fade-in slide-in-from-bottom-2 duration-500 delay-100">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              <span className="text-sm text-muted-foreground">Infraestructura financiera de próxima generación</span>
            </div>

            {/* Headline */}
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight tracking-tight">
              Construye experiencias{" "}
              <span className="text-gradient">financieras</span>{" "}
              sin fricción
            </h1>

            {/* Subheadline */}
            <p className="mt-6 text-lg lg:text-xl text-muted-foreground leading-relaxed max-w-xl">
              Plataforma completa de infraestructura financiera para empresas que necesitan
              pagos, verificación de identidad y prevención de fraude. Todo en una sola integración.
            </p>

            {/* CTAs */}
            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <Button
                size="lg"
                className="bg-gradient-fintech text-primary-foreground font-semibold hover:opacity-90 transition-opacity h-12 px-8 text-base"
                onClick={() => scrollToSection("#contacto")}
              >
                Solicitar demo
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="h-12 px-8 text-base border-border/60 hover:bg-secondary/50"
                onClick={() => scrollToSection("#casos")}
              >
                Ver casos de éxito
              </Button>
            </div>

            {/* Microcopy */}
            <p className="mt-4 text-sm text-muted-foreground">
              Respuesta en 24h · Integración guiada · Sin compromiso
            </p>

            {/* Trust Signals */}
            <div className="mt-10 flex flex-wrap gap-6">
              {trustSignals.map((signal, index) => (
                <div
                  key={signal.text}
                  className="flex items-center gap-2 animate-in fade-in slide-in-from-bottom-2 duration-500"
                  style={{ animationDelay: `${400 + index * 100}ms` }}
                >
                  <signal.icon className="h-4 w-4 text-primary" />
                  <span className="text-sm text-muted-foreground">{signal.text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Visual - Dashboard Mockup */}
          <div className="relative hidden lg:block animate-in fade-in slide-in-from-right-8 duration-700 delay-300">
            <div className="relative">
              {/* Main Dashboard Card */}
              <div className="relative bg-card rounded-2xl border border-border/50 p-6 shadow-2xl">
                {/* Header */}
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <p className="text-sm text-muted-foreground">Dashboard</p>
                    <p className="text-2xl font-bold font-display">$2,847,320</p>
                    <p className="text-sm text-primary">+23.5% vs mes anterior</p>
                  </div>
                  <div className="w-12 h-12 rounded-xl bg-gradient-fintech flex items-center justify-center">
                    <Zap className="h-6 w-6 text-primary-foreground" />
                  </div>
                </div>

                {/* Chart Placeholder */}
                <div className="h-40 bg-secondary/30 rounded-xl mb-6 flex items-end justify-between px-4 pb-4 gap-2">
                  {[40, 65, 45, 80, 55, 90, 70, 85, 60, 95, 75, 88].map((height, i) => (
                    <div
                      key={i}
                      className="w-full bg-gradient-to-t from-primary/60 to-primary rounded-t transition-all duration-500"
                      style={{ height: `${height}%` }}
                    />
                  ))}
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-3 gap-4">
                  <div className="bg-secondary/50 rounded-lg p-3">
                    <p className="text-xs text-muted-foreground">Transacciones</p>
                    <p className="text-lg font-semibold">48,291</p>
                  </div>
                  <div className="bg-secondary/50 rounded-lg p-3">
                    <p className="text-xs text-muted-foreground">Tasa aprobación</p>
                    <p className="text-lg font-semibold text-primary">98.7%</p>
                  </div>
                  <div className="bg-secondary/50 rounded-lg p-3">
                    <p className="text-xs text-muted-foreground">Fraude bloqueado</p>
                    <p className="text-lg font-semibold">$127K</p>
                  </div>
                </div>
              </div>

              {/* Floating Card - KYC */}
              <div className="absolute -left-8 top-1/2 -translate-y-1/2 bg-card rounded-xl border border-border/50 p-4 shadow-xl animate-bounce-slow">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                    <Shield className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">KYC Verificado</p>
                    <p className="text-xs text-muted-foreground">Usuario #48291</p>
                  </div>
                </div>
              </div>

              {/* Floating Card - Payment */}
              <div
                className="absolute -right-4 bottom-1/4 bg-card rounded-xl border border-border/50 p-4 shadow-xl animate-bounce-slow"
                style={{ animationDelay: "1s" }}
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center">
                    <Zap className="h-5 w-5 text-accent" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">Pago procesado</p>
                    <p className="text-xs text-primary">$4,500 USD</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
