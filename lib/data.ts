export type TabelaRow = { nome: string; time: string; pts: number; saldo: string };
export type Participante = { nome: string; time: string };
export type Dupla = { badge: string; jogadores: string };
export type LiveActionTime = { nome: string; tecnico: string; jogadores: string[] };

export type Edicao = {
  num: number;
  nome: string;
  data: string;
  jogo: string;
  local: string;
  ingresso: string;
  formato: string;
  campeao: string;
  flyer: string;
  artilheiro: string;
  obs: string;
  resultado?: string;
} & (
  | { tipo: 'pontos'; tabela: TabelaRow[] }
  | { tipo: 'lista'; participantes: Participante[] }
  | { tipo: 'duplas'; duplas: Dupla[] }
  | { tipo: 'liveaction'; timeA: LiveActionTime; timeB: LiveActionTime }
);

export type HallEntry = { nome: string; titulos: number; eds: string; badge: 'MVP' | 'BICAMPEÃO' | 'CAMPEÃO' };
export type Partic = { nome: string; n: number };
export type Curio = { titulo: string; texto: string };

export const EDICOES: Edicao[] = [
  {num:1,nome:"Ednaldo Pereira",data:"16/06/2022",jogo:"PES 2013",local:"Casa de Drew",ingresso:"R$ 5",formato:"Pontos Corridos",campeao:"Jotta",flyer:"f1",artilheiro:"David Villa (Espanha - Jotta)",obs:"A primeira edição de todas, realizada na Casa de Drew. Cada jogador representou uma seleção nacional do PES 2013. Jotta dominou do início ao fim com a Espanha.",tipo:"pontos",tabela:[{nome:"Jotta",time:"Espanha",pts:15,saldo:"+10"},{nome:"Drew",time:"França",pts:8,saldo:"-1"},{nome:"Greykin",time:"Argentina",pts:6,saldo:"-3"},{nome:"Lucas Branco",time:"Itália",pts:5,saldo:"0"},{nome:"Marte",time:"Brasil",pts:4,saldo:"-2"},{nome:"Paulo",time:"Inglaterra",pts:4,saldo:"-4"}]},
  {num:2,nome:"Galo Sistemático",data:"07/09/2022",jogo:"FIFA 21",local:"Casa do Titio",ingresso:"R$ 5",formato:"Pontos Corridos",campeao:"Titio",flyer:"f2",artilheiro:"Harry Kane (Inglaterra - Titio)",obs:"A maior edição em número de jogadores: 11 participantes em pontos corridos. Titio venceu jogando com a Inglaterra em sua própria casa, com Kane como artilheiro.",tipo:"lista",participantes:[{nome:"Wender (Titio)",time:"Inglaterra"},{nome:"Marte",time:"Noruega"},{nome:"Jotta",time:"Dinamarca"},{nome:"Paulo",time:"Espanha"},{nome:"Luizão",time:"Bélgica"},{nome:"Greykin",time:"França"},{nome:"Danilo",time:"Holanda"},{nome:"Lucas Branco",time:"Itália"},{nome:"Drew",time:"Alemanha"},{nome:"Talisson",time:"Argentina"},{nome:"Chris",time:"Polônia"}]},
  {num:3,nome:"Analversário",data:"21/01/2023",jogo:"FIFA 21",local:"Casa do Titio",ingresso:"R$ 30",formato:"Mata-Mata",campeao:"Drew",flyer:"f3",artilheiro:"",resultado:"Final: Drew 4x3 Luiz Água | 3x3 no tempo normal, decidido no gol de ouro",obs:"A final mais dramática da história da CUBV. Formato ida e volta: 4 min cada tempo, 5 min na final, campo neutro jogo único. Drew se consagrou no gol de ouro.",tipo:"lista",participantes:[{nome:"Luiz Água",time:"Tottenham"},{nome:"Wender (Titio)",time:"Real Sociedad"},{nome:"Lucas Branco",time:"Sevilla"},{nome:"Chris",time:"Borussia Dortmund"},{nome:"Paulo Xereca",time:"Leicester"},{nome:"Gelado",time:"Arsenal"},{nome:"Brunin (Marte)",time:"Villarreal"},{nome:"Drew",time:"RB Leipzig"}]},
  {num:4,nome:"Festa Jupinga",data:"08/07/2023",jogo:"FIFA 21",local:"Casa do Titio",ingresso:"R$ 30",formato:"Mata-Mata + Draft",campeao:"Titio",flyer:"f5",artilheiro:"",resultado:"Semis: Titio 3x2 Paulo Xereca | Greykin vence Danilo | Final: Titio x Greykin — Titio campeão",obs:"Primeira edição com sistema de drafts por packs (defesa, meio-campo e ataque). Trocas permitidas até a quarta-feira antes do evento. Titio conquista seu segundo título.",tipo:"lista",participantes:[{nome:"Danilo",time:"Orlando Pirates"},{nome:"Lucas Branco",time:"Napoli"},{nome:"Drew",time:"Forest Green"},{nome:"Paulo Xereca",time:"Milan"},{nome:"Greykin",time:"Fiorentina"},{nome:"Brunin (Marte)",time:"Montpellier"},{nome:"Wender (Titio)",time:"SC Braga"},{nome:"Jotta",time:"QPR"}]},
  {num:5,nome:"Tropipal",data:"20/01/2024",jogo:"FIFA 23",local:"Casa Sol e Luiz",ingresso:"R$ 35",formato:"Duplas - Double Elimination",campeao:"Greykin & Lucas Branco",flyer:"f4",artilheiro:"",obs:"Draft por potes: PICA ou CARTEIRO? Única edição realizada na Casa Sol e Luiz. O formato em duplas trouxe uma nova dinâmica à competição.",tipo:"duplas",duplas:[{badge:"Campeão",jogadores:"Greykin & Lucas Branco"},{badge:"Vice",jogadores:"Jotta & Luizão"},{badge:"3º/4º",jogadores:"Drew & Will"},{badge:"3º/4º",jogadores:"Uncle (Titio) & Guigas"}]},
  {num:6,nome:"Final Fantasy",data:"08/09/2024",jogo:"FIFA 23",local:"Casa do Titio",ingresso:"R$ 34,99",formato:"Duplas - Double Elimination",campeao:"Uncle & Luizin",flyer:"f6",artilheiro:"",obs:"Única edição com concurso de fantasia: a melhor fantasia ganhava prêmio. Titio conquista seu 4º título total, desta vez em dupla com Luizin.",tipo:"duplas",duplas:[{badge:"Campeão",jogadores:"Uncle (Titio) & Luizin"},{badge:"Vice",jogadores:"Drew & Chris"},{badge:"3º/4º",jogadores:"Danilo & Guigas"},{badge:"3º/4º",jogadores:"Kenzo & Greykin"}]},
  {num:7,nome:"Live Action",data:"23/02/2025",jogo:"Futebol Real",local:"Santa Tereza",ingresso:"R$ 29,99",formato:"Jogo Único - Futebol Real",campeao:"Time Barcelombra",flyer:"f7",artilheiro:"Greykin (2 gols - Barcelombra)",resultado:"Barcelombra 5x4 Real Betis | Gols Barcelombra: Marte, Luizão, Greykin, Talisson, Greykin | Gols Real Betis: Meercen, Paulo Xereca, Kaio, Danilo",obs:"Única edição de futebol real, com técnicos escalados, convocações e placar oficial. 9 gols numa única partida eletrizante.",tipo:"liveaction",timeA:{nome:"Real Betis",tecnico:"Luiz Água",jogadores:["Dudu","Kenzo","Meercen","Kaio","Luvs","Danilo","Gui Santiago","Drew","Paulo Xereca"]},timeB:{nome:"Barcelombra",tecnico:"Lucas Branco",jogadores:["Talisson","Guilherme Nut","Yuri","Luizin","Uncle Wender","Luizão","Jotta","Marte","Chris","Greykin"]}},
  {num:8,nome:"Agostinho Charrado",data:"09/08/2025",jogo:"PES 2013",local:"Casa do Titio",ingresso:"R$ 34,99",formato:"Double Elimination - Draft NBA",campeao:"Danilo",flyer:"f8",artilheiro:"",resultado:"Final: Danilo (Fluminense) x Luizão (Palmeiras) — Danilo campeão!",obs:"Retorno ao PES 2013, o jogo da primeira edição. Draft estilo NBA com sorteio de picks e trocas entre clubes permitidas. Danilo conquista seu primeiro título.",tipo:"lista",participantes:[{nome:"Jotta",time:"Flamengo (Pick 1)"},{nome:"Uncle (Titio)",time:"Botafogo (Pick 2)"},{nome:"Paulo",time:"Atlético Mineiro (Pick 3)"},{nome:"Drew",time:"São Paulo (Pick 4)"},{nome:"Luizão",time:"Palmeiras (Pick 5)"},{nome:"Greykin",time:"Cruzeiro (Pick 6)"},{nome:"Danilo",time:"Fluminense (Pick 7)"},{nome:"Gui Santiago",time:"Santos (Pick 8)"}]},
];

export const HALL: HallEntry[] = [
  {nome:"Titio",titulos:4,eds:"Galo Sistemático, Festa Jupinga, Final Fantasy, Live Action",badge:"MVP"},
  {nome:"Greykin",titulos:2,eds:"Tropipal, Live Action",badge:"BICAMPEÃO"},
  {nome:"Jotta",titulos:2,eds:"Ednaldo Pereira, Live Action",badge:"BICAMPEÃO"},
  {nome:"Luizin",titulos:2,eds:"Final Fantasy, Live Action",badge:"BICAMPEÃO"},
  {nome:"Lucas Branco",titulos:2,eds:"Tropipal, Live Action",badge:"BICAMPEÃO"},
  {nome:"Drew",titulos:1,eds:"Analversário",badge:"CAMPEÃO"},
  {nome:"Danilo",titulos:1,eds:"Agostinho Charrado",badge:"CAMPEÃO"},
  {nome:"Marte",titulos:1,eds:"Live Action",badge:"CAMPEÃO"},
  {nome:"Chris",titulos:1,eds:"Live Action",badge:"CAMPEÃO"},
  {nome:"Talisson",titulos:1,eds:"Live Action",badge:"CAMPEÃO"},
  {nome:"Yuri",titulos:1,eds:"Live Action",badge:"CAMPEÃO"},
  {nome:"Guilherme Nut",titulos:1,eds:"Live Action",badge:"CAMPEÃO"},
  {nome:"Luizão",titulos:1,eds:"Live Action",badge:"CAMPEÃO"},
];

export const PARTICS: Partic[] = [
  {nome:"Drew",n:7},{nome:"Greykin",n:7},{nome:"Jotta",n:6},
  {nome:"Wender (Titio)",n:5},{nome:"Lucas Branco",n:5},{nome:"Paulo Xereca",n:5},
  {nome:"Marte",n:5},{nome:"Danilo",n:5},{nome:"Luizão",n:4},
  {nome:"Chris",n:4},{nome:"Gelado",n:3},{nome:"Guigas",n:2},
];

export const CURIOS: Curio[] = [
  {titulo:"O Rei da CUBV",texto:"Titio é o maior campeão da história: 4 títulos em 8 edições. Ganhou individualmente (Ed. 2 e 4), em dupla com Luizin (Ed. 6) e no futebol real com o Barcelombra (Ed. 7)."},
  {titulo:"O QG Oficial",texto:"A Casa do Titio é o QG oficial da CUBV: 5 das 8 edições foram lá. É praticamente impossível imaginar a CUBV sem o Titio como anfitrião."},
  {titulo:"Volta às Origens",texto:"O PES 2013 abriu e fechou um ciclo: foi o jogo da 1ª edição em 2022 e voltou na 8ª em 2025, mais de 10 anos após o lançamento. A nostalgia falou mais alto."},
  {titulo:"Ingresso que Encareceu",texto:"O ingresso valorizou 600%: saiu de R$ 5 nas duas primeiras edições para R$ 35 na Ed. 5. A CUBV cresceu e o preço cresceu junto."},
  {titulo:"Final Inesquecível",texto:"A final mais dramática da história: Ed. 3, Drew e Luiz Água empataram em 3x3 e Drew se sagrou campeão no gol de ouro. Consagrou-se entre os grandes."},
  {titulo:"Futebol de Verdade",texto:"A Ed. 7 foi a única com futebol real: técnicos escalados, convocações e placar oficial. Barcelombra 5x4 Real Betis num clássico de 9 gols."},
  {titulo:"A Maior Edição",texto:"A maior edição em número de jogadores foi o Galo Sistemático: 11 participantes em pontos corridos. Nunca mais a CUBV chegou perto desse número."},
  {titulo:"A Tradição do Draft",texto:"O sistema de drafts virou tradição: surgiu na Ed. 4 com packs por posição, evoluiu para potes na Ed. 5 (PICA ou CARTEIRO?) e chegou ao estilo NBA na Ed. 8."},
  {titulo:"Seleções vs Clubes",texto:"Nas primeiras edições os jogadores representavam seleções nacionais. A partir da Ed. 4 os clubes viraram padrão, com times cada vez mais inóditos como Forest Green e Orlando Pirates."},
  {titulo:"O Narrador Oficial",texto:"Marte foi o narrador oficial da CUBV: cobriu ao vivo pelo Twitter as Eds. 3 e 4, documentando cada gol e eliminação. Sem ele, boa parte da história estaria perdida."},
  {titulo:"Mês da CUBV",texto:"Janeiro é o mês mais CUBV: as Eds. 3 e 5 aconteceram em janeiro, com exatamente um ano de diferença (21/01/2023 e 20/01/2024)."},
  {titulo:"Concurso de Fantasia",texto:"A Ed. 6 foi a única com concurso de fantasia: os participantes vieram fantasiados e o melhor look ganhava prêmio. Nível de criatividade elevado."},
  {titulo:"Os Veteranos",texto:"Drew e Greykin são os veteranos da CUBV: ambos com 7 participações, os únicos com esse número. Presença quase ininterrupta desde a Ed. 1."},
  {titulo:"Artilheiro do Campo",texto:"Greykin foi o artilheiro do Live Action: marcou 2 dos 5 gols do Barcelombra na final, incluindo o gol que selou o título com os próprios pés."},
  {titulo:"Dupla Histórica",texto:"Greykin e Lucas Branco são uma dupla histórica: campeões juntos no Tropipal, e Lucas ainda foi técnico do Barcelombra campeão no Live Action."},
  {titulo:"Arte do Flyer",texto:"O flyer do Galo Sistemático tem uma galinha com fio pendurado, não um galo majestoso. Arte pura e inesperada da CUBV."},
  {titulo:"Vantagem do Lar",texto:"Titio venceu as duas edições que sediou individualmente: Galo Sistemático e Festa Jupinga. Vantagem do lar ou simplesmente o melhor? Provavelmente os dois."},
  {titulo:"Identidade do Coletivo",texto:"O Coletivo Bueiro assinou as últimas 3 edições: Final Fantasy, Live Action e Agostinho Charrado. O coletivo se tornou a marca oficial da fase atual da CUBV."},
  {titulo:"Arte e Futebol",texto:"O Ignoto patrocinou a Ed. 5 — Tropipal: o flyer trazia o logo do grupo. Arte, música e futebol virtual no mesmo evento."},
  {titulo:"Kane pelo Titio",texto:"Harry Kane foi artilheiro do Galo Sistemático pela Inglaterra de Titio no FIFA 21. Entregou o título pro Titio e ainda foi o maior goleador da edição."},
  {titulo:"Villa pela Espanha",texto:"David Villa foi artilheiro da 1ª edição pela Espanha de Jotta no PES 2013, com elencos de 2013. Uma seleção no auge, com Villa dominando."},
  {titulo:"Força da Parceria",texto:"As Eds. 5 e 6 foram as únicas em duplas no videogame. O formato inédito mudou tudo: a parceria virou fator tão importante quanto a habilidade individual."},
  {titulo:"Paciência Recompensada",texto:"Danilo demorou mas chegou: participou de 5 edições antes de conquistar seu primeiro título na Ed. 8. A paciência e a persistência compensaram."},
  {titulo:"O Eterno Azarão",texto:"Paulo Xereca é o maior participante sem título da CUBV: 5 participações, sempre presente, nunca levou o troféu. O eterno azarão da competição."},
  {titulo:"Evolução Constante",texto:"A CUBV já passou por PES 2013, FIFA 21, FIFA 23 e até futebol de verdade. Uma história de evolução constante que retornou às origens na Ed. 8."},
];
