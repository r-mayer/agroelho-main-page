export const whatsapp = 'https://wa.me/message/J57N5N4EYMD4D1'
export const instagram = 'https://www.instagram.com/agroelhopetcenter/'
export const services = [
  {
    id: 'petshop',
    title: 'Pet shop & delivery',
    copy: 'Da ração dos cães ao feno dos porquinhos-da-índia, peça pelo WhatsApp para retirar ou receber em casa.',
    action: 'Pedir pelo WhatsApp',
  },
  {
    id: 'banho',
    title: 'Banho e tosa',
    copy: 'Um banho caprichado e a tosa do jeitinho do seu pet. Combine o horário com a equipe.',
    action: 'Agendar banho e tosa',
  },
  {
    id: 'farmacia',
    title: 'Farmácia pet',
    copy: 'Consulte a disponibilidade de medicamentos e itens de cuidado para o seu companheiro.',
    action: 'Consultar um produto',
  },
  {
    id: 'vet',
    whatsapp: 'https://wa.me/5527993169904',
    title: 'Consultório veterinário',
    copy: 'Atendimento veterinário em anexo à loja. Fale com a equipe para saber os horários.',
    action: 'Consultar horários',
  },
]
// Narrative draft. Replace the intermediate chapters with the family's archive.
export const chapters = [
  {
    label: '1994',
    title: 'Uma loja de portas abertas',
    text: 'A história da Agroelho começa em Vitória. Pelo balcão passaram os primeiros vizinhos e os pets que fariam parte dessa história.',
    image: 'fachada-antiga',
    caption: 'Uma fachada da Agroelho em outro endereço. Imagem de referência.',
  },
  {
    label: 'Segundo endereço',
    title: 'Mais espaço para receber',
    text: 'A loja cresceu junto com a vizinhança. Um novo endereço abriu espaço para mais produtos e para as conversas de sempre.',
    image: 'fachada-antiga',
    caption: 'Registro de uma das fachadas anteriores da loja.',
  },
  {
    label: 'Terceiro endereço',
    title: 'O cuidado ganhou espaço',
    text: 'Entre uma mudança e outra, a Agroelho foi ganhando o tamanho de hoje, sempre perto de quem acompanhou essa trajetória.',
    image: 'loja',
    caption: 'Detalhe da loja. Foto de referência para este capítulo.',
  },
  {
    label: 'Hoje',
    title: 'Nosso endereço na Maruípe',
    text: 'Hoje, a Avenida Maruípe, 1530, reúne pet shop, banho e tosa, farmácia pet e consultório veterinário em anexo.',
    image: 'fachada-atual',
    caption: 'A fachada da Agroelho na Avenida Maruípe, em Vitória.',
  },
]

export const sectors = [
  { name: 'Cães', image: 'setor-caes', items: 'Rações, petiscos e acessórios de passeio' },
  { name: 'Gatos', image: 'setor-gatos', items: 'Sachês, areias, arranhadores e brinquedos' },
  { name: 'Aves', image: 'setor-aves', items: 'Gaiolas, comedouros e misturas de sementes' },
  { name: 'Peixes', image: 'setor-peixes', items: 'Alimentos e acessórios para aquários' },
  { name: 'Roedores', image: 'setor-roedores', items: 'Alimentos, forração e acessórios para pequenos roedores' },
  { name: 'Farmácia pet', image: 'slide-protecao', items: 'Medicamentos, antipulgas e carrapaticidas' },
  { name: 'Plantas', image: 'jardim-plantas', items: 'Terra, substratos, adubos e fertilizantes', target: '#plantas' },
  { name: 'Vasos', image: 'jardim-vasos', items: 'Vasos e cuias para a casa e o jardim', target: '#vasos' },
]

// Seleção ilustrativa. Troque os itens e as fotos pelos destaques reais da loja.
export const featuredProducts = [
  { name: 'Ração para cães adultos', category: 'Alimentação', image: 'produto-racao' },
  { name: 'Sachês para gatos', category: 'Alimentação', image: 'produto-sache' },
  { name: 'Areia higiênica', category: 'Higiene', image: 'produto-areia' },
  { name: 'Feno para porquinhos-da-índia', category: 'Alimentação', image: 'produto-feno' },
  { name: 'Mordedor de corda', category: 'Brinquedos', image: 'produto-corda' },
]

export const campaigns = {
  delivery: {
    label: 'Delivery Agroelho',
    title: 'Da Maruípe para a sua porta.',
    copy: 'Entrega rápida em Vitória e região da Grande Vitória. Mande sua lista e consulte o prazo para o seu bairro.',
    action: 'Pedir pelo WhatsApp',
    image: 'campanha-entrega',
    alt: 'Ilustração de uma entrega de moto pela orla de Vitória',
  },
  cats: {
    label: 'Brinquedos para gatos',
    title: 'Varinhas, brinquedos e arranhadores',
    copy: 'Varinhas, bolinhas e arranhadores para os pequenos caçadores de casa. Peça à equipe as opções da loja.',
    action: 'Ver brinquedos no WhatsApp',
    image: 'vitrine-gatos',
    alt: 'Varinhas de penas, bolinhas e arranhadores no expositor de brinquedos',
  },
}

export const productSlides = [
  campaigns.cats,
  {
    label: 'Coleiras para cães',
    title: 'Coleiras, guias e peitorais',
    copy: 'Coleiras e guias para o passeio de todo dia. Peça ajuda para escolher o tamanho do seu cão.',
    action: 'Consultar coleiras',
    image: 'vitrine-coleiras',
    alt: 'Coleiras, guias e peitorais de várias cores pendurados no expositor',
  },
  {
    label: 'Banho em casa',
    title: 'Shampoos e acessórios para banho',
    copy: 'Shampoos e cosméticos para a rotina de banho do seu pet. Consulte as linhas disponíveis na loja.',
    action: 'Consultar shampoos',
    image: 'vitrine-banho',
    alt: 'Prateleiras com shampoos, escovas e acessórios de banho',
  },
  {
    label: 'Farmácia pet',
    title: 'Antipulgas e carrapaticidas',
    copy: 'Já sabe qual antiparasitário seu veterinário indicou? Envie o nome e a apresentação para consultar o valor e a disponibilidade.',
    action: 'Falar com a farmácia',
    image: 'vitrine-farmacia',
    alt: 'Prateleiras ilustrativas com embalagens de produtos veterinários',
  },
  {
    label: 'Roedores',
    title: 'Casinhas e acessórios para roedores',
    copy: 'Casinhas, túneis e comedouros para hamsters e porquinhos-da-índia. Conte à equipe qual é o seu pet e consulte os modelos e tamanhos.',
    action: 'Ver itens para roedores',
    image: 'vitrine-roedores',
    alt: 'Feno, casinhas de madeira, túneis e comedouros para roedores',
  },
  {
    label: 'Aves',
    title: 'Gaiolas e acessórios para aves',
    copy: 'Gaiolas, poleiros, comedouros e bebedouros. Pergunte à equipe pelos modelos e medidas.',
    action: 'Ver itens para aves',
    image: 'vitrine-aves',
    alt: 'Gaiolas, poleiros, comedouros e sacos de sementes para aves',
  },
]

export const gardenFeatures = [
  {
    id: 'plantas',
    label: 'Produtos para plantas',
    title: 'O jardim começa na terra.',
    copy: 'Terra premium, substratos e composto orgânico para o plantio. Consulte também os adubos e fertilizantes da loja.',
    action: 'Consultar produtos para plantas',
    image: 'jardim-plantas',
    alt: 'Bancada de jardinagem com folhagens e sacos de substrato',
  },
  {
    id: 'vasos',
    label: 'Vasos Fortlev',
    title: 'Um vaso para cada canto.',
    copy: 'Da cuia para suculentas ao vaso alto para a varanda, combine cores, formatos e tamanhos. Peça fotos e medidas pelo WhatsApp.',
    action: 'Ver modelos de vasos',
    image: 'jardim-vasos',
    alt: 'Composição ilustrativa de vasos e cuias de diferentes formatos',
  },
]

export const brands = [
  ['quatree', 'Quatree'],
  ['simparic', 'Simparic'],
  ['churu', 'Churu'],
  ['purina', 'Purina'],
  ['defenza', 'Defenza'],
  ['credeli', 'Credeli'],
  ['pedigree', 'Pedigree'],
  ['barracao', 'Barracão Pet'],
  ['premier', 'PremieR'],
  ['organnact', 'Organnact'],
  ['meucao', 'Meu Cão'],
  ['pet27', 'Pet 27'],
  ['globalvet', 'Globalvet'],
  ['alinutri', 'Alinutri'],
  ['granplus', 'GranPlus'],
  ['distak', 'Distak'],
]
