// Popula o Firestore com produtos de demonstração.
// Uso:
//   node --env-file=.env.local scripts/seed-produtos.mjs            (só mostra as imagens encontradas)
//   node --env-file=.env.local scripts/seed-produtos.mjs --gravar   (grava no Firestore)
import { initializeApp, cert } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';

const UA = 'CLCStoreDemo/1.0 (https://github.com/allanlealluz/clc)';

const PRODUTOS = [
  // Utilidades
  { slug: 'liquidificador-3em1', nome: 'Liquidificador 3 em 1', preco: 189.9, wiki: 'Liquidificador', wikiLang: 'pt', termo: 'blender kitchen', descricao: 'Liquidificador com jarra de vidro, 3 velocidades e função pulsar.' },
  { slug: 'batedeira-planetaria', nome: 'Batedeira Planetária', preco: 249.9, wiki: 'Mixer (appliance)', termo: 'stand mixer', descricao: 'Batedeira planetária com tigela de inox e 5 velocidades.' },
  { slug: 'air-fryer-5l', nome: 'Air Fryer 5L', preco: 349.9, wiki: 'Air fryer', termo: 'air fryer', descricao: 'Fritadeira elétrica sem óleo, 5 litros, com timer e cesto antiaderente.' },
  { slug: 'cafeteira-eletrica', nome: 'Cafeteira Elétrica', preco: 129.9, wiki: 'Coffeemaker', termo: 'coffee maker', descricao: 'Cafeteira para 15 xícaras com filtro permanente e sistema corta-pingos.' },
  { slug: 'chaleira-eletrica', nome: 'Chaleira Elétrica', preco: 89.9, wiki: 'Electric kettle', termo: 'electric kettle', descricao: 'Chaleira elétrica inox 1,8L com desligamento automático.' },
  { slug: 'sanduicheira-grill', nome: 'Sanduicheira Grill', preco: 119.9, wiki: 'Sandwich toaster', termo: 'sandwich maker', descricao: 'Sanduicheira antiaderente com placas removíveis e trava de segurança.' },
  { slug: 'mixer-mao', nome: 'Mixer de Mão', preco: 99.9, wiki: 'Hand mixer', termo: 'hand mixer', descricao: 'Mixer 300W com acessórios para bater, triturar e misturar.' },
  { slug: 'ferro-passar-vapor', nome: 'Ferro de Passar com Vapor', preco: 139.9, wiki: 'Clothes iron', termo: 'clothes iron', descricao: 'Ferro com vapor vertical, base antiaderente e desligamento automático.' },
  { slug: 'aspirador-po', nome: 'Aspirador de Pó', preco: 279.9, wiki: 'Vacuum cleaner', termo: 'vacuum cleaner', descricao: 'Aspirador compacto 1200W com filtro HEPA lavável.' },
  { slug: 'ventilador-mesa', nome: 'Ventilador de Mesa', preco: 79.9, wiki: 'Fan (machine)', termo: 'table fan', descricao: 'Ventilador silencioso de 30 cm com 3 velocidades e oscilação.' },
  { slug: 'jogo-panelas', nome: 'Jogo de Panelas 5 Peças', preco: 219.9, wiki: 'Cookware and bakeware', termo: 'cookware set', descricao: 'Conjunto antiaderente com panelas, frigideira e tampas de vidro.' },
  { slug: 'potes-mantimentos', nome: 'Conjunto de Potes Herméticos', preco: 69.9, wiki: 'Food storage container', termo: 'food storage containers', descricao: 'Kit com 5 potes herméticos livres de BPA para organizar a cozinha.' },
  { slug: 'jarra-vidro', nome: 'Jarra de Vidro', preco: 49.9, wiki: 'Jug', termo: 'glass pitcher', descricao: 'Jarra de vidro resistente 1,5L com tampa de inox.' },
  { slug: 'xicaras-cafe', nome: 'Jogo de Xícaras de Café', preco: 79.9, wiki: 'Coffee cup', termo: 'coffee cups', descricao: 'Conjunto com 6 xícaras e pires de cerâmica esmaltada.' },
  { slug: 'tabua-corte', nome: 'Tábua de Corte', preco: 39.9, wiki: 'Cutting board', termo: 'cutting board', descricao: 'Tábua de madeira maciça com alça, para carnes e vegetais.' },
  { slug: 'jogo-toalhas', nome: 'Jogo de Toalhas', preco: 99.9, wiki: 'Towel', termo: 'bath towels', descricao: 'Kit 4 peças de algodão felpudo, alta absorção.' },
  { slug: 'cortina-blackout', nome: 'Cortina Blackout', preco: 159.9, wiki: 'Curtain', termo: 'curtains', descricao: 'Cortina bloqueadora de luz 200x250 cm com ilhóses.' },
  { slug: 'luminaria-mesa', nome: 'Luminária de Mesa', preco: 129.9, wiki: 'Desk lamp', termo: 'desk lamp', descricao: 'Luminária articulável com luz LED regulável.' },
  { slug: 'balanca-cozinha', nome: 'Balança de Cozinha', preco: 45.9, wiki: 'Kitchen scale', termo: 'kitchen scale', descricao: 'Balança digital até 5 kg com função tara.' },
  // Acessórios
  { slug: 'bolsa-tote', nome: 'Bolsa Tote', preco: 189.9, wiki: 'Tote bag', termo: 'tote bag', descricao: 'Bolsa ampla de couro sintético com alças reforçadas.' },
  { slug: 'carteira-couro', nome: 'Carteira de Couro', preco: 89.9, wiki: 'Wallet', termo: 'wallet leather', descricao: 'Carteira compacta com porta-cartões e compartimento para cédulas.' },
  { slug: 'brinco-perola', nome: 'Brinco de Pérola', preco: 39.9, wiki: 'Earring', termo: 'pearl earrings', descricao: 'Brincos delicados banhados a ouro com pérola natural.' },
  { slug: 'colar-dourado', nome: 'Colar Dourado', preco: 59.9, wiki: 'Necklace', termo: 'gold necklace jewelry', descricao: 'Colar banhado a ouro 18k com pingente em formato de coração.' },
  { slug: 'pulseira-elos', nome: 'Pulseira de Elos', preco: 45.9, wiki: 'Bracelet', termo: 'bracelet jewelry', descricao: 'Pulseira ajustável com elos trançados.' },
  { slug: 'anel-solitario', nome: 'Anel Solitário', preco: 69.9, wiki: 'Ring (jewellery)', termo: 'engagement ring', descricao: 'Anel com zircônia central e aro em prata 925.' },
  { slug: 'scrunchie-cetim', nome: 'Scrunchie de Cetim', preco: 19.9, wiki: 'Scrunchie', termo: 'scrunchie', descricao: 'Presilha de cabelo em cetim, super macia e sem marcar.' },
  { slug: 'presilha-jacare', nome: 'Presilha Jacaré', preco: 24.9, wiki: 'Hair clip', termo: 'hair clip', descricao: 'Presilha jacaré de resina acetinada, tamanho médio.' },
  { slug: 'oculos-sol', nome: 'Óculos de Sol', preco: 119.9, wiki: 'Sunglasses', termo: 'sunglasses', descricao: 'Óculos com proteção UV400 e armação leve.' },
  { slug: 'relogio-analogico', nome: 'Relógio Analógico', preco: 199.9, wiki: 'Watch', termo: 'wristwatch', descricao: 'Relógio com pulseira de aço e movimento quartz.' },
  { slug: 'escova-cabelo', nome: 'Escova de Cabelo', preco: 34.9, wiki: 'Hairbrush', termo: 'hair brush', descricao: 'Escova com cerdas macias e cabo ergonômico antiaderente.' },
];

const mimesAceitos = new Set(['image/jpeg', 'image/png', 'image/webp']);

async function buscarWikipedia(titulo, lang = 'en') {
  const url = new URL(`https://${lang}.wikipedia.org/w/api.php`);
  url.search = new URLSearchParams({
    action: 'query',
    titles: titulo,
    prop: 'pageimages',
    pithumbsize: '800',
    redirects: '1',
    format: 'json',
  }).toString();

  const resposta = await fetch(url, { headers: { 'User-Agent': UA } });
  if (!resposta.ok) return null;
  const dados = await resposta.json();
  const pagina = Object.values(dados?.query?.pages ?? {})[0];
  const src = pagina?.thumbnail?.source;
  return src ? { url: src, titulo: `${titulo} (Wikipédia)` } : null;
}

async function buscarCommons(termo) {
  const url = new URL('https://commons.wikimedia.org/w/api.php');
  url.search = new URLSearchParams({
    action: 'query',
    generator: 'search',
    gsrsearch: `${termo} filetype:bitmap`,
    gsrnamespace: '6',
    gsrlimit: '8',
    prop: 'imageinfo',
    iiprop: 'url|mime',
    iiurlwidth: '800',
    format: 'json',
  }).toString();

  const resposta = await fetch(url, { headers: { 'User-Agent': UA } });
  if (!resposta.ok) return null;
  const dados = await resposta.json();
  for (const pagina of Object.values(dados?.query?.pages ?? {})) {
    const info = pagina.imageinfo?.[0];
    if (!info || !mimesAceitos.has(info.mime)) continue;
    if (/logo|icon|diagram|map|symbol/i.test(pagina.title)) continue;
    return { url: info.thumburl ?? info.url, titulo: pagina.title };
  }
  return null;
}

const gravar = process.argv.includes('--gravar');
const app = initializeApp({
  credential: cert({
    projectId: process.env.FIREBASE_PROJECT_ID,
    clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
    privateKey: process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, '\n'),
  }),
});
const db = getFirestore(app);

let semImagem = 0;
for (const p of PRODUTOS) {
  const imagem = (p.wiki ? await buscarWikipedia(p.wiki, p.wikiLang ?? 'en') : null) ?? (await buscarCommons(p.termo));
  if (!imagem) {
    semImagem++;
    console.log(`SEM IMAGEM  ${p.nome}`);
    continue;
  }
  console.log(`${p.nome.padEnd(32)} -> ${imagem.titulo}`);
  if (gravar) {
    await db.collection('produtos').doc(p.slug).set({
      nome: p.nome,
      preco: p.preco,
      descricao: p.descricao,
      imagemUrl: imagem.url,
      ativo: true,
      criadoEm: new Date().toISOString(),
    });
  }
}
console.log(`\n${PRODUTOS.length - semImagem}/${PRODUTOS.length} com imagem${gravar ? ' e gravados no Firestore' : ' (nada gravado; use --gravar)'}`);
