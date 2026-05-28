# Acha Vazamento — Site novo

Refeito do zero em Next.js 16 + Tailwind CSS v4. Visual moderno, vibrante e
amigável, com foco em conversão via WhatsApp.

## Rodar localmente

```bash
npm install
npm run dev
```

Abra http://localhost:3000.

## Estrutura

```
app/
  layout.tsx       # Metadata, fonts, SEO
  page.tsx         # Composição das seções
  globals.css      # Tailwind v4 + tokens de design
components/        # Header, Hero, Services, etc.
lib/site-config.ts # Telefones, serviços, FAQ, depoimentos
```

## Onde editar coisas comuns

- **Telefone/WhatsApp/e-mail**: `lib/site-config.ts` → objeto `site`
- **Serviços**: `lib/site-config.ts` → array `services`
- **Depoimentos**: `lib/site-config.ts` → array `testimonials`
- **FAQ**: `lib/site-config.ts` → array `faqs`
- **Formas de pagamento**: `lib/site-config.ts` → array `paymentMethods`
- **Cidades atendidas**: `lib/site-config.ts` → array `coverage`
- **Cores da marca**: `app/globals.css` → bloco `@theme`

## Deploy

Recomendado: Vercel. Basta conectar o repositório.

```bash
npm run build
npm start
```
