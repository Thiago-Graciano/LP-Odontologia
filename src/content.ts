// Todo o texto e contato da página fica aqui. Para mudar a LP, comece por este arquivo.
import clinica from './assets/images/clinica.webp'
import dente from './assets/images/dente.webp'
import dentista from './assets/images/dentista.webp'
import renders from './assets/images/renders.webp'
import etapaEscaneamento from './assets/images/etapa-escaneamento.webp'
import etapaProva from './assets/images/etapa-prova.webp'
import etapaSimulacao from './assets/images/etapa-simulacao.webp'
import etapaTratamento from './assets/images/etapa-tratamento.webp'
import sorrisoAntes from './assets/images/sorriso-antes.webp'
import sorrisoDentesClaros from './assets/images/sorriso-dentes-claros.webp'
import sorrisoHero from './assets/images/sorriso-hero.webp'

export const brand = {
  name: 'lumi',
  whatsapp: '5500000000000', // trocar pelo número real da clínica (só dígitos, com DDI e DDD)
}

export const nav = [
  { label: 'Tratamentos', href: '#tratamentos' },
  { label: 'Simulador', href: '#simulador' },
  { label: 'Clínica', href: '#clinica' },
  { label: 'Dúvidas', href: '#duvidas' },
]

export const images = { sorrisoAntes, sorrisoDentesClaros, clinica, dente, dentista, renders }

/**
 * Foto do hero. `focus` é o centro da boca e `mouth` a largura da boca, em fração da foto:
 * a animação usa isso para a cápsula do título mostrar o sorriso e depois abrir até a foto inteira.
 * `position` é o object-position da foto na tela cheia.
 */
export const heroPhoto = { src: sorrisoHero, width: 1536, height: 864, focus: [0.6, 0.458], mouth: 0.104, position: [0.6, 0.4] } as const

export const hero = {
  lines: ['Sorrir sem', 'pensar', 'duas vezes.'],
  lead: 'Odontologia estética e preventiva com planejamento digital. Você vê como o sorriso vai ficar antes de começar.',
  photoAlt: 'Mulher de cabelo cacheado rindo, com dentes brancos e naturais',
  nextSlot: 'Amanhã, 9h30',
  proof: { count: '+2.400 sorrisos planejados', since: 'na clínica desde 2016', initials: ['FL', 'AM', 'RS', 'JP'] },
  outroTitle: 'Planejado no digital.\nFeito à mão.',
  outroText: 'Escaneamos seu sorriso em 3D, simulamos o resultado e só começamos quando você aprovar.',
  glassCards: [
    { title: 'Clareamento', text: 'Sessão de 60 minutos com controle de sensibilidade' },
    { title: 'Alinhadores invisíveis', text: 'Planejamento 3D incluso na avaliação' },
    { title: 'Lentes de porcelana', text: 'Prova em boca antes de cimentar' },
  ],
}

/** `crop`: [x, y, largura, altura] em % da imagem de renders 3D. Vazio = sem objeto 3D. */
export const treatments = {
  title: 'Tratamentos para\ncada sorriso.',
  lead: 'Da limpeza de rotina às lentes de porcelana, tudo começa com a mesma avaliação digital.',
  items: [
    { name: 'Lentes de contato dental', text: 'Lâminas de porcelana de 0,3 mm que corrigem cor, forma e pequenos espaços.', tag: 'Prova antes de cimentar', crop: [7, 26, 18, 48], size: 'wide' },
    { name: 'Alinhadores invisíveis', text: 'Placas transparentes trocadas a cada 10 dias, planejadas em 3D.', tag: 'Planejamento 3D incluso', crop: [31, 27, 38, 43], size: 'wide' },
    { name: 'Implantes', text: 'Guia cirúrgico digital e carga imediata quando indicada.', tag: 'Com tomografia', crop: [74, 17, 19, 68], size: 'regular' },
    { name: 'Clareamento', text: 'Consultório e moldeira caseira combinados, com controle de sensibilidade.', tag: '3 a 4 semanas', crop: [], size: 'regular', dark: true },
    { name: 'Prevenção e limpeza', text: 'Profilaxia, flúor e check-up para manter o resultado por muitos anos.', tag: 'A cada 6 meses', crop: [], size: 'regular', tooth: true },
  ],
}

/** Escala de cor dental (Vita). `strength` é quanto do "depois" aparece no comparador. */
export const simulator = {
  title: 'Veja até onde o seu\nsorriso pode ir.',
  text: 'Arraste a alça sobre a foto ou escolha um tom da escala. Na avaliação, fazemos essa simulação com a foto do seu sorriso.',
  note: 'Simulação ilustrativa. O tom possível depende da avaliação clínica.',
  shades: [
    { code: 'A3', color: '#e6d5ae', strength: 0 },
    { code: 'A2', color: '#ede0c2', strength: 20 },
    { code: 'A1', color: '#f3ead6', strength: 40 },
    { code: 'B1', color: '#f8f3e7', strength: 60 },
    { code: 'BL2', color: '#fcfaf4', strength: 80 },
    { code: 'BL1', color: '#ffffff', strength: 100 },
  ],
}

export const planning = {
  title: 'Você vê o resultado\nantes de começar.',
  lead: 'Quatro etapas, sempre nesta ordem. Nenhum procedimento começa sem a sua aprovação.',
  hint: 'Passe o mouse sobre uma etapa para ver como ela acontece.',
  steps: [
    { image: etapaEscaneamento, title: 'Escaneamento 3D', text: 'Sem massinha: um scanner copia seus dentes em cerca de 5 minutos.' },
    { image: etapaSimulacao, title: 'Simulação', text: 'Mostramos na tela como o sorriso vai ficar e ajustamos junto com você.' },
    { image: etapaProva, title: 'Prova em boca', text: 'Uma versão provisória para você sentir o formato antes do definitivo.' },
    { image: etapaTratamento, title: 'Tratamento', text: 'Executamos o plano aprovado, com retornos já agendados.' },
  ],
}

export const clinic = {
  title: 'Atendimento\nsem pressa.',
  text: 'Consultas longas, explicação em linguagem simples e um único dentista acompanhando você do começo ao fim.',
  perks: ['Consultas de 60 minutos', 'Sedação consciente para quem tem medo de dentista', 'Estacionamento no local', 'Pagamento facilitado no cartão'],
  imageAlt: 'Consultório claro com cadeira odontológica e janela para um jardim',
}

export const dentist = {
  name: 'Dra. Marina Alves',
  bio: 'Dentista responsável pela clínica, especialista em prótese e estética. Ela faz pessoalmente o planejamento digital de cada sorriso e acompanha todas as etapas.',
  credentials: ['Especialista em Prótese Dentária', 'Mestre em Odontologia Estética', '12 anos de consultório e mais de 2.400 sorrisos planejados'],
  cro: 'CRO 00000 (fictício)',
  imageAlt: 'Dra. Marina Alves sorrindo no consultório',
  // Assinatura desenhada no Figma (viewBox 0 0 242 100).
}

export const testimonials = {
  title: 'Quem já sorriu\npor aqui.',
  items: [
    { quote: 'Eu tinha vergonha de sorrir em foto. Ver a simulação antes me deu coragem, e o resultado ficou igualzinho.', name: 'Fernanda L.', treatment: 'Lentes de porcelana' },
    { quote: 'Morro de medo de dentista e fui atendido com calma, sem ninguém me apressar. Terminei o tratamento sem faltar uma consulta.', name: 'André M.', treatment: 'Alinhadores invisíveis' },
  ],
}

export const faq = {
  title: 'Dúvidas\nfrequentes.',
  items: [
    { q: 'A primeira avaliação tem custo?', a: 'A avaliação com escaneamento 3D é gratuita e dura cerca de 50 minutos. Você sai com o plano de tratamento por escrito.' },
    { q: 'O clareamento deixa os dentes sensíveis?', a: 'Pode haver sensibilidade leve nos primeiros dias. Usamos gel dessensibilizante e ajustamos a concentração ao seu caso.' },
    { q: 'Quanto tempo dura o tratamento com alinhadores?', a: 'Em média de 6 a 18 meses, dependendo do caso. A simulação 3D mostra a estimativa antes de começar.' },
    { q: 'Vocês atendem crianças?', a: 'Sim, a partir dos 6 anos, com consultas mais curtas e foco em prevenção.' },
  ],
}

export const booking = {
  title: 'Sua avaliação\ncomeça com um oi.',
  text: 'Escolha o dia e o horário aqui mesmo. A avaliação com escaneamento 3D é gratuita e dura cerca de 50 minutos.',
  info: ['Rua Sergipe, 820, Centro', 'Segunda a sexta, das 8h às 19h', 'Sábado, das 8h às 12h'],
  // shortcut: horários fixos de exemplo; para produção, ler da agenda real (Google Agenda ou Calendly).
  days: [
    { label: 'Seg', date: '14' },
    { label: 'Ter', date: '15' },
    { label: 'Qua', date: '16' },
    { label: 'Qui', date: '17' },
    { label: 'Sex', date: '18' },
  ],
  slots: ['8h30', '9h30', '11h00', '14h00', '15h30', '17h00'],
}

export const footer = {
  columns: [
    { title: 'Clínica', items: ['Tratamentos', 'Planejamento', 'Dúvidas'] },
    { title: 'Contato', items: ['WhatsApp', 'Instagram', 'E-mail'] },
    { title: 'Horário', items: ['Seg a sex, 8h às 19h', 'Sábado, 8h às 12h'] },
  ],
  legal: 'Responsável técnica: Dra. Marina Alves, CRO 00000 (dados fictícios). © 2026 Lumi Odontologia. Projeto conceitual de portfólio.',
}
