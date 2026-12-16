const countries = [
  {id:'de',name:'Alemanha',flag:'🇩🇪',url:'https://home-affairs.ec.europa.eu/policies/migration-and-asylum/eu-immigration-portal/employed-worker-germany_en'},
  {id:'pt',name:'Portugal',flag:'🇵🇹',url:'https://home-affairs.ec.europa.eu/policies/migration-and-asylum/eu-immigration-portal/employed-worker-portugal_en'},
  {id:'es',name:'Espanha',flag:'🇪🇸',url:'https://home-affairs.ec.europa.eu/policies/migration-and-asylum/eu-immigration-portal/employed-worker-spain_en'},
  {id:'fr',name:'França',flag:'🇫🇷',url:'https://home-affairs.ec.europa.eu/policies/migration-and-asylum/eu-immigration-portal/student-france_en'},
  {id:'it',name:'Itália',flag:'🇮🇹',url:'https://home-affairs.ec.europa.eu/policies/migration-and-asylum/eu-immigration-portal/family-member-italy_en'},
  {id:'ie',name:'Irlanda',flag:'🇮🇪',url:'https://home-affairs.ec.europa.eu/policies/migration-and-asylum/eu-immigration-portal/employed-worker-ireland_en'},
  {id:'nl',name:'Países Baixos',flag:'🇳🇱',url:'https://home-affairs.ec.europa.eu/policies/migration-and-asylum/eu-immigration-portal/student-netherlands_en'},
  {id:'se',name:'Suécia',flag:'🇸🇪',url:'https://home-affairs.ec.europa.eu/policies/migration-and-asylum/eu-immigration-portal/employed-worker-sweden_en'},
  {id:'at',name:'Áustria',flag:'🇦🇹',url:'https://www.migration.gv.at/en/'},
  {id:'be',name:'Bélgica',flag:'🇧🇪',url:'https://dofi.ibz.be/en'},
  {id:'dk',name:'Dinamarca',flag:'🇩🇰',url:'https://www.nyidanmark.dk/en-GB'},
  {id:'fi',name:'Finlândia',flag:'🇫🇮',url:'https://migri.fi/en/home'},
  {id:'gr',name:'Grécia',flag:'🇬🇷',url:'https://migration.gov.gr/en/'},
  {id:'lu',name:'Luxemburgo',flag:'🇱🇺',url:'https://guichet.public.lu/en/citoyens/immigration.html'},
  {id:'mt',name:'Malta',flag:'🇲🇹',url:'https://identita.gov.mt/expatriates-unit/'},
  {id:'pl',name:'Polônia',flag:'🇵🇱',url:'https://www.gov.pl/web/udsc-en'},
  {id:'cz',name:'Chéquia',flag:'🇨🇿',url:'https://ipc.gov.cz/en/'},
  {id:'ee',name:'Estônia',flag:'🇪🇪',url:'https://www.politsei.ee/en'},
  {id:'lv',name:'Letônia',flag:'🇱🇻',url:'https://www.pmlp.gov.lv/en'},
  {id:'lt',name:'Lituânia',flag:'🇱🇹',url:'https://www.migracija.lt/'},
  {id:'sk',name:'Eslováquia',flag:'🇸🇰',url:'https://www.minv.sk/?residence-of-foreigners'},
  {id:'si',name:'Eslovênia',flag:'🇸🇮',url:'https://infotujci.si/en/'},
  {id:'hr',name:'Croácia',flag:'🇭🇷',url:'https://mup.gov.hr/aliens-281621/stay-and-work/281622'},
  {id:'hu',name:'Hungria',flag:'🇭🇺',url:'https://oif.gov.hu/factsheets'},
  {id:'ro',name:'Romênia',flag:'🇷🇴',url:'https://igi.mai.gov.ro/en/'},
  {id:'bg',name:'Bulgária',flag:'🇧🇬',url:'https://www.mfa.bg/en/services-travel/consular-services/travel-bulgaria/visa-bulgaria'},
  {id:'cy',name:'Chipre',flag:'🇨🇾',url:'https://www.mip.gov.cy/dmmip/md.nsf/home/home?openform'}
];

const pathways = [
  {id:'eu-work',country:'eu',goal:'trabalho',title:'Trabalho qualificado',label:'Trabalho',summary:'Explore autorizações para viver e trabalhar com uma oferta ou qualificação profissional.',detail:'Vários países europeus oferecem caminhos para profissionais qualificados. As condições, reconhecimento de qualificações e exigência de oferta de trabalho variam por país.',steps:['Identifique sua ocupação e confira se a qualificação precisa ser reconhecida.','Verifique se é necessário ter uma oferta de trabalho antes de solicitar.','Consulte a autoridade migratória do país escolhido para documentos e procedimento.'],url:'https://home-affairs.ec.europa.eu/policies/migration-and-asylum/eu-immigration-portal/employed-worker_en'},
  {id:'eu-study',country:'eu',goal:'estudo',title:'Estudar na Europa',label:'Estudos',summary:'Veja os caminhos para cursos, universidades e programas de formação.',detail:'Estudantes de fora da UE podem precisar de visto ou autorização de residência para estudos longos. Admissão, recursos financeiros, seguro e prazos dependem do país e do curso.',steps:['Escolha um curso e confirme a admissão numa instituição reconhecida.','Confira as regras de visto de estudante e os comprovantes exigidos.','Veja se e como a autorização permite trabalho durante os estudos.'],url:'https://home-affairs.ec.europa.eu/policies/migration-and-asylum/eu-immigration-portal/student_en'},
  {id:'eu-family',country:'eu',goal:'familia',title:'Reunificação familiar',label:'Família',summary:'Entenda as possibilidades para viver perto de familiares que já residem na Europa.',detail:'As regras europeias e nacionais variam conforme o vínculo familiar e a situação da pessoa que já reside no país. O portal europeu explica princípios comuns e direciona às regras nacionais.',steps:['Confira qual vínculo familiar está coberto pelas regras do país.','Verifique os requisitos aplicáveis à pessoa que já mora no destino.','Confirme documentos, traduções e procedimento com a autoridade oficial.'],url:'https://home-affairs.ec.europa.eu/policies/migration-and-asylum/legal-migration-and-resettlement/family-reunification-non-eu-nationals_en'},
  {id:'eu-research',country:'eu',goal:'trabalho',title:'Pesquisa e alta qualificação',label:'Carreira',summary:'Conheça opções europeias para pesquisadores e profissionais altamente qualificados.',detail:'A União Europeia possui regras comuns para algumas categorias, como o Cartão Azul UE, implementadas por cada país. Elegibilidade, salário mínimo e procedimentos precisam ser confirmados no destino.',steps:['Confira se sua profissão e qualificação se encaixam na categoria.','Compare critérios nacionais, incluindo contrato e remuneração.','Use o portal oficial do país para verificar a aplicação local.'],url:'https://home-affairs.ec.europa.eu/policies/migration-and-asylum/eu-immigration-portal/highly-qualified-worker_en'},
  {id:'eu-business',country:'eu',goal:'empreender',title:'Empreender ou trabalhar por conta própria',label:'Negócios',summary:'Explore caminhos nacionais para iniciar um negócio ou atuar como autônomo.',detail:'Não há uma autorização única para empreender em toda a Europa. Cada país define suas categorias, critérios de viabilidade, recursos e licenças.',steps:['Pesquise se o país oferece uma categoria para sua atividade.','Confira requisitos de plano de negócios, recursos e registros.','Consulte também regras fiscais e profissionais no destino.'],url:'https://home-affairs.ec.europa.eu/policies/migration-and-asylum/eu-immigration-portal/self-employed-worker_en'},
  {id:'de-card',country:'de',goal:'trabalho',title:'Cartão de Oportunidades',label:'Trabalho',summary:'Uma opção alemã para buscar emprego no país, sujeita a critérios próprios.',detail:'A Alemanha oferece a Chancenkarte (Cartão de Oportunidades) para determinadas pessoas qualificadas que desejam procurar trabalho no país. Os critérios dependem da rota de elegibilidade e podem mudar.',steps:['Confira as duas rotas de elegibilidade e os critérios oficiais.','Verifique comprovação financeira, qualificação e documentos.','Use o navegador de vistos alemão para identificar o procedimento aplicável.'],url:'https://home-affairs.ec.europa.eu/policies/migration-and-asylum/eu-immigration-portal/highly-qualified-worker-germany_en'},
  {id:'de-skilled',country:'de',goal:'trabalho',title:'Profissional qualificado',label:'Carreira',summary:'Informações alemãs sobre vistos de trabalho para profissionais qualificados.',detail:'A Alemanha tem diferentes autorizações relacionadas a emprego e qualificação. A ocupação, a formação reconhecida e uma oferta de trabalho podem ser relevantes.',steps:['Confira como avaliar ou reconhecer sua qualificação.','Veja qual autorização corresponde à sua oferta e profissão.','Consulte as etapas oficiais antes de enviar a solicitação.'],url:'https://home-affairs.ec.europa.eu/policies/migration-and-asylum/eu-immigration-portal/employed-worker-germany_en'},
  {id:'de-study',country:'de',goal:'estudo',title:'Visto para estudar',label:'Estudos',summary:'Comece pelo portal oficial alemão de vistos e escolha o objetivo de estudos.',detail:'Para estudar na Alemanha por período longo, é importante verificar admissão, financiamento, seguro e tipo de autorização junto às fontes oficiais.',steps:['Confirme a admissão ou a etapa preparatória exigida.','Confira os meios financeiros e documentos atuais.','Use o Visa Navigator para confirmar o tipo de visto.'],url:'https://home-affairs.ec.europa.eu/policies/migration-and-asylum/eu-immigration-portal/highly-qualified-worker-germany_en'},
  {id:'pt-work',country:'pt',goal:'trabalho',title:'Residência para trabalho',label:'Trabalho',summary:'Consulte as categorias de residência e os canais oficiais portugueses.',detail:'Portugal possui autorizações de residência com diferentes fundamentos. A disponibilidade e os requisitos devem ser confirmados nos portais oficiais portugueses.',steps:['Identifique a categoria que corresponde ao seu plano de trabalho.','Confira a lista atual de documentos e onde solicitar.','Confirme as informações junto à AIMA e ao portal consular.'],url:'https://home-affairs.ec.europa.eu/policies/migration-and-asylum/eu-immigration-portal/employed-worker-portugal_en'},
  {id:'pt-study',country:'pt',goal:'estudo',title:'Residência para estudo',label:'Estudos',summary:'Veja informações de residência e os canais oficiais para estudantes.',detail:'A residência por estudo em Portugal depende do curso e da documentação aplicável. Confirme sempre o processo atualizado com as autoridades portuguesas.',steps:['Confirme matrícula e condições da instituição.','Consulte o visto adequado no portal consular.','Verifique junto à AIMA os passos após a chegada.'],url:'https://home-affairs.ec.europa.eu/policies/migration-and-asylum/eu-immigration-portal/employed-worker-portugal_en'},
  {id:'es-work',country:'es',goal:'trabalho',title:'Residência e trabalho',label:'Trabalho',summary:'Encontre os canais espanhóis para autorizações de residência e trabalho.',detail:'A Espanha tem diferentes autorizações em função do tipo de atividade e perfil. Consulte o Ministério de Inclusão, Segurança Social e Migrações para os requisitos vigentes.',steps:['Escolha a modalidade de trabalho relevante.','Confira se a solicitação começa pelo empregador ou pelo consulado.','Verifique formulário, documentos e prazos no portal oficial.'],url:'https://home-affairs.ec.europa.eu/policies/migration-and-asylum/eu-immigration-portal/employed-worker-spain_en'},
  {id:'fr-study',country:'fr',goal:'estudo',title:'Estudar na França',label:'Estudos',summary:'Comece pelo France-Visas para identificar o processo de estudante.',detail:'A França oferece procedimentos próprios para estudos de longa duração, com etapas que podem depender da nacionalidade, curso e local de solicitação.',steps:['Confira o processo de candidatura e as etapas Campus France, quando aplicáveis.','Use o assistente oficial France-Visas.','Confirme documentos no consulado competente.'],url:'https://home-affairs.ec.europa.eu/policies/migration-and-asylum/eu-immigration-portal/student-france_en'},
  {id:'it-family',country:'it',goal:'familia',title:'Motivos familiares',label:'Família',summary:'Consulte as informações oficiais italianas sobre entrada por motivos familiares.',detail:'A Itália prevê procedimentos familiares sujeitos ao vínculo, à situação do familiar residente e aos requisitos vigentes. O portal oficial de vistos permite identificar as regras aplicáveis.',steps:['Identifique o vínculo e a situação de residência do familiar.','Consulte o portal oficial de vistos para o seu caso.','Confirme documentos e agendamento no consulado competente.'],url:'https://home-affairs.ec.europa.eu/policies/migration-and-asylum/eu-immigration-portal/family-member-italy_en'},
  {id:'ie-work',country:'ie',goal:'trabalho',title:'Permissão de trabalho',label:'Trabalho',summary:'Explore as permissões irlandesas e as profissões elegíveis.',detail:'A Irlanda possui permissões de trabalho com regras próprias, incluindo listas de ocupações e exigências do empregador. Use os portais oficiais irlandeses para confirmar elegibilidade.',steps:['Confira as categorias de emprego e listas de ocupações.','Verifique quem deve solicitar e quais documentos são exigidos.','Confirme as regras com a imigração irlandesa antes de avançar.'],url:'https://home-affairs.ec.europa.eu/policies/migration-and-asylum/eu-immigration-portal/employed-worker-ireland_en'},
  {id:'nl-study',country:'nl',goal:'estudo',title:'Autorização para estudar',label:'Estudos',summary:'Consulte o IND sobre estudo e residência nos Países Baixos.',detail:'Nos Países Baixos, a instituição de ensino pode ter papel no processo. Os requisitos variam por curso e situação; confirme o fluxo no IND.',steps:['Verifique se a instituição é reconhecida como patrocinadora.','Confirme requisitos de admissão e recursos financeiros.','Consulte o IND para o procedimento e documentos atuais.'],url:'https://home-affairs.ec.europa.eu/policies/migration-and-asylum/eu-immigration-portal/student-netherlands_en'},
  {id:'se-work',country:'se',goal:'trabalho',title:'Permissão de trabalho',label:'Trabalho',summary:'Consulte a Agência Sueca de Migração para emprego e residência.',detail:'A Suécia tem permissões de trabalho com requisitos definidos para emprego, salário e condições. Os critérios devem ser verificados na fonte oficial.',steps:['Confira oferta, condições de emprego e requisitos salariais.','Veja quem inicia o pedido e quais anexos são necessários.','Use as instruções da Agência Sueca de Migração.'],url:'https://home-affairs.ec.europa.eu/policies/migration-and-asylum/eu-immigration-portal/employed-worker-sweden_en'}
];

const countryById = Object.fromEntries(countries.map(country => [country.id, country]));

function flagMarkup(id){
 const flags={
 de:'<path fill="#000" d="M0 0h36v8H0z"/><path fill="#d00" d="M0 8h36v8H0z"/><path fill="#ffce00" d="M0 16h36v8H0z"/>',
 pt:'<path fill="#046a38" d="M0 0h14v24H0z"/><path fill="#da291c" d="M14 0h22v24H14z"/><circle cx="14" cy="12" r="3" fill="#ffcd00"/>',
 es:'<path fill="#aa151b" d="M0 0h36v6H0z"/><path fill="#f1bf00" d="M0 6h36v12H0z"/><path fill="#aa151b" d="M0 18h36v6H0z"/>',
 fr:'<path fill="#0055a4" d="M0 0h12v24H0z"/><path fill="#fff" d="M12 0h12v24H12z"/><path fill="#ef4135" d="M24 0h12v24H24z"/>',
 it:'<path fill="#009246" d="M0 0h12v24H0z"/><path fill="#fff" d="M12 0h12v24H12z"/><path fill="#ce2b37" d="M24 0h12v24H24z"/>',
 ie:'<path fill="#169b62" d="M0 0h12v24H0z"/><path fill="#fff" d="M12 0h12v24H12z"/><path fill="#ff883e" d="M24 0h12v24H24z"/>',
 nl:'<path fill="#ae1c28" d="M0 0h36v8H0z"/><path fill="#fff" d="M0 8h36v8H0z"/><path fill="#21468b" d="M0 16h36v8H0z"/>',
 se:'<path fill="#006aa7" d="M0 0h36v24H0z"/><path fill="#fecc00" d="M10 0h4v24h-4zM0 10h36v4H0z"/>',
 at:'<path fill="#ed2939" d="M0 0h36v8H0z"/><path fill="#fff" d="M0 8h36v8H0z"/><path fill="#ed2939" d="M0 16h36v8H0z"/>',
 be:'<path fill="#000" d="M0 0h12v24H0z"/><path fill="#fae042" d="M12 0h12v24H12z"/><path fill="#ed2939" d="M24 0h12v24H24z"/>',
 dk:'<path fill="#c60c30" d="M0 0h36v24H0z"/><path fill="#fff" d="M10 0h4v24h-4zM0 10h36v4H0z"/>',
 fi:'<path fill="#fff" d="M0 0h36v24H0z"/><path fill="#003580" d="M10 0h5v24h-5zM0 10h36v5H0z"/>',
 gr:'<path fill="#0d5eaf" d="M0 0h36v24H0z"/><path stroke="#fff" stroke-width="2" d="M0 4h36M0 8h36M0 12h36M0 16h36M0 20h36"/><path fill="#0d5eaf" d="M0 0h14v14H0z"/><path stroke="#fff" stroke-width="2" d="M6 0v14M0 6h14"/>',
 lu:'<path fill="#ed2939" d="M0 0h36v8H0z"/><path fill="#fff" d="M0 8h36v8H0z"/><path fill="#00a1de" d="M0 16h36v8H0z"/>',
 mt:'<path fill="#fff" d="M0 0h18v24H0z"/><path fill="#cf142b" d="M18 0h18v24H18z"/><path stroke="#aaa" stroke-width="2" d="M5 4v7M2 7.5h7"/>',
 pl:'<path fill="#fff" d="M0 0h36v12H0z"/><path fill="#dc143c" d="M0 12h36v12H0z"/>',
 cz:'<path fill="#fff" d="M0 0h36v12H0z"/><path fill="#d7141a" d="M0 12h36v12H0z"/><path fill="#11457e" d="M0 0 18 12 0 24z"/>',
 ee:'<path fill="#4891d9" d="M0 0h36v8H0z"/><path fill="#000" d="M0 8h36v8H0z"/><path fill="#fff" d="M0 16h36v8H0z"/>',
 lv:'<path fill="#9e3039" d="M0 0h36v9H0z"/><path fill="#fff" d="M0 9h36v6H0z"/><path fill="#9e3039" d="M0 15h36v9H0z"/>',
 lt:'<path fill="#fdb913" d="M0 0h36v8H0z"/><path fill="#006a44" d="M0 8h36v8H0z"/><path fill="#c1272d" d="M0 16h36v8H0z"/>',
 sk:'<path fill="#fff" d="M0 0h36v8H0z"/><path fill="#0b4ea2" d="M0 8h36v8H0z"/><path fill="#ee1c25" d="M0 16h36v8H0z"/>',
 si:'<path fill="#fff" d="M0 0h36v8H0z"/><path fill="#005da4" d="M0 8h36v8H0z"/><path fill="#ed1c24" d="M0 16h36v8H0z"/>',
 hr:'<path fill="#ff0000" d="M0 0h36v8H0z"/><path fill="#fff" d="M0 8h36v8H0z"/><path fill="#171796" d="M0 16h36v8H0z"/>',
 hu:'<path fill="#ce2939" d="M0 0h36v8H0z"/><path fill="#fff" d="M0 8h36v8H0z"/><path fill="#477050" d="M0 16h36v8H0z"/>',
 ro:'<path fill="#002b7f" d="M0 0h12v24H0z"/><path fill="#fcd116" d="M12 0h12v24H12z"/><path fill="#ce1126" d="M24 0h12v24H24z"/>',
 bg:'<path fill="#fff" d="M0 0h36v8H0z"/><path fill="#00966e" d="M0 8h36v8H0z"/><path fill="#d62612" d="M0 16h36v8H0z"/>',
 cy:'<path fill="#fff" d="M0 0h36v24H0z"/><path fill="#d57800" d="M14 8c2-3 5-2 7-1-2 3-4 5-7 6-2 1-3 0-2-2z"/>'
 };
 const star='M0-1.6L.45-.5L1.6-.5L.7.2L1 1.4L0 .7L-1 1.4L-.7.2L-1.6-.5L-.45-.5Z'; const stars=Array.from({length:12},(_,i)=>{const a=(i*30-90)*Math.PI/180;return '<path d="'+star+'" transform="translate('+ (18+7.5*Math.cos(a)).toFixed(2)+' '+(12+7.5*Math.sin(a)).toFixed(2)+')" fill="#ffcc00"/>';}).join(''); const body=id==='eu'?'<circle cx="18" cy="12" r="12" fill="#164194"/><g>'+stars+'</g>':flags[id]||'<rect width="36" height="24" fill="#ddd"/>';
 return '<svg class="flag-art" viewBox="0 0 36 24" aria-hidden="true" focusable="false">'+body+'<rect x=".5" y=".5" width="35" height="23" rx="2" fill="none" stroke="#1b2e2a" stroke-opacity=".12"/></svg>';
}
const countrySelect = document.querySelector('#country-select');
const countrySearch=document.querySelector('#country-search');
const countrySuggestions=document.querySelector('#country-suggestions');
const grid = document.querySelector('#pathway-grid');
const resultCount = document.querySelector('#results-count');
const dialog = document.querySelector('#pathway-dialog');
let activeGoal = 'todos';
let activeCountry = 'todos';

countries.forEach(country => {
  const option = document.createElement('option'); option.value = country.id; option.textContent = `${country.flag}  ${country.name}`; countrySelect.append(option);
});
function renderSuggestions(query=''){ const q=query.trim().toLocaleLowerCase('pt-BR'); const matches=countries.filter(c=>!q||c.name.toLocaleLowerCase('pt-BR').includes(q)).slice(0,8); countrySuggestions.innerHTML=matches.map(c=>`<button type="button" role="option" data-id="${c.id}">${flagMarkup(c.id)} ${c.name}</button>`).join(''); countrySuggestions.classList.toggle('open',Boolean(q)); countrySuggestions.querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>{activeCountry=b.dataset.id;countrySelect.value=activeCountry;countrySearch.value=countryById[activeCountry].name;countrySuggestions.classList.remove('open');renderPathways();})); }
countrySearch.addEventListener('input',()=>renderSuggestions(countrySearch.value)); document.addEventListener('click',e=>{if(!e.target.closest('.country-search-wrap'))countrySuggestions.classList.remove('open');});

function renderCountries(){
  const strip = document.querySelector('#country-strip');
  countries.forEach(country => {
    const button = document.createElement('button'); button.className = 'country-chip'; button.innerHTML = `${flagMarkup(country.id)}<span class="country-code">${country.id.toUpperCase()}</span><span class="country-name">${country.name}</span>`;
    button.addEventListener('click', () => {activeCountry=country.id;countrySelect.value=country.id;countrySearch.value=country.name;document.querySelector('#explorar').scrollIntoView({behavior:'smooth'});renderPathways();}); strip.append(button);
  });
}

function getVisiblePathways(){
  let list = pathways.filter(item => (activeGoal==='todos'||item.goal===activeGoal) && (activeCountry==='todos'||item.country===activeCountry||item.country==='eu'));
  if(activeGoal==='todos'&&activeCountry==='todos') list=list.slice(0,6);
  return list;
}

function renderPathways(){
  const list=getVisiblePathways(); grid.replaceChildren();
  resultCount.textContent=list.length?`${list.length} ${list.length===1?'caminho para explorar':'caminhos para explorar'}`:'Nenhum caminho nesta combinação';
  if(!list.length){grid.innerHTML='<div class="empty-state">Ainda estamos preparando este caminho. Tente outro objetivo ou consulte o portal oficial da UE.<br><br><a href="https://home-affairs.ec.europa.eu/policies/migration-and-asylum/eu-immigration-portal_en" target="_blank" rel="noreferrer">Abrir portal oficial da UE ↗</a></div>';return;}
  list.forEach(item=>{
    const country=item.country==='eu'&&activeCountry!=='todos'?countryById[activeCountry]:(item.country==='eu'?{name:'União Europeia',flag:'🇪🇺'}:countryById[item.country]);
    const card=document.createElement('article'); card.className='pathway-card'; card.tabIndex=0; card.setAttribute('role','button'); card.setAttribute('aria-label',`${item.title}, ${country.name}`);
    const emoji={trabalho:'💼',estudo:'📚',familia:'💛',empreender:'🚀'}[item.goal]||'🧭'; card.innerHTML=`<div class="card-top">${flagMarkup(country.id||(activeCountry!=='todos'?activeCountry:'eu'))}<span class="card-country">${country.name}</span></div><span class="card-category">${emoji} ${item.label}</span><h4>${item.title}</h4><p>${item.summary}</p><div class="card-bottom"><span>Ver primeiros passos</span><b>↗</b></div>`;
    card.addEventListener('click',()=>openPathway(item));card.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();openPathway(item);}});grid.append(card);
  });
}

function openPathway(item){
  const country=item.country==='eu'&&activeCountry!=='todos'?countryById[activeCountry]:(item.country==='eu'?{name:'União Europeia',flag:'🇪🇺'}:countryById[item.country]);
  const typeSlug={'eu-work':'employed-worker','eu-study':'student','eu-family':'family-member','eu-research':'highly-qualified-worker','eu-business':'self-employed-worker'}[item.id];
  const portalCountry={de:'germany',pt:'portugal',es:'spain',fr:'france',it:'italy',ie:'ireland',nl:'netherlands',se:'sweden',at:'austria',be:'belgium',dk:'denmark',fi:'finland',gr:'greece',lu:'luxembourg',mt:'malta',pl:'poland',cz:'czechia',ee:'estonia',lv:'latvia',lt:'lithuania',sk:'slovakia',si:'slovenia',hr:'croatia',hu:'hungary',ro:'romania',bg:'bulgaria',cy:'cyprus'}[activeCountry];
  const officialUrl=item.country==='eu'&&portalCountry&&typeSlug?'https://home-affairs.ec.europa.eu/policies/migration-and-asylum/eu-immigration-portal/'+typeSlug+'-'+portalCountry+'_en':item.url;
  document.querySelector('#dialog-content').innerHTML=`<div class="dialog-kicker">${flagMarkup(country.id||(activeCountry!=='todos'?activeCountry:'eu'))} &nbsp; ${country.name.toUpperCase()} · ${item.label.toUpperCase()}</div><h2 class="dialog-title">${item.title}</h2><p class="dialog-description">${item.detail}</p><div class="dialog-info"><h4>Por onde começar</h4><ul>${item.steps.map(step=>`<li>${step}</li>`).join('')}</ul></div><a class="official-link" href="${officialUrl}" target="_blank" rel="noreferrer">Consultar fonte oficial ↗</a><p class="dialog-note">Este guia é informativo e não substitui a confirmação dos requisitos com as autoridades competentes. As regras podem mudar; confira a fonte oficial antes de tomar decisões.</p>`;
  dialog.showModal();
}

document.querySelectorAll('.goal-tab').forEach(button=>button.addEventListener('click',()=>{document.querySelector('.goal-tab.active').classList.remove('active');button.classList.add('active');activeGoal=button.dataset.goal;renderPathways();}));
countrySelect.addEventListener('change',()=>{activeCountry=countrySelect.value;countrySearch.value=activeCountry==='todos'?'':countryById[activeCountry].name;renderPathways();});
document.querySelector('#clear-filters').addEventListener('click',()=>{activeGoal='todos';activeCountry='todos';countrySelect.value='todos';countrySearch.value='';document.querySelectorAll('.goal-tab').forEach(b=>b.classList.toggle('active',b.dataset.goal==='todos'));renderPathways();});
document.querySelector('.dialog-close').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',event=>{if(event.target===dialog)dialog.close();});
const menuToggle=document.querySelector('.menu-toggle');menuToggle.addEventListener('click',()=>{const nav=document.querySelector('.main-nav');const open=menuToggle.getAttribute('aria-expanded')==='true';menuToggle.setAttribute('aria-expanded',String(!open));nav.classList.toggle('mobile-open',!open);});
renderCountries();renderPathways();
