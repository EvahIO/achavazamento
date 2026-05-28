export const site = {
  name: "Acha Vazamento",
  tagline: "Soluções definitivas para vazamentos na sua casa",
  description:
    "Encanador em Foz do Iguaçu com mais de 20 anos localizando vazamentos sem quebradeira. Atendimento rápido, diagnóstico preciso e garantia em todo serviço.",
  yearsExperience: 20,
  city: "Foz do Iguaçu",
  state: "PR",
  whatsappPrimary: "5545998223765",
  whatsappPrimaryDisplay: "(45) 99822-3765",
  whatsappSecondary: "5545984046202",
  whatsappSecondaryDisplay: "(45) 98404-6202",
  email: "contato@achavazamento.com",
  url: "https://achavazamento.com",
  whatsappLink:
    "https://wa.me/5545998223765?text=Ol%C3%A1!%20Vim%20pelo%20site%20e%20preciso%20de%20um%20or%C3%A7amento.",
} as const;

export type ServiceIcon =
  | "search"
  | "wrench"
  | "settings"
  | "droplets"
  | "flame"
  | "container"
  | "shield"
  | "hammer";

export const services: ReadonlyArray<{
  title: string;
  description: string;
  icon: ServiceIcon;
  image: string;
  imageAlt: string;
  highlight?: boolean;
}> = [
  {
    title: "Localização de Vazamento",
    description:
      "Encontramos vazamentos sem quebrar suas paredes ou pisos. Equipamentos de geofone e gás traçador.",
    icon: "search",
    image:
      "https://images.unsplash.com/photo-1676210134188-4c05dd172f89?auto=format&fit=crop&w=900&q=85",
    imageAlt: "Profissional localizando vazamento em parede",
    highlight: true,
  },
  {
    title: "Desentupimento",
    description:
      "Pia, vaso, ralo, esgoto e caixa de gordura. Resolvemos com máquina rotativa e hidrojato.",
    icon: "wrench",
    image:
      "https://images.unsplash.com/photo-1745265796934-c34e78554872?auto=format&fit=crop&w=900&q=85",
    imageAlt: "Ralo de metal sendo desentupido",
  },
  {
    title: "Reparos Hidráulicos",
    description:
      "Troca de registros, sifões, conexões, torneiras e tubulações com garantia.",
    icon: "settings",
    image:
      "https://images.unsplash.com/photo-1526898943670-92bfa9f94c12?auto=format&fit=crop&w=900&q=85",
    imageAlt: "Reparo hidráulico em cano",
  },
  {
    title: "Infiltrações",
    description:
      "Diagnóstico da origem, reparo definitivo e orientação para impermeabilização.",
    icon: "droplets",
    image:
      "https://images.unsplash.com/photo-1635513262547-520ac21726ce?auto=format&fit=crop&w=900&q=85",
    imageAlt: "Parede com infiltração e tinta descascando",
  },
  {
    title: "Água Quente e Fria",
    description:
      "Instalação e manutenção de aquecedores, boilers e tubulações de água quente.",
    icon: "flame",
    image:
      "https://images.unsplash.com/photo-1652662700928-5a4685e87d64?auto=format&fit=crop&w=900&q=85",
    imageAlt: "Chuveiro com água quente saindo",
  },
  {
    title: "Caixa d'Água e Cisternas",
    description:
      "Instalação, limpeza, higienização e laudo. Sua água potável em segurança.",
    icon: "container",
    image: "/services/caixa-dagua.jpg.png",
    imageAlt: "Caixa d'água azul instalada no telhado",
  },
  {
    title: "Bloqueador de Ar",
    description:
      "Instalação de bloqueador para o cavalo de pau no hidrômetro parar de rodar à toa.",
    icon: "shield",
    image:
      "https://images.unsplash.com/photo-1776802740593-ab7833cd813a?auto=format&fit=crop&w=900&q=85",
    imageAlt: "Hidrômetros e medidores de água em parede",
  },
  {
    title: "Encanador Geral",
    description:
      "Pequenos reparos, manutenções preventivas e instalações em geral.",
    icon: "hammer",
    image:
      "https://images.unsplash.com/photo-1676210133055-eab6ef033ce3?auto=format&fit=crop&w=900&q=85",
    imageAlt: "Encanador trabalhando em pia",
  },
];

export const steps = [
  {
    number: "01",
    title: "Chame pelo WhatsApp",
    description:
      "Mande uma mensagem descrevendo o problema. Atendemos rápido e tiramos suas dúvidas.",
  },
  {
    number: "02",
    title: "Visita e diagnóstico",
    description:
      "Vamos até o local com os equipamentos certos para encontrar a causa real do problema.",
  },
  {
    number: "03",
    title: "Orçamento honesto",
    description:
      "Você recebe um orçamento claro, sem surpresas. Só começa o serviço com sua aprovação.",
  },
  {
    number: "04",
    title: "Serviço com garantia",
    description:
      "Executamos o reparo e damos garantia. Você fica tranquilo, sem quebradeira à toa.",
  },
] as const;

export type Testimonial = {
  name: string;
  location?: string;
  date: string;
  text: string;
  rating: number;
  avatar?: string;
};

export const testimonials: ReadonlyArray<Testimonial> = [
  {
    name: "Matheus de Freitas Rodrigues",
    date: "20/03/2024",
    rating: 5,
    avatar: "/reviews/Matheus-de-freitas-Rodrigues.png",
    text: "Equipe muiito profissional. Resolveram meu problema e estou muito satisfeito com o resultado. Estão de parabéns gurizada. Super recomendo rapaziada, pode confiar!",
  },
  {
    name: "Thiago Henrique",
    date: "20/03/2024",
    rating: 5,
    avatar: "/reviews/Thiago-Henrique.png",
    text: "Equipe muito bem capacitada, eficaz, eficiência e agilidade. Todos uniformizados e muito educados. Resolveram meus problemas, acharam o vazamento e fazendo pouco estrago. Serviço muito bom e recomendo!!!",
  },
  {
    name: "Lucas Zilio",
    date: "09/11/2023",
    rating: 5,
    avatar: "/reviews/Lucas_Zilio.png",
    text: "Melhor serviço de encanamento de Foz do Iguaçu e região. Recomendo, precisei de ajuda as 11horas da noite e vieram me socorrer.",
  },
  {
    name: "Pacagnan Alisson",
    date: "09/11/2023",
    rating: 5,
    avatar: "/reviews/Pacagnan-Alisson.png",
    text: "Serviço de qualidade e eficaz, preço justo com excelentes profissionais.",
  },
  {
    name: "Ana Chabatura",
    date: "09/11/2023",
    rating: 5,
    avatar: "/reviews/Ana-Chabatura.svg",
    text: "Excelente atendimento, responsáveis e pontuais, recomendo.",
  },
  {
    name: "Alexandra Pacagnan",
    date: "09/11/2023",
    rating: 5,
    text: "Ótimo atendimento da empresa acha vazamento, serviço de qualidade, parabéns!",
  },
];

export const googleReviewLink =
  "https://www.google.com/search?q=Acha+Vazamento+Foz+do+Igua%C3%A7u";

export const faqs = [
  {
    q: "Vocês quebram a parede para achar o vazamento?",
    a: "Não. Usamos equipamentos como geofone eletrônico e gás traçador para localizar o ponto exato sem quebradeira. Só se mexe na estrutura no ponto certo, depois do diagnóstico.",
  },
  {
    q: "Atendem em fins de semana e feriados?",
    a: "Sim. Atendemos emergências 7 dias por semana em Foz do Iguaçu e região, sem cobrança abusiva.",
  },
  {
    q: "Quanto custa uma visita técnica?",
    a: "Trabalhamos com orçamento prévio. Você só paga depois de aprovar o serviço. Cobramos a visita apenas quando há deslocamento longo, e isso é avisado antes.",
  },
  {
    q: "Vocês dão garantia no serviço?",
    a: "Sim. Todo reparo executado tem garantia. Se o problema voltar na mesma região no prazo combinado, voltamos sem custo.",
  },
  {
    q: "Quais formas de pagamento aceitam?",
    a: "Pix, cartão de crédito e débito (com ou sem parcelamento), dinheiro e transferência. Veja a seção de pagamento para detalhes.",
  },
  {
    q: "Atendem fora de Foz do Iguaçu?",
    a: "Sim, atendemos a região: Foz do Iguaçu, Santa Terezinha de Itaipu, São Miguel do Iguaçu, Medianeira e cidades próximas. Consulte deslocamento.",
  },
] as const;

export const coverage = [
  "Foz do Iguaçu",
  "Santa Terezinha de Itaipu",
  "São Miguel do Iguaçu",
  "Medianeira",
  "Itaipulândia",
  "Matelândia",
] as const;

export const paymentMethods = [
  {
    name: "Pix",
    description: "Pagamento instantâneo, com 5% de desconto à vista.",
    icon: "qr-code" as const,
    color: "from-emerald-500 to-teal-500",
  },
  {
    name: "Cartão de Crédito",
    description: "Parcele em até 6x sem juros nos principais cartões.",
    icon: "credit-card" as const,
    color: "from-violet-500 to-fuchsia-500",
  },
  {
    name: "Cartão de Débito",
    description: "Pague à vista direto da sua conta, prático e seguro.",
    icon: "credit-card" as const,
    color: "from-sky-500 to-blue-500",
  },
  {
    name: "Dinheiro",
    description: "Pagamento em espécie no momento da finalização do serviço.",
    icon: "banknote" as const,
    color: "from-amber-500 to-orange-500",
  },
];
