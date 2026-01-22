# Fintech Solutions - Landing Page

Landing page de alta conversión para Fintech Solutions, una plataforma de infraestructura financiera B2B.

## Secciones

- **Navbar**: Navegación sticky con links a secciones y CTA "Solicitar demo"
- **Hero**: Propuesta de valor principal con mockup de dashboard interactivo
- **Cómo funciona**: 3 pasos de implementación
- **Servicios**: Grid de 6 servicios (Pagos, KYC, Fraude, Open Banking, Wallets, APIs)
- **Casos de éxito**: Stats + 3 mini casos con resultados medibles
- **Seguridad & Compliance**: Features de seguridad + prácticas de compliance
- **FAQ**: Preguntas frecuentes con accordion
- **Contacto**: Formulario de lead calificado
- **Footer**: Links, redes sociales, legal

## Stack

- React + TypeScript
- Tailwind CSS + shadcn/ui
- Inter + Plus Jakarta Sans fonts
- Tema oscuro con acentos verdes/cyan (fintech aesthetic)

## Estructura de componentes

```
src/components/landing/
├── Navbar.tsx
├── HeroSection.tsx
├── HowItWorksSection.tsx
├── ServicesSection.tsx
├── SocialProofSection.tsx
├── SecuritySection.tsx
├── FAQSection.tsx
├── ContactSection.tsx
└── Footer.tsx
```

## Personalización

- Colores: Modificar variables CSS en `src/index.css`
- Textos: Editar directamente en cada componente
- Logos de clientes: Reemplazar placeholders en `SocialProofSection.tsx`
