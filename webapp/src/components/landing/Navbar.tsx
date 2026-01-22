import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu, X } from "lucide-react";

const navLinks = [
  { href: "#inicio", label: "Inicio" },
  { href: "#solucion", label: "Solución" },
  { href: "#servicios", label: "Servicios" },
  { href: "#seguridad", label: "Seguridad" },
  { href: "#casos", label: "Casos" },
  { href: "#faq", label: "FAQ" },
  { href: "#contacto", label: "Contacto" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setIsOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-xl border-b border-border/50">
      <nav className="container mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-fintech flex items-center justify-center">
              <span className="text-primary-foreground font-display font-bold text-lg">F</span>
            </div>
            <span className="font-display font-bold text-lg text-foreground">
              Fintech<span className="text-primary">Solutions</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => scrollToSection(link.href)}
                className="px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
              >
                {link.label}
              </button>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <Button
              variant="ghost"
              className="text-sm font-medium"
              onClick={() => scrollToSection("#contacto")}
            >
              Iniciar sesión
            </Button>
            <Button
              className="bg-gradient-fintech text-primary-foreground font-semibold hover:opacity-90 transition-opacity"
              onClick={() => scrollToSection("#contacto")}
            >
              Solicitar demo
            </Button>
          </div>

          {/* Mobile Menu */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild className="lg:hidden">
              <Button variant="ghost" size="icon">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-full max-w-sm bg-background border-border">
              <div className="flex flex-col gap-6 mt-8">
                {navLinks.map((link) => (
                  <button
                    key={link.href}
                    onClick={() => scrollToSection(link.href)}
                    className="text-lg font-medium text-foreground hover:text-primary transition-colors text-left"
                  >
                    {link.label}
                  </button>
                ))}
                <div className="pt-4 border-t border-border flex flex-col gap-3">
                  <Button
                    variant="outline"
                    className="w-full"
                    onClick={() => scrollToSection("#contacto")}
                  >
                    Iniciar sesión
                  </Button>
                  <Button
                    className="w-full bg-gradient-fintech text-primary-foreground font-semibold"
                    onClick={() => scrollToSection("#contacto")}
                  >
                    Solicitar demo
                  </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </header>
  );
}
