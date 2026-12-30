// Conteúdo oficial: rudviagens.com (consultado em 30/12/2026)
export const FONE = '5519999287766'
export const zap = (t) => `https://wa.me/${FONE}?text=${encodeURIComponent(t)}`
export const img = (n) => `${import.meta.env.BASE_URL}img/${n}.webp`
export const vid = (n) => `${import.meta.env.BASE_URL}vid/${n}.mp4`
export const LOGO = `${import.meta.env.BASE_URL}logo-rud.svg`

export const HERO = [
  { f: 'v-hero-pati', v: 'hero-pati', ms: 8600, nome: 'Vale do Pati', uf: 'BA', tipo: 'Trekking', co: '12.80° S  41.40° O' },
  { f: 'h-foz', nome: 'Foz do Iguaçu', uf: 'PR', tipo: 'Cataratas', co: '25.69° S  54.44° O' },
  { f: 'h-lencois', nome: 'Lençóis', uf: 'MA', tipo: 'Dunas', co: '2.49° S  43.13° O' },
  { f: 'h-jalapao', nome: 'Jalapão', uf: 'TO', tipo: 'Expedição', co: '10.55° S  46.42° O' },
  { f: 'h-bonito', nome: 'Bonito', uf: 'MS', tipo: 'Águas claras', co: '21.13° S  56.48° O' },
]
export const ORIGEM = { cod: 'SAO', nome: 'São Paulo', lo: -46.5, la: -23.5 }
export const ROTAS = [
  { cod: 'SLZ', nome: 'Lençóis Maranhenses', via: 'Maranhão, via São Luís', f: 'c-lencois', lo: -44.2, la: -2.6, tipo: 'Dunas e lagoas' },
  { cod: 'LEC', nome: 'Chapada Diamantina', via: 'Bahia, via Lençóis', f: 'c-diamantina', lo: -41.3, la: -12.5, tipo: 'Grutas e trilhas' },
  { cod: 'PMW', nome: 'Jalapão', via: 'Tocantins, via Palmas', f: 'c-jalapao', lo: -48.4, la: -10.3, tipo: 'Fervedouros' },
  { cod: 'IMP', nome: 'Chapada das Mesas', via: 'Maranhão, via Imperatriz', f: 'c-mesas', lo: -47.5, la: -5.5, tipo: 'Cachoeiras' },
  { cod: 'BYO', nome: 'Bonito', via: 'Mato Grosso do Sul', f: 'c-bonito', lo: -56.5, la: -21.2, tipo: 'Rios e grutas' },
  { cod: 'IGU', nome: 'Foz do Iguaçu', via: 'Paraná', f: 'c-foz', lo: -54.5, la: -25.6, tipo: 'Cataratas' },
]
export const DESTINOS = [
  { n: 'Lençóis Maranhenses', f: 'c-lencois', uf: 'Maranhão', t: 'Areia, água cristalina e a imensidão do parque.', k: 'Dunas, lagoas e Atins' },
  { n: 'Chapada Diamantina', f: 'c-diamantina', uf: 'Bahia', t: 'Trilhas, cachoeiras e grutas de água azul.', k: 'Ecoturismo e aventura' },
  { n: 'Vale do Pati', f: 'v-card-pati', v: 'card-pati', uf: 'Bahia', t: 'Caminhadas, vales e noites em meio à serra.', k: 'Trekking e natureza' },
  { n: 'Jalapão', f: 'c-jalapao', uf: 'Tocantins', t: 'Fervedouros, dunas e um cenário fora do óbvio.', k: 'Expedição pelo Cerrado' },
  { n: 'Chapada das Mesas', f: 'c-mesas', uf: 'Maranhão', t: 'Cânions e cachoeiras no sul do Maranhão.', k: 'Cachoeiras e Cerrado' },
  { n: 'Bonito', f: 'c-bonito', uf: 'Mato Grosso do Sul', t: 'Grutas e rios transparentes.', k: 'Águas cristalinas' },
  { n: 'Foz do Iguaçu', f: 'c-foz', uf: 'Paraná', t: 'A força das cataratas de perto.', k: 'Cataratas e natureza' },
  { n: 'Morro de São Paulo', f: 'c-morro', uf: 'Bahia', t: 'Praias e passeios de barco em uma ilha sem carros.', k: 'Praias da Bahia' },
  { n: 'São Sebastião', f: 'v-card-surf', v: 'card-surf', uf: 'São Paulo', t: 'Mar e Mata Atlântica, com surf, trilhas e cachoeiras.', k: 'Experiência Litoral Norte', s: 'Em breve' },
]
export const BILHETES = [
  { f: 'n-seaview', de: 'SSZ', para: 'BUE', t: 'MSC Seaview: Camboriú, Punta del Este e Buenos Aires', v: '7 noites', i: ['Saída de Santos', 'MSC Cruzeiros', 'Temporada 2026/27'], m: 'Olá! Quero uma proposta do cruzeiro MSC Seaview, 7 noites, Santos a Buenos Aires.' },
  { f: 'n-virtuosa', de: 'SSZ', para: 'MCZ', t: 'MSC Virtuosa: Búzios, Salvador e Maceió', v: '7 noites', i: ['Saída de Santos', 'MSC Cruzeiros', 'Temporada 2026/27'], m: 'Olá! Quero uma proposta do cruzeiro MSC Virtuosa, 7 noites, Santos a Maceió.' },
  { f: 'n-diadema', de: 'SSZ', para: 'ITJ', t: 'Costa Diadema: Ilhabela e Itajaí', v: '4 noites', i: ['Saída de Santos', 'Costa Cruzeiros', 'Temporada 2026/27'], m: 'Olá! Quero uma proposta do cruzeiro Costa Diadema, 4 noites, Ilhabela e Itajaí.' },
  { f: 'ceu', de: 'PTS', para: 'VOO', t: 'Consultoria individual de milhas, até a primeira emissão', v: 'R$ 800', i: ['Cerca de 2h30', 'Online ou presencial', 'Acesso ao grupo exclusivo'], m: 'Olá! Quero saber mais sobre a consultoria individual de milhas.', b: 'Quero aprender' },
]
export const RITMO = [
  { n: 'Praia e mar', d: 'Morro de São Paulo, São Sebastião', f: 'm-praia' },
  { n: 'Trilha e montanha', d: 'Vale do Pati, Chapada Diamantina', f: 'v-trilha', v: 'trilha' },
  { n: 'Rio e cachoeira', d: 'Bonito, Foz do Iguaçu, Chapada das Mesas', f: 'm-cachoeira' },
  { n: 'Dunas e fervedouros', d: 'Lençóis Maranhenses, Jalapão', f: 'm-agua' },
  { n: 'A bordo de um navio', d: 'Costa Diadema, MSC Divina, MSC Musica', f: 'n-divina' },
]
export const PASSOS = [
  { n: 'Conte sua ideia', t: 'Destino, período, companhia e orçamento, pelo WhatsApp. Sem compromisso.' },
  { n: 'Receba a proposta', t: 'Roteiro, serviços e condições montados para o seu perfil.' },
  { n: 'Confira e reserve', t: 'O que está incluído fica claro antes da contratação. O planejamento já faz parte.' },
  { n: 'Viaje com apoio', t: 'Contato direto com Rudnei pelo WhatsApp, combinado antes do embarque.' },
]
export const OPCOES = [['Lençóis', 'SLZ'], ['Diamantina', 'LEC'], ['Vale do Pati', 'LEC'], ['Jalapão', 'PMW'], ['Bonito', 'BYO'], ['Foz do Iguaçu', 'IGU'], ['Cruzeiro', 'MAR'], ['Outro', '???']]
export const ESTILOS = ['Aventura', 'Descanso', 'A dois', 'Em família', 'Em grupo']
