/* Conteúdo do mapa. Estados: pronto, proposta (pra validar na reunião), obra (em construção), dele (com o Alcides), fazer. */
var ROTULO={pronto:"Pronto",proposta:"Proposta pra validar",obra:"Em construção",dele:"Com o Alcides",fazer:"A fazer"};

var SEMANA={
  alcides:[
    {s:"dele",t:"Números da trajetória",d:"Quantos alunos já passaram pelas aulas, quantas matérias e quantos anos em cada instituição. É a linha de autoridade do perfil. Até terça, 15/12."},
    {s:"dele",t:"Jornada do aluno, contada em ordem",d:"Primeira reunião com os pais e o aluno, plano de estudos, apresentação do plano e por onde a família acompanha. Entra no documento da metodologia."},
    {s:"dele",t:"Versão final da metodologia",d:"Com as ferramentas (pasta no Google Drive e grupo de WhatsApp com os pais) e quantos encontros por semana com o aluno."},
    {s:"dele",t:"Depoimentos de ex-alunos",d:"Pedidos a partir de 10/12, por áudio, com as 4 perguntas do roteiro. Vale o que chegar até quinta, 17/12."},
    {s:"dele",t:"Segunda opinião sobre o logo e a cor",d:"Mostrar a parte de marca desta página, na etapa 3, e trazer a preferência."},
    {s:"dele",t:"Perfil profissional no Instagram",d:"O nome alcides.manzoni está livre. Criar a conta já garante o endereço."},
    {s:"dele",t:"Seguir e curtir perfis de professores e de aula particular",d:"No perfil novo, pra ver o que o Instagram mostra a quem procura esse serviço. O que chamar atenção vai pro grupo."}
  ],
  nos:[
    {s:"pronto",t:"Público-alvo, perfis de pais e quem não é cliente",d:"Validados na reunião de 10/12."},
    {s:"obra",t:"Logo",d:"A cor ficou definida em 10/12, vinho e pedra. Ficaram os dois selos com as iniciais e entram opções novas, com cara de formação ampla em humanas."},
    {s:"fazer",t:"Leitura da metodologia e versão para os pais",d:"Assim que o documento chegar no grupo. O texto vira uma explicação que um pai entende em poucos minutos."},
    {s:"fazer",t:"História em um parágrafo",d:"Sai do relato da trajetória apresentado em 10/12."},
    {s:"fazer",t:"Primeira versão do produto",d:"Sai da metodologia e da jornada do aluno. Programa, formato, duração, encontros e preço."},
    {s:"fazer",t:"Slides de apresentação do produto",d:"Pra próxima reunião, na quinta ou na sexta, 17 ou 18/12."}
  ]
};

var FASES=[
{n:1,nome:"Concepção",estado:"Em andamento",etapas:[
 {n:1,t:"Público-alvo",d:"O grupo grande de pessoas com quem o Alcides vai falar.",aberta:true,ent:[
  {s:"pronto",t:"Pesquisa do mercado de aula particular de humanas para o ensino médio",
   html:'<ul class="achados"><li>Aula particular de humanas hoje é hora avulsa, na faixa de R$ 40 a R$ 50, quase toda voltada a Enem e vestibular.</li><li>Ninguém vende ao pai um programa fechado de humanas que também ensina a estudar, dado por um doutor.</li><li>O programa com acompanhamento aos pais que apareceu cobra perto de R$ 160 por hora efetiva.</li><li>O anúncio que fica no ar fala com o pai e tira a culpa do filho.</li><li>A escola particular volta entre 18 e 29 de janeiro e solta o primeiro boletim entre 24 de abril e 5 de maio.</li></ul><a class="bt-link" href="https://claude.ai/artifact/94nAsKauucV6EaK7ru5shZ" target="_blank" rel="noopener">Abrir a pesquisa completa</a>'},
  {s:"pronto",t:"Definição do público-alvo em uma frase",nota:"Validada em 10/12.",
   html:'<p class="frase">Pais e mães de alunos do ensino médio de escola particular que veem o filho ir mal em humanas ou estudar só de véspera, e querem saber o que está acontecendo sem precisar cobrar em casa.</p>'}
 ]},
 {n:2,t:"ICPs / Personas",d:"Os perfis de cliente ideal dentro do público-alvo.",aberta:true,ent:[
  {s:"pronto",t:"Lista de 2 a 4 perfis de pais, com a situação do filho e o que cada um procura",
   nota:"Validados em 10/12. Três perfis pra comunicar e um que se atende sem comunicar. Saíram das reuniões, da pesquisa de 08/12 e de um levantamento de 09/12 com 27 negócios que vendem acompanhamento escolar a pais.",
   html:'<div class="perfis">'+
   '<div class="perfil-c"><h5>1. A nota vermelha em humanas</h5><dl><dt>Situação do filho</dt><dd>Ficou de recuperação ou tirou vermelha em Geografia, História ou Redação. Às vezes passou pelo conselho e a escola pediu acompanhamento.</dd><dt>O que o pai procura</dt><dd>Resolver a matéria neste bimestre e não levar outro susto no próximo boletim.</dd><dt>Por onde entra</dt><dd>Programa de 90 dias. É a porta de entrada.</dd><dt>Sinal do mercado</dt><dd>Só 1 dos 27 negócios fala de recuperação. Pouca gente disputa esse pai.</dd></dl></div>'+
   '<div class="perfil-c"><h5>2. Só estuda se alguém cobrar</h5><dl><dt>Situação do filho</dt><dd>Não tem rotina, estuda na véspera e só senta pra estudar depois de muita cobrança. Os pais trabalham o dia inteiro.</dd><dt>O que o pai procura</dt><dd>Parar de brigar em casa e ter alguém que monte a rotina e diga como o filho está indo.</dd><dt>Por onde entra</dt><dd>Programa de 90 dias, com o relatório depois de cada encontro como argumento principal.</dd><dt>Sinal do mercado</dt><dd>É a dor mais vendida. 9 negócios falam de falta de rotina, 5 de filho que não estuda sozinho e 4 de briga em casa.</dd></dl></div>'+
   '<div class="perfil-c"><h5>3. Tira nota, mas não aprende</h5><dl><dt>Situação do filho</dt><dd>Passa de ano, mas decora, esquece na semana seguinte, faz trabalho com IA e vive no celular.</dd><dt>O que o pai procura</dt><dd>Um filho que lê, pensa e estuda por conta própria. Olha além da prova.</dd><dt>Por onde entra</dt><dd>Acompanhamento anual. É também o pai que aceita continuar depois dos 90 dias.</dd><dt>Sinal do mercado</dt><dd>78% dos pais dizem que o celular atrapalha o aprendizado e nenhuma página de venda lida fala de celular ou de IA. É o espaço mais vazio.</dd></dl></div>'+
   '</div><p class="nota" style="margin-top:12px"><b>Atende, sem comunicar por enquanto.</b> Aluno com laudo (TDAH, autismo leve). Se aparecer, entra. Vira comunicação quando houver depoimento de um caso assim, como combinado em 08/12.</p>'},
  {s:"pronto",t:"Lista de quem não é cliente",nota:"Validada em 10/12.",
   html:'<ul class="nao"><li>O pai que quer entregar o filho e não participar de nenhuma conversa. A conversa com os pais acontece a cada duas semanas no começo e pode passar a uma vez por mês.</li><li>Quem procura alguém pra fazer o dever ou o trabalho pelo filho.</li><li>Quem quer preparação para um vestibular específico (Fuvest, Unicamp, Unesp).</li><li>Quem quer uma hora avulsa na véspera da prova, pelo menor preço. Esse recebe pelo WhatsApp a orientação do que estudar e o convite pra começar com planejamento no bimestre seguinte.</li><li>Quem procura um professor que confirme a opinião da família em vez de ensinar o filho a pensar.</li></ul>'}
 ]},
 {n:3,t:"Posicionamento",d:"Como o Alcides quer ser visto por quem chega nele.",aberta:true,ent:[
  {s:"proposta",t:"Frase de posicionamento (quem ele ajuda e com o quê)",nota:"Três caminhos, primeira versão, pro Alcides ler em voz alta e reescrever do jeito dele. Fecha depois da metodologia. Em 10/12 ficou decidido falar de humanas de forma ampla (Geografia, História, Sociologia, Antropologia e Ciência Política), sem prender em Relações Internacionais.",
   html:'<div class="opcoes"><div class="op"><i>1</i><span>Tutor de humanas para alunos do ensino médio. Ensino a matéria e ensino a estudar, e os pais acompanham cada encontro por relatório.</span></div><div class="op"><i>2</i><span>Ensino alunos do ensino médio a estudar por conta própria, começando pela matéria de humanas em que eles mais travam.</span></div><div class="op"><i>3</i><span>Dei aula para turmas de 40 alunos por 17 anos. Hoje ensino um aluno por vez, e os pais recebem um relatório depois de cada encontro.</span></div></div>'},
  {s:"obra",t:"História dele em um parágrafo",nota:"O Alcides apresentou o relato da trajetória em 10/12. O parágrafo sai dele."},
  {s:"proposta",t:"Diferencial em uma frase (o que ele faz que o professor particular comum não faz)",nota:"Primeira versão. Volta depois da metodologia, que é de onde o diferencial sai.",
   html:'<div class="opcoes"><div class="op"><i>1</i><span>A aula particular comum explica a matéria da prova. Na minha, o aluno também aprende a estudar, e os pais recebem um relatório depois de cada encontro.</span></div><div class="op"><i>2</i><span>Não faço o dever pelo aluno e não treino decoreba. Em cada encontro ele lê, pergunta e escreve com as próprias palavras, e os pais recebem um relatório depois.</span></div></div>'},
  {s:"dele",t:"Provas que sustentam (formação, experiência e depoimentos)",
   html:'<div class="duas-col"><div><b>Já existe</b><ul><li>Doutorado em Geografia, concluído em 2016</li><li>17 anos de sala de aula, cerca de 7 deles no ensino superior</li><li>19 disciplinas de humanas no curso de Relações Internacionais, de Antropologia Cultural a Política Externa</li><li>Orientação de trabalhos de conclusão de curso</li></ul></div><div><b>Falta</b><ul><li>Números fechados de alunos, matérias e anos em cada instituição (com o Alcides, até 15/12)</li><li>Depoimentos de ex-alunos (pedidos a partir de 10/12, por áudio)</li><li>Palestras e trabalhos da trajetória</li></ul></div></div>'},
  {s:"obra",t:"Tom e limites (como ele fala e o que ele não faz)",
   html:'<div class="duas-col"><div><b>Como ele fala</b><ul><li>Em diálogo. Começa por uma notícia e uma pergunta e aprofunda depois</li><li>Com rigor, sem gracinha e sem palavra difícil de pedagogia</li><li>Diz o que pensa e mostra o outro lado</li></ul></div><div><b>O que ele não faz</b><ul><li>Não faz o dever pelo aluno</li><li>Não promete nota nem aprovação</li><li>Não prepara para vestibular específico</li></ul></div></div>'},
  {s:"obra",t:"Marca e logo",nota:"Em refinamento desde a reunião de 10/12. Falta a segunda opinião que o Alcides vai pedir.",marca:true}
 ]},
 {n:4,t:"Produto",d:"O que o Alcides vende.",ent:[
  {s:"pronto",t:"Pesquisa de preço de aula particular",nota:"Hora avulsa de humanas entre R$ 40 e R$ 50. Programa com acompanhamento aos pais perto de R$ 160 por hora efetiva. Detalhe na pesquisa da etapa 1."},
  {s:"obra",t:"Definição do produto, com matérias, formato, duração, frequência e preço",nota:"Direção conversada em 08/12. Um programa de 90 dias que entra pela matéria em que o aluno vai mal, com relatório aos pais, e depois um acompanhamento anual que ensina a estudar. Em 10/12 ficou combinado que a conversa com os pais é a cada duas semanas e pode passar a uma vez por mês. Fecha depois da metodologia e da jornada do aluno."},
  {s:"fazer",t:"Resultado que o pai leva ao final do programa"},
  {s:"fazer",t:"Conta de quantos alunos fecham a meta do mês"}
 ]},
 {n:5,t:"Entrega e metodologia (mecanismo único)",d:"Como a aula acontece e como o Alcides ensina a estudar.",ent:[
  {s:"dele",t:"Metodologia de estudo do Alcides escrita em passos",nota:"Primeira versão apresentada em 10/12. O Alcides fecha a versão final com as ferramentas e a rotina.",html:'<ul class="achados"><li>O conteúdo do aluno é dividido em módulos.</li><li>Em cada módulo o aluno monta um mapa mental.</li><li>Todo módulo termina com exercício de fixação, com questão objetiva e questão dissertativa.</li><li>O aluno aprende a escrever resposta dissertativa, com argumento e lógica.</li><li>A inteligência artificial entra como ferramenta de estudo, e não no lugar do raciocínio.</li></ul>'},
  {s:"fazer",t:"Roteiro do programa, encontro por encontro"},
  {s:"dele",t:"Rotina do aluno, com primeira aula, horários, ferramenta da aula, combinados com os pais e cobrança",nota:"O caminho combinado em 10/12, que o Alcides escreve até 15/12.",html:'<ul class="achados"><li>Primeira reunião com os pais e o aluno, pra ouvir as dificuldades dos dois lados.</li><li>O Alcides monta o plano de estudos do aluno.</li><li>O plano é apresentado aos pais e ao aluno, que assumem o compromisso.</li><li>A família acompanha a evolução por um documento compartilhado.</li><li>Ferramentas do dia a dia. Uma pasta no Google Drive por aluno e um grupo de WhatsApp com o aluno e os pais, aberto pra dúvida durante a semana.</li></ul>'}
 ]},
 {n:6,t:"Linha editorial de conteúdo",d:"Os assuntos e formatos de conteúdo, em volta do fundo de funil.",ent:[
  {s:"fazer",t:"Temas de conteúdo de alcance",nota:"Primeiro tema anotado em 10/12. O Novo Ensino Médio aumentou a carga horária e o número de matérias, e o aluno ficou sem tempo de estudar."},
  {s:"fazer",t:"Temas de conteúdo de conversão"},
  {s:"fazer",t:"Conteúdo de apresentação do produto"}
 ]}
]},
{n:2,nome:"Construção",estado:"Começa depois da concepção",etapas:[
 {n:7,t:"Venda ativa",d:"A venda para quem o Alcides já conhece, com apoio do Fellipe.",ent:[
  {s:"fazer",t:"Lista de contatos"},{s:"fazer",t:"Roteiro da conversa de venda"}]},
 {n:8,t:"Depoimentos",d:"A prova de quem já foi aluno dele.",ent:[
  {s:"dele",t:"Lista de ex-alunos para procurar"},
  {s:"dele",t:"Depoimentos coletados em texto ou vídeo",nota:"Adiantado. O roteiro de 4 perguntas foi enviado em 09/12 e o Alcides começa a pedir em 10/12, por áudio."}]},
 {n:9,t:"Perfil do Instagram",d:"A casa do Alcides na internet.",ent:[
  {s:"dele",t:"Perfil criado com nome, foto, bio e destaques",nota:"Adiantado em 10/12. O nome alcides.manzoni está livre e o Alcides já cria a conta. Foto, bio e destaques entram depois da marca."},
  {s:"fazer",t:"Três posts fixados publicados (quem ele é, o que e como ele faz e depoimentos)"}]},
 {n:10,t:"Primeiras pautas e roteiros",d:"Os primeiros conteúdos, saídos da linha editorial.",ent:[
  {s:"fazer",t:"Lista das primeiras pautas"},{s:"fazer",t:"Roteiros prontos para gravar"}]},
 {n:11,t:"Slides de apresentação do produto",d:"O material que o Alcides usa na conversa com os pais.",ent:[
  {s:"fazer",t:"Apresentação do produto em slides",nota:"Prevista pra reunião de 17 ou 18/12, depois do produto."}]}
]},
{n:3,nome:"Validação",estado:"Depois dos primeiros alunos",etapas:[
 {n:12,t:"Primeiros alunos",d:"O produto rodando com aluno de verdade.",ent:[
  {s:"fazer",t:"Primeiros alunos atendidos"},{s:"fazer",t:"Depoimentos novos"},{s:"fazer",t:"Ajuste do produto com o que apareceu na prática"}]},
 {n:13,t:"Próximos produtos",d:"O que entra depois que a aula particular estiver rodando.",ent:[
  {s:"fazer",t:"Grupo de estudo e debate"},{s:"fazer",t:"Teste dos outros públicos (mestrado e doutorado, concurso de diplomata)"}]}
]}
];

var LOGOS=[
 {id:1,g:"Selos que ficaram",arq:"11-selo-ponto",nome:"Selo com ponto",fonte:"serif",rl:4492/1716,rs:1576/1568,
  pq:"<b>Selo com ponto.</b> As iniciais separadas por um losango, com borda de pontos como carimbo. É o mais leve dos dois."},
 {id:2,g:"Selos que ficaram",arq:"12-selo-nome",nome:"Selo com nome",fonte:"serif",rl:2924/2988,rs:1392/1440,
  pq:"<b>Selo com nome.</b> O nome escrito no anel e as iniciais unidas no centro. Funciona sozinho como carimbo no relatório. Pede tamanho maior pra dar leitura."},
 {id:3,g:"Selos novos",arq:"13-selo-louros",nome:"Selo com louros",fonte:"serif",previa:true,rl:4304/1716,rs:1428/1444,
  pq:"<b>Selo com louros.</b> As iniciais dentro de uma coroa de louros, o símbolo clássico das humanidades. É o mais solene."},
 {id:4,g:"Selos novos",arq:"14-selo-duplo",nome:"Selo duplo",fonte:"serif",previa:true,rl:4284/1700,rs:1296/1316,
  pq:"<b>Selo duplo.</b> As iniciais em dois anéis, com uma fileira de pontos entre eles. É o selo com ponto com mais acabamento, como carimbo de biblioteca."},
 {id:5,g:"Símbolos de humanas",arq:"15-selo-coluna",nome:"Coluna",fonte:"serif",previa:true,rl:4308/1748,rs:1260/1292,
  pq:"<b>Coluna.</b> Uma coluna grega dentro do selo. Fala de História, Filosofia e formação clássica, sem prender a uma matéria só."},
 {id:6,g:"Símbolos de humanas",arq:"19-pena-respiro",nome:"Pena",fonte:"serif",previa:true,rl:4288/1560,rs:1292/1324,
  pq:"<b>Pena.</b> Uma pena de escrever dentro do selo, agora menor e com folga até a borda. Lembra que o aluno aprende a escrever a própria resposta, com argumento."},
 {id:9,g:"Pena com escrita própria",arq:"20-pena-rosto",nome:"Página de rosto",fonte:"serif",previa:true,rl:4248/1560,rs:1292/1324,
  pq:"<b>Página de rosto.</b> Alcides em itálico de pena e Manzoni em maiúsculas espaçadas, como a primeira página de um livro antigo."},
 {id:10,g:"Pena com escrita própria",arq:"21-pena-assinatura",nome:"Assinatura",fonte:"serif",previa:true,rl:4260/1560,rs:1300/1324,
  pq:"<b>Assinatura.</b> O nome escrito à mão com pena, com o traço final que continua a tinta do selo. É a mais pessoal."},
 {id:11,g:"Pena com escrita própria",arq:"22-pena-romana",nome:"Romana",fonte:"serif",previa:true,rl:4312/1556,rs:1292/1324,
  pq:"<b>Romana.</b> Maiúsculas de inscrição em pedra, separadas por um filete. É a mais solene e a que melhor aguenta tamanho pequeno."},
 {id:12,g:"Pena com escrita própria",arq:"23-pena-arabesco",nome:"Arabesco",fonte:"serif",previa:true,rl:4288/1556,rs:1296/1316,
  pq:"<b>Arabesco.</b> Letra de livro com um traço fino que sai do A e passa por baixo do nome. Sóbria, com um detalhe próprio."},
 {id:13,g:"Pena com escrita própria",arq:"24-pena-exlibris",nome:"Ex-libris",fonte:"serif",previa:true,rl:4288/1556,rs:1304/1324,
  pq:"<b>Ex-libris.</b> Alcides pequeno em cima e Manzoni grande em itálico, como o carimbo que se põe no livro da própria biblioteca."},
 {id:8,g:"Internacional",arq:"18-selo-globo",nome:"Globo",fonte:"serif",previa:true,rl:4296/1628,rs:1356/1372,
  pq:"<b>Globo.</b> Um globo de linhas abraçado por ramos de louro, como um emblema de diplomacia. É o que traz o lado de Relações Internacionais."}
];
var PALETAS=[
 {id:1,nome:"Tinta e caneta vermelha",bg:"#F5F2EA",cor:"#17233F",ac:"#C2362B",sv:"#E2DED2",tx:"#1B2233",
  pq:"<b>Tinta e caneta vermelha.</b> O azul da tinta de quem escreve e o vermelho de quem corrige. É a mais sóbria e a que o pai reconhece na hora como coisa de professor."},
 {id:2,nome:"Lousa e giz",bg:"#F3F0E6",cor:"#1E4638",ac:"#D9A92E",sv:"#DCE4DA",tx:"#1C2A24",
  pq:"<b>Lousa e giz.</b> O verde da lousa e o amarelo do giz. Sala de aula clássica, calma, longe do azul com amarelo forte que os cursinhos e aplicativos usam."},
 {id:3,nome:"Vinho e pedra",bg:"#EEEAE4",cor:"#6A1E2C",ac:"#2B2B2B",sv:"#DDD3CD",tx:"#2A2023",
  pq:"<b>Vinho e pedra, a escolhida em 10/12.</b> O vinho das capas de tese e da beca de doutor, com cinza de pedra. É a que mais fala com a família de alto padrão que procura um tutor."},
 {id:4,nome:"Jornal e cobalto",bg:"#F7F5F0",cor:"#141414",ac:"#2747D9",sv:"#E4E1DA",tx:"#141414",
  pq:"<b>Jornal e cobalto.</b> Preto de jornal com um azul só. Combina com a aula que começa pela notícia do dia. É a mais atual das quatro."}
];
var TEXTOS={
 bio:"Tutor de humanas no ensino médio\nDoutor em Geografia, 17 anos de sala de aula\nSeu filho aprende a estudar e você acompanha cada encontro",
 fx1:"Por que deixei a sala de aula para ensinar um aluno por vez",
 fx2:"Como funciona a tutoria, do primeiro encontro ao relatório para os pais",
 fx3:"O que ex-alunos de sala de aula dizem das minhas aulas"
};
