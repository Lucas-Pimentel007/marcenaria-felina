export interface ResponsiveImageAsset {
  src: string;
  srcSet?: string;
  width: number;
  height: number;
}

export const ASSETS = {
  heroMockup: {
    src: '/images/mockup_principal_630.webp',
    srcSet: '/images/mockup_principal_450.webp 450w, /images/mockup_principal_630.webp 630w',
    width: 630,
    height: 630,
  },
  heroProof: {
    src: '/images/hero_proof_224.webp',
    srcSet: '/images/hero_proof_224.webp 224w',
    width: 224,
    height: 75,
  },
  secondaryMockup: {
    src: '/images/mockup_secundario_480.webp',
    srcSet: '/images/mockup_secundario_280.webp 280w, /images/mockup_secundario_480.webp 480w',
    width: 480,
    height: 480,
  },
  carpenterPhoto: {
    src: '/images/carpenter_560.webp',
    srcSet: '/images/carpenter_380.webp 380w, /images/carpenter_560.webp 560w',
    width: 498,
    height: 660,
  },
  guaranteeSeal: {
    src: '/images/guarantee_seal_180.webp',
    srcSet: '/images/guarantee_seal_180.webp 180w',
    width: 180,
    height: 176,
  },
  carouselSheets: [
    {
      src: '/images/sheet_1_350.webp',
      srcSet: '/images/sheet_1_230.webp 230w, /images/sheet_1_350.webp 350w',
      width: 230,
      height: 325,
    },
    {
      src: '/images/sheet_2_350.webp',
      srcSet: '/images/sheet_2_230.webp 230w, /images/sheet_2_350.webp 350w',
      width: 230,
      height: 325,
    },
    {
      src: '/images/sheet_3_350.webp',
      srcSet: '/images/sheet_3_230.webp 230w, /images/sheet_3_350.webp 350w',
      width: 230,
      height: 325,
    },
    {
      src: '/images/sheet_4_350.webp',
      srcSet: '/images/sheet_4_230.webp 230w, /images/sheet_4_350.webp 350w',
      width: 230,
      height: 325,
    },
    {
      src: '/images/sheet_5_350.webp',
      srcSet: '/images/sheet_5_230.webp 230w, /images/sheet_5_350.webp 350w',
      width: 230,
      height: 325,
    },
    {
      src: '/images/sheet_6_350.webp',
      srcSet: '/images/sheet_6_230.webp 230w, /images/sheet_6_350.webp 350w',
      width: 230,
      height: 325,
    },
    {
      src: '/images/sheet_7_350.webp',
      srcSet: '/images/sheet_7_230.webp 230w, /images/sheet_7_350.webp 350w',
      width: 230,
      height: 325,
    },
  ],
  steps: [
    {
      src: '/images/step_1_224.webp',
      srcSet: '/images/step_1_224.webp 224w',
      width: 112,
      height: 112,
    },
    {
      src: '/images/step_2_224.webp',
      srcSet: '/images/step_2_224.webp 224w',
      width: 112,
      height: 112,
    },
    {
      src: '/images/step_3_224.webp',
      srcSet: '/images/step_3_224.webp 224w',
      width: 112,
      height: 112,
    },
  ],
} as const;

export const WHAT_YOU_FIND = [
  {
    title: 'Projetos organizados para facilitar a fabricação',
    description:
      'Tenha referências visuais de arranhadores, torres, nichos, camas, tocas e móveis funcionais para diferentes tipos de ambientes e necessidades.',
  },
  {
    title: 'Medidas e materiais que ajudam no planejamento',
    description:
      'Consulte dimensões sugeridas, espessuras, materiais, ferramentas e ferragens para planejar cada peça antes de iniciar a fabricação.',
  },
  {
    title: 'Montagens explicadas de maneira visual',
    description:
      'Acompanhe orientações ilustradas para compreender a estrutura dos projetos, os encaixes e as principais etapas de montagem.',
  },
  {
    title: 'Novas possibilidades para comercialização',
    description:
      'Amplie seu catálogo com ideias de produtos voltados ao mercado pet e desenvolva peças que combinem funcionalidade, conforto e decoração.',
  },
] as const;

export const AUDIENCE_CARDS = [
  {
    id: '01',
    icon: 'tools' as const,
    text: 'Fabricar móveis e acessórios felinos sem precisar desenvolver todas as ideias e referências do zero.',
  },
  {
    id: '02',
    icon: 'store' as const,
    text: 'Ampliar seu catálogo de marcenaria com produtos voltados ao mercado pet.',
  },
  {
    id: '03',
    icon: 'trending' as const,
    text: 'Aproveitar seus conhecimentos, ferramentas e materiais para explorar novas possibilidades de renda.',
  },
  {
    id: '04',
    icon: 'layers' as const,
    text: 'Construir arranhadores, tocas, nichos e móveis personalizados para gatos, mesmo estando no início da marcenaria.',
  },
] as const;

export const DELIVERABLES = [
  '50 projetos visuais de marcenaria felina.',
  'Fichas ilustradas em formato A4.',
  'Projetos de arranhadores verticais.',
  'Projetos de arranhadores horizontais.',
  'Projetos de arranhadores inclinados.',
  'Arranhadores de parede.',
  'Arranhadores com superfícies diferenciadas.',
  'Torres felinas com diferentes configurações.',
  'Torres com tocas e plataformas.',
  'Playgrounds multifuncionais.',
  'Projetos de gatificação de parede.',
  'Degraus e escadas modulares.',
  'Prateleiras e plataformas suspensas.',
  'Pontes e passarelas felinas.',
  'Nichos decorativos.',
  'Camas e redes de descanso.',
  'Tocas e casinhas felinas.',
  'Estações de alimentação.',
  'Móveis para caixas de areia.',
  'Móveis funcionais e organizadores.',
  'Rampas e escadas auxiliares.',
  'Medidas sugeridas dos projetos.',
  'Listas de materiais indicados.',
  'Planos de corte ilustrados.',
  'Ferragens e ferramentas indicadas.',
  'Orientações visuais de montagem.',
  'Dicas de acabamento e comercialização.',
  'Material digital para consulta e impressão.',
  'Acesso vitalício.',
] as const;

export const BONUSES = [
  {
    label: 'BÔNUS 01',
    name: 'CALCULADORA DE CUSTOS E PRECIFICAÇÃO FELINA',
    image: '/images/bonus_1_448.webp',
    srcSet: '/images/bonus_1_240.webp 240w, /images/bonus_1_448.webp 448w',
    value: 'R$19,90',
    benefits: [
      'Fichas para cálculo de custos.',
      'Orientações de precificação.',
      'Planejamento da margem de lucro.',
    ],
  },
  {
    label: 'BÔNUS 02',
    name: 'CATÁLOGO COMERCIAL FELINO',
    image: '/images/bonus_2_448.webp',
    srcSet: '/images/bonus_2_240.webp 240w, /images/bonus_2_448.webp 448w',
    value: 'R$17,90',
    benefits: [
      'Modelos ilustrativos de produtos.',
      'Campos para personalização.',
      'Material para apresentar aos clientes.',
    ],
  },
  {
    label: 'BÔNUS 03',
    name: 'MADEIRA QUE VIRA DINHEIRO',
    image: '/images/bonus_3_448.webp',
    srcSet: '/images/bonus_3_240.webp 240w, /images/bonus_3_448.webp 448w',
    value: 'R$14,90',
    benefits: [
      'Seleção e organização de sobras.',
      'Ideias de reaproveitamento.',
      'Possibilidades de produtos comercializáveis.',
    ],
  },
  {
    label: 'BÔNUS 04',
    name: 'MAPA VISUAL DE MATERIAIS E FERRAGENS',
    image: '/images/bonus_4_448.webp',
    srcSet: '/images/bonus_4_240.webp 240w, /images/bonus_4_448.webp 448w',
    value: 'R$16,90',
    benefits: [
      'Guia visual de madeiras e chapas.',
      'Ferragens e fixações.',
      'Revestimentos e acabamentos.',
    ],
  },
  {
    label: 'BÔNUS 05',
    name: 'KIT VENDA FELINA',
    image: '/images/bonus_5_448.webp',
    srcSet: '/images/bonus_5_240.webp 240w, /images/bonus_5_448.webp 448w',
    value: 'R$18,90',
    benefits: [
      'Textos prontos para adaptar.',
      'Mensagens de WhatsApp.',
      'Modelos de orçamento e abordagem comercial.',
    ],
  },
  {
    label: 'BÔNUS 06',
    name: 'CHECKLIST ANTIPREJUÍZO',
    image: '/images/bonus_6_448.webp',
    srcSet: '/images/bonus_6_240.webp 240w, /images/bonus_6_448.webp 448w',
    value: 'R$15,90',
    benefits: [
      'Conferência antes do corte.',
      'Revisão da montagem e acabamento.',
      'Inspeção final e entrega.',
    ],
  },
] as const;

export const TESTIMONIALS = [
  {
    name: 'Marcelo Souza',
    location: 'Campinas/SP',
    photo: '/images/cliente_01_marcelo_112.webp',
    quote:
      'Eu sempre fiz móvel grande, mas era um sufoco pra fechar venda. Comecei a levar os brinquedinhos pra feira e agora vendo toda semana. O projeto já vem com medida e preço, é só cortar e montar.',
  },
  {
    name: 'Paulo Henrique Lima',
    location: 'Goiânia/GO',
    photo: '/images/cliente_02_paulo_112.webp',
    quote:
      'Sou marceneiro há mais de 20 anos e achei que não precisava de projeto pronto. Me enganei: os planos de corte me economizam um tempão e a madeira rende muito mais. Recomendo.',
  },
  {
    name: 'Sérgio Oliveira',
    location: 'Salvador/BA',
    photo: '/images/cliente_03_sergio_112.webp',
    quote:
      'Nunca tinha feito nada pra pet. Fiz o playground de parede seguindo o passo a passo, postei no Instagram e no outro dia já tinha encomenda. Hoje é minha renda extra todo mês.',
  },
] as const;

export const BASIC_PLAN_ITEMS = [
  '50 Projetos Visuais de Marcenaria Felina.',
  'Fichas digitais em PDF.',
  'Medidas e materiais indicados.',
  'Planos de corte ilustrados.',
  'Orientações visuais de montagem.',
  'Acesso vitalício.',
  'Acesso imediato.',
  'Garantia de 7 dias.',
] as const;

export const COMPLETE_PLAN_ITEMS = [
  '50 Projetos Visuais de Marcenaria Felina.',
  'Fichas digitais em formato A4.',
  'Medidas e materiais indicados.',
  'Planos de corte ilustrados.',
  'Orientações visuais de montagem.',
  'Calculadora de Custos e Precificação Felina.',
  'Catálogo Comercial Felino.',
  'Madeira que Vira Dinheiro.',
  'Mapa Visual de Materiais e Ferragens.',
  'Kit Venda Felina.',
  'Checklist Antiprejuízo.',
  'Acesso vitalício.',
  'Acesso imediato.',
  'Garantia de 7 dias.',
] as const;

export const UPGRADE_BENEFITS = [
  '50 Projetos Visuais de Marcenaria Felina.',
  'Calculadora de Custos e Precificação.',
  'Catálogo Comercial Felino.',
  'Madeira que Vira Dinheiro.',
  'Mapa Visual de Materiais e Ferragens.',
  'Kit Venda Felina.',
  'Checklist Antiprejuízo.',
  'Acesso vitalício.',
] as const;

export const HOW_IT_WORKS_STEPS = [
  {
    title: 'Realize sua compra',
    image: ASSETS.steps[0],
    description: 'Escolha seu plano e finalize o pagamento de forma segura.',
  },
  {
    title: 'Receba seu acesso',
    image: ASSETS.steps[1],
    description:
      'Após a confirmação do pagamento, você receberá as instruções de acesso pelo e-mail informado na compra.',
  },
  {
    title: 'Baixe e utilize',
    image: ASSETS.steps[2],
    description:
      'Acesse seus arquivos digitais, consulte pelo celular ou computador e imprima as fichas sempre que precisar.',
  },
] as const;

export const FAQ_ITEMS = [
  {
    question: '1. O que são os 50 Projetos Visuais de Marcenaria Felina?',
    answer:
      'É uma coletânea digital de projetos ilustrados de móveis e acessórios para gatos, com referências de medidas, materiais, planos de corte e orientações de montagem.',
  },
  {
    question: '2. Preciso ter experiência com marcenaria?',
    answer:
      'O material pode ser consultado por iniciantes e profissionais experientes. Os projetos possuem diferentes níveis de dificuldade, e a fabricação exige conhecimentos e ferramentas compatíveis com cada modelo.',
  },
  {
    question: '3. Quais tipos de projetos estão inclusos?',
    answer:
      'Arranhadores, torres, playgrounds, nichos, prateleiras, pontes, camas, tocas, comedouros, móveis funcionais e rampas auxiliares.',
  },
  {
    question: '4. Os projetos possuem medidas e planos de corte?',
    answer:
      'Sim. As fichas incluem medidas sugeridas e referências de corte para auxiliar no planejamento. As dimensões, encaixes, cargas e fixações devem ser conferidos e adaptados antes da fabricação.',
  },
  {
    question: '5. Posso fabricar os produtos para vender?',
    answer:
      'Sim. Você poderá utilizar as referências para desenvolver e comercializar suas próprias peças físicas. Isso não autoriza revender ou distribuir os arquivos digitais do material.',
  },
  {
    question: '6. Preciso de ferramentas profissionais?',
    answer:
      'Depende do projeto escolhido. O material apresenta ferramentas indicadas para cada modelo, incluindo opções comuns de marcenaria.',
  },
  {
    question: '7. O material é físico ou digital?',
    answer:
      'O material é 100% digital, disponibilizado em arquivos PDF. Nenhum produto físico será enviado para sua residência.',
  },
  {
    question: '8. Posso acessar pelo celular?',
    answer:
      'Sim. Você poderá consultar o material pelo celular, tablet ou computador que possua um leitor de PDF.',
  },
  {
    question: '9. Posso imprimir as fichas?',
    answer:
      'Sim. As fichas foram desenvolvidas em formato A4 vertical para facilitar a impressão e a consulta na oficina.',
  },
  {
    question: '10. Qual a diferença entre o Plano Básico e o Plano Completo?',
    answer:
      'O Plano Básico inclui os 50 projetos visuais. O Plano Completo inclui os mesmos projetos mais seis bônus complementares de precificação, materiais, reaproveitamento e comercialização.',
  },
  {
    question: '11. Por quanto tempo terei acesso?',
    answer:
      'O acesso é vitalício, sem mensalidades ou pagamentos recorrentes, permitindo consultar os arquivos sempre que precisar.',
  },
  {
    question: '12. E se eu não gostar do material?',
    answer:
      'Você terá 7 dias para solicitar o reembolso conforme as condições aplicáveis à compra.',
  },
] as const;
