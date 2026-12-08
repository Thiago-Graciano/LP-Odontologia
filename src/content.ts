// Todo o texto e contato da página fica aqui. Para mudar a LP, comece por este arquivo.
import clinica from './assets/images/clinica.webp'
import dente from './assets/images/dente.webp'
import dentista from './assets/images/dentista.webp'
import renders from './assets/images/renders.webp'
import sorriso from './assets/images/sorriso.webp'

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

export const images = { sorriso, clinica, dente, dentista, renders }

export const hero = {
  lines: ['Sorrir sem', 'pensar', 'duas vezes.'],
  lead: 'Odontologia estética e preventiva com planejamento digital. Você vê como o sorriso vai ficar antes de começar.',
  photoAlt: 'Mulher sorrindo com dentes brancos e naturais',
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
  steps: [
    { title: 'Escaneamento 3D', text: 'Sem massinha: um scanner copia seus dentes em cerca de 5 minutos.' },
    { title: 'Simulação', text: 'Mostramos na tela como o sorriso vai ficar e ajustamos junto com você.' },
    { title: 'Prova em boca', text: 'Uma versão provisória para você sentir o formato antes do definitivo.' },
    { title: 'Tratamento', text: 'Executamos o plano aprovado, com retornos já agendados.' },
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
  signature: 'M 24.96 81.93 C 21.66 76.85 6.51 63.84 5.35 51.63 C 4.19 39.42 9.80 17.14 17.83 8.85 C 25.85 0.56 45.72 -2.12 53.48 1.72 C 61.23 5.55 66.58 22.48 64.17 32.02 C 61.76 41.56 47.50 51.89 39.22 58.76 C 30.93 65.62 11.32 71.23 14.26 73.02 C 17.20 74.80 47.24 75.16 57.04 69.45 C 66.84 63.75 68.89 38.79 73.08 38.79 C 77.27 38.79 79.05 68.29 82.00 69.45 C 84.94 70.61 87.97 45.48 90.91 45.48 C 93.85 45.48 96.88 70.70 99.82 69.45 C 102.76 68.20 105.79 38.17 108.73 38.17 C 111.67 38.17 114.70 68.20 117.65 69.45 C 120.59 70.70 123.62 45.57 126.56 45.57 C 129.50 45.57 132.80 75.96 135.47 69.45 C 138.14 62.95 141.98 7.60 142.60 6.71 C 143.22 5.82 137.88 53.68 139.04 64.10 C 140.19 74.53 146.17 64.10 149.73 69.45 C 153.30 74.80 159.53 94.67 160.43 96.19 C 161.32 97.70 153.92 83.98 155.08 78.36 C 156.24 72.75 164.26 74.18 167.56 62.32 C 170.85 50.47 174.06 6.97 174.69 7.33 C 175.31 7.60 169.96 53.77 171.12 64.10 C 172.28 74.44 178.25 64.10 181.82 69.45 C 185.38 74.80 191.62 94.67 192.51 96.19 C 193.40 97.70 186.01 83.98 187.16 78.36 C 188.32 72.75 194.03 66.51 199.64 62.32 C 205.26 58.13 214.79 51.00 221.03 53.41 C 227.27 55.82 253.47 69.45 237.07 76.58 C 220.67 83.71 154.63 92.36 122.82 96.19 C 91.09 100.02 66.84 100.38 46.35 99.75 C 25.85 99.13 7.75 93.78 0 92.62',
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
