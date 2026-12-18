/* Conteúdo do mapa. Estados: pronto, proposta (pra validar na reunião), obra (em construção), dele (com o Alcides), fazer. */
var ROTULO={pronto:"Pronto",proposta:"Proposta pra validar",obra:"Em construção",dele:"Com o Alcides",fazer:"A fazer"};

var SEMANA={
  alcides:[
    {s:"pronto",t:"Números da trajetória",d:"Chegaram em 16/12 no relato da trajetória. Pouco mais de 18 anos de sala de aula, cerca de 1.200 alunos, 23 disciplinas em sete anos e meio no ensino superior."},
    {s:"pronto",t:"Jornada do aluno, contada em ordem",d:"Chegou em 16/12, em oito etapas, do primeiro contato com os pais ao relatório. "+"Primeira reunião com os pais e o aluno, plano de estudos, apresentação do plano e por onde a família acompanha. Está na etapa 5 do mapa."},
    {s:"pronto",t:"Versão final da metodologia",d:"Chegou em 16/12, em dois documentos, o relato com a metodologia e o projeto detalhado da tutoria. "+"Com as ferramentas (pasta no Google Drive e grupo de WhatsApp com os pais) e quantos encontros por semana com o aluno."},
    {s:"dele",t:"Depoimentos de ex-alunos",d:"Pedidos a partir de 10/12, por áudio, com as 4 perguntas do roteiro. Ainda não chegaram."},
    {s:"dele",t:"Perfil profissional no Instagram",d:"O nome alcides.manzoni está livre. Criar a conta já garante o endereço."},
    {s:"dele",t:"Seguir e curtir perfis de professores e de aula particular",d:"No perfil novo, pra ver o que o Instagram mostra a quem procura esse serviço. O que chamar atenção vai pro grupo."}
  ],
  nos:[
    {s:"pronto",t:"Público-alvo, perfis de pais e quem não é cliente",d:"Validados na reunião de 10/12."},
    {s:"pronto",t:"Logo",d:"Escolhido em 16/12, o selo com o nome no anel e as iniciais no centro, na cor vinho e pedra."},
    {s:"proposta",t:"Conjunto da marca",d:"O selo foi redesenhado em 17/12 com círculos exatos e as iniciais centralizadas. Versões do logo, cores, letras, avatar e guia de uso prontos, pra apresentar ao Alcides."},
    {s:"pronto",t:"Metodologia, pilares e jornada organizados",d:"O que o Alcides mandou em 16/12 está na etapa 5 do mapa, em forma de método, pilares, jornada do aluno e acompanhamento da evolução. Pronto pra repassar com ele."},
    {s:"proposta",t:"História em um parágrafo",d:"Primeira versão pronta, na etapa 3 do mapa, a partir do relato enviado em 16/12. Pro Alcides ler e ajustar."},
    {s:"proposta",t:"Primeira versão do produto",d:"Dois produtos desenhados na etapa 4, o programa de 90 dias e o acompanhamento anual. Em discussão, com nome e preço ainda em definição."},
    {s:"obra",t:"Slides de apresentação do produto",d:"Refeitos em 18/12 para o programa de 90 dias, um slide para cada coisa que a família recebe. Em revisão."}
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
   '<div class="perfil-c"><h5>2. Só estuda se alguém cobrar</h5><dl><dt>Situação do filho</dt><dd>Não tem rotina, estuda na véspera e só senta pra estudar depois de muita cobrança. Os pais trabalham o dia inteiro.</dd><dt>O que o pai procura</dt><dd>Parar de brigar em casa e ter alguém que monte a rotina e diga como o filho está indo.</dd><dt>Por onde entra</dt><dd>Programa de 90 dias, com o relatório semanal aos pais como argumento principal.</dd><dt>Sinal do mercado</dt><dd>É a dor mais vendida. 9 negócios falam de falta de rotina, 5 de filho que não estuda sozinho e 4 de briga em casa.</dd></dl></div>'+
   '<div class="perfil-c"><h5>3. Tira nota, mas não aprende</h5><dl><dt>Situação do filho</dt><dd>Passa de ano, mas decora, esquece na semana seguinte, faz trabalho com IA e vive no celular.</dd><dt>O que o pai procura</dt><dd>Um filho que lê, pensa e estuda por conta própria. Olha além da prova.</dd><dt>Por onde entra</dt><dd>Acompanhamento anual. É também o pai que aceita continuar depois dos 90 dias.</dd><dt>Sinal do mercado</dt><dd>78% dos pais dizem que o celular atrapalha o aprendizado e nenhuma página de venda lida fala de celular ou de IA. É o espaço mais vazio.</dd></dl></div>'+
   '</div><p class="nota" style="margin-top:12px"><b>Atende, sem comunicar por enquanto.</b> Aluno com laudo (TDAH, autismo leve). Se aparecer, entra. Vira comunicação quando houver depoimento de um caso assim, como combinado em 08/12.</p>'},
  {s:"pronto",t:"Lista de quem não é cliente",nota:"Validada em 10/12.",
   html:'<ul class="nao"><li>O pai que quer entregar o filho e não participar de nenhuma conversa. Os pais recebem um relatório curto toda semana pelo WhatsApp e conversam com o Alcides uma vez por mês, duas no começo se for preciso.</li><li>Quem procura alguém pra fazer o dever ou o trabalho pelo filho.</li><li>Quem quer preparação para um vestibular específico (Fuvest, Unicamp, Unesp).</li><li>Quem quer uma hora avulsa na véspera da prova, pelo menor preço. Esse recebe pelo WhatsApp a orientação do que estudar e o convite pra começar com planejamento no bimestre seguinte.</li><li>Quem procura um professor que confirme a opinião da família em vez de ensinar o filho a pensar.</li></ul>'}
 ]},
 {n:3,t:"Posicionamento",d:"Como o Alcides quer ser visto por quem chega nele.",aberta:true,ent:[
  {s:"proposta",t:"Frase de posicionamento (quem ele ajuda e com o quê)",nota:"Três caminhos, primeira versão, pro Alcides ler em voz alta e reescrever do jeito dele. A metodologia chegou em 16/12, então já dá pra fechar com o Alcides. Em 10/12 ficou decidido falar de humanas de forma ampla (Geografia, História, Sociologia, Antropologia e Ciência Política), sem prender em Relações Internacionais.",
   html:'<div class="opcoes"><div class="op"><i>1</i><span>Tutor de humanas para alunos do ensino médio. Ensino a matéria e ensino a estudar, e os pais acompanham toda semana por relatório.</span></div><div class="op"><i>2</i><span>Ensino alunos do ensino médio a estudar por conta própria, começando pela matéria de humanas em que eles mais travam.</span></div><div class="op"><i>3</i><span>Dei aula para turmas de 40 alunos por 18 anos. Hoje ensino um aluno por vez, e os pais acompanham tudo pela pasta do aluno e por um relatório curto toda semana.</span></div></div>'},
  {s:"proposta",t:"História dele em um parágrafo",nota:"O Alcides mandou o relato da trajetória em 16/12. Primeira versão do parágrafo, escrita a partir dele, pro Alcides ler e ajustar do jeito dele.",html:'<div class="opcoes"><div class="op"><i>1</i><span>Escolhi a Geografia em 2000 porque queria entender o mundo por outras lentes. Me formei na Unicamp em 2004, fiz mestrado e doutorado em Geografia e comecei a dar aula em 2007, num colégio tradicional de Campinas. De 2015 a 2022 dei aula no curso de Relações Internacionais da ESAMC, de História a Filosofia, e foi ali que vi o mesmo aluno se repetir. Ele chegava à faculdade sabendo achar qualquer informação, mas sem saber estudar. Decorava o conceito sem ligar um no outro e travava na hora de argumentar. Em 2022 voltei ao ensino médio pra encontrar esse aluno mais cedo, e ali ficou claro que, numa turma cheia, ninguém consegue ensinar cada um a estudar. Em 2024 escolhi atender um aluno por vez. Foram pouco mais de 18 anos de sala de aula e cerca de 1.200 alunos. Hoje ensino a matéria de humanas e o jeito de estudar, com os pais acompanhando de perto.</span></div></div>'},
  {s:"proposta",t:"Diferencial em uma frase (o que ele faz que o professor particular comum não faz)",nota:"Primeira versão, revista em 18/12 com a metodologia que chegou em 16/12. Pra fechar com o Alcides.",
   html:'<div class="opcoes"><div class="op"><i>1</i><span>A aula particular comum explica a matéria da prova. Na minha, o aluno também aprende a estudar, e os pais acompanham tudo pela pasta do aluno e por um relatório curto toda semana.</span></div><div class="op"><i>2</i><span>Não faço o dever pelo aluno e não treino decoreba. Em cada encontro ele lê, pergunta e escreve com as próprias palavras, e os pais acompanham por um relatório curto toda semana.</span></div></div>'},
  {s:"dele",t:"Provas que sustentam (formação, experiência e depoimentos)",nota:"Números da trajetória chegaram em 16/12. Faltam os depoimentos.",
   html:'<div class="duas-col"><div><b>Já existe</b><ul><li>Graduação (bacharelado e licenciatura) em Geografia pela Unicamp, em 2004, e mestrado em 2007</li><li>Doutorado em Geografia, concluído em 2016</li><li>Pouco mais de 18 anos de sala de aula, do fundamental ao ensino superior e cursinho, com cerca de 1.200 alunos</li><li>Sete anos e meio no curso de Relações Internacionais da ESAMC Campinas, com 23 disciplinas diferentes, de História e Sociologia a Ciência Política e Filosofia</li><li>Estudos de Oriente Médio, Islã e Ásia, com cursos de pós-graduação na USP e três anos de língua árabe</li><li>Orientação de trabalhos de conclusão de curso</li></ul></div><div><b>Falta</b><ul><li>Depoimentos de ex-alunos (pedidos a partir de 10/12, por áudio)</li><li>Universidade do doutorado, pra citar junto do título</li><li>Palestras e trabalhos da trajetória</li></ul></div></div>'},
  {s:"proposta",t:"Tom e limites (como ele fala e o que ele não faz)",nota:"Tirado das reuniões e do relato de 16/12. Pra validar com o Alcides.",
   html:'<div class="duas-col"><div><b>Como ele fala</b><ul><li>Em diálogo. Começa por uma notícia e uma pergunta e aprofunda depois</li><li>Com rigor, sem gracinha e sem palavra difícil de pedagogia</li><li>Diz o que pensa e mostra o outro lado</li></ul></div><div><b>O que ele não faz</b><ul><li>Não faz o dever pelo aluno</li><li>Não promete nota nem aprovação</li><li>Não prepara para vestibular específico</li></ul></div></div>'},
  {s:"proposta",t:"Marca e logo",nota:"Logo escolhido em 16/12 e fechado em 17/12, com círculos exatos. Versões, cores, letras, avatar e guia de uso prontos, pra apresentar ao Alcides.",marca:true}
 ]},
 {n:4,t:"Produto",d:"O que o Alcides vende.",ent:[
  {s:"pronto",t:"Pesquisa de preço de aula particular",nota:"Hora avulsa de humanas entre R$ 40 e R$ 50. Programa com acompanhamento aos pais perto de R$ 160 por hora efetiva. Detalhe na pesquisa da etapa 1."},
  {s:"proposta",t:"Definição do produto, com matérias, formato, duração, frequência e preço",nota:"Primeira versão, pra discutir. O programa de 90 dias é a porta de entrada e o anual é a continuação. Nome e preço ainda em definição.",html:'<div class="duas-col"><div><b>Programa de 90 dias</b><ul><li>Para o aluno com uma matéria de humanas travada no bimestre.</li><li>Conversa inicial com os pais e com o aluno, com uma atividade curta de diagnóstico.</li><li>Plano de estudos individual, seguindo a matéria e as provas da escola.</li><li>12 aulas online ao vivo, de uma hora, uma por semana, na matéria escolhida.</li><li>Pasta no Google Drive aberta aos pais, com atividades e correções comentadas.</li><li>Grupo de WhatsApp com o aluno e os pais, para dúvidas durante a semana.</li><li>Relatório curto toda semana pelo WhatsApp e conversa com os pais uma vez por mês, duas no começo se for preciso.</li><li>Devolutiva por escrito no fim, com o que mudou e o próximo passo.</li></ul></div><div><b>Acompanhamento anual</b><ul><li>Para a família que quer o filho estudando sozinho até o fim do ensino médio.</li><li>Tudo o que o programa de 90 dias tem, ao longo do ano letivo.</li><li>Todas as matérias de humanas da escola, como História, Geografia, Filosofia e Sociologia.</li><li>Uma aula por semana, com o plano refeito a cada bimestre.</li><li>Revisão orientada antes de cada semana de provas.</li><li>O jeito de estudar levado também para as outras matérias.</li><li>Quem termina os 90 dias pode seguir direto para o anual.</li></ul></div></div>'},
  {s:"proposta",t:"Resultado que o pai leva ao final do programa",nota:"A devolutiva por escrito dos 90 dias. O ponto de partida lado a lado com o que o aluno faz agora, cada ponto medido de 1 a 4 com exemplo do trabalho dele, e o próximo passo."},
  {s:"fazer",t:"Conta de quantos alunos fecham a meta do mês"}
 ]},
 {n:5,t:"Entrega e metodologia (mecanismo único)",d:"Como a aula acontece e como o Alcides ensina a estudar.",ent:[
  {s:"pronto",t:"Metodologia de estudo do Alcides escrita em passos",nota:"Escrita pelo Alcides em 16/12. A ideia de fundo é que só entende humanas quem aprende a lidar com o diferente e o contraditório.",html:'<div class="duas-col"><div><b>O que o aluno aprende</b><ul><li>Que conceito não é lista para decorar. Cada um se liga a outros e serve de lente para ler o mundo.</li><li>A estudar visões diferentes, e até opostas, da que ele já tem.</li><li>Que a inteligência artificial é ferramenta, e nunca lente.</li><li>A ler e interpretar notícia, artigo e livro.</li><li>A criar um hábito e uma rotina de estudo.</li></ul></div><div><b>Como é uma aula de 60 minutos</b><ul><li>Retomada da aula anterior, 5 minutos.</li><li>Conteúdo explicado em diálogo, a partir de uma notícia ou de um trecho de livro, 15 minutos.</li><li>Uma técnica de estudo aplicada ao conteúdo, 15 minutos.</li><li>Exercícios, com questão objetiva e resposta dissertativa, 20 minutos.</li><li>O aluno explica com as palavras dele o que aprendeu e sai com a atividade da semana, 5 minutos.</li></ul></div></div><ul class="achados"><li>O conteúdo vem em módulos, e cada módulo fecha com exercício objetivo e dissertativo e um mapa de conceitos.</li><li>Na dissertativa, o aluno aprende a montar a linha do argumento.</li><li>Técnicas usadas ao longo das aulas. Leitura ativa, mapa de conceitos, estudo por perguntas, explicar sem olhar o material e revisão espaçada.</li><li>Tudo segue a matéria, a ordem e as provas da escola do aluno.</li></ul>'},
  {s:"pronto",t:"Pilares do ensino do Alcides",nota:"Criados pelo Alcides em 16/12.",html:'<div class="duas-col"><div><b>Seis princípios</b><ul><li>Ensinar a aprender.</li><li>Juntar conteúdo e método.</li><li>Um percurso individual para cada aluno.</li><li>Autonomia, com menos dependência a cada mês.</li><li>Acompanhar com evidência do que o aluno fez.</li><li>Parceria com a família, sem passar aos pais a condução do estudo.</li></ul></div><div><b>Quatro competências</b><ul><li>Aprender a ler.</li><li>Aprender a pensar.</li><li>Aprender a estudar.</li><li>Aprender com autonomia.</li></ul></div></div>'},
  {s:"pronto",t:"Como a evolução é acompanhada",nota:"Do projeto de tutoria enviado pelo Alcides em 16/12.",html:'<ul class="achados"><li>O trabalho anda em ciclos de 4 semanas. Na primeira, conteúdo e técnica. Na segunda, prática e correção. Na terceira, aprofundamento. Na quarta, avaliação e balanço com os pais.</li><li>Em semana de prova, o foco vai para o que a escola cobra, sem largar as técnicas de estudo.</li><li>A autonomia do aluno é medida numa escala de 1 a 4 e comparada com o diagnóstico do começo, sempre com exemplo do que ele fez, e não só com número.</li><li>Tudo fica guardado na pasta do aluno, como um portfólio da evolução.</li></ul>'},
  {s:"fazer",t:"Roteiro do programa, encontro por encontro"},
  {s:"pronto",t:"Rotina do aluno, com primeira aula, horários, ferramenta da aula, combinados com os pais e cobrança",nota:"Jornada em oito etapas enviada pelo Alcides em 16/12. Combinado em 18/12, relatório curto toda semana pelo WhatsApp e conversa com os pais uma vez por mês, duas no começo se for preciso.",html:'<ul class="achados"><li>Reunião com os pais, para entender as dificuldades e o que esperam.</li><li>Conversa individual com o aluno, de cerca de 60 minutos, com uma atividade curta de leitura e resposta para ver como ele estuda hoje.</li><li>Plano individual de estudos, com objetivos, conteúdos, prioridades e um cronograma da semana.</li><li>Pasta do aluno no Google Drive, com diagnóstico, plano, materiais, atividades corrigidas, revisões e relatórios.</li><li>Aulas individuais online, ao vivo.</li><li>Entre as aulas, WhatsApp para dúvidas pontuais, lembretes e acompanhamento da rotina.</li><li>Avaliação da evolução, comparando com o diagnóstico do começo.</li><li>Relatório curto toda semana pelo WhatsApp e conversa com os pais uma vez por mês, duas no começo se for preciso.</li></ul>'},
  {s:"obra",t:"Regras do WhatsApp",nota:"Em conversa com o Alcides. Uso para dúvida pontual, lembrete e acompanhamento da rotina. Horário e limite de tempo ainda em definição."}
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
  {s:"dele",t:"Depoimentos coletados em texto ou vídeo",nota:"O roteiro de 4 perguntas foi enviado em 09/12 e o Alcides pede aos ex-alunos desde 10/12, por áudio. Ainda não chegaram."}]},
 {n:9,t:"Perfil do Instagram",d:"A casa do Alcides na internet.",ent:[
  {s:"dele",t:"Perfil criado com nome, foto, bio e destaques",nota:"O nome alcides.manzoni está livre e o Alcides cria a conta. O avatar e a bio já estão prontos na etapa 3."},
  {s:"fazer",t:"Três posts fixados publicados (quem ele é, o que e como ele faz e depoimentos)"}]},
 {n:10,t:"Primeiras pautas e roteiros",d:"Os primeiros conteúdos, saídos da linha editorial.",ent:[
  {s:"fazer",t:"Lista das primeiras pautas"},{s:"fazer",t:"Roteiros prontos para gravar"}]},
 {n:11,t:"Slides de apresentação do produto",d:"O material que o Alcides usa na conversa com os pais.",ent:[
  {s:"obra",t:"Apresentação do produto em slides",nota:"Adiantada. Refeita em 18/12 para o programa de 90 dias, com um slide para cada coisa que a família recebe. Em revisão antes de mostrar ao Alcides."}]}
]},
{n:3,nome:"Validação",estado:"Depois dos primeiros alunos",etapas:[
 {n:12,t:"Primeiros alunos",d:"O produto rodando com aluno de verdade.",ent:[
  {s:"fazer",t:"Primeiros alunos atendidos"},{s:"fazer",t:"Depoimentos novos"},{s:"fazer",t:"Ajuste do produto com o que apareceu na prática"}]},
 {n:13,t:"Próximos produtos",d:"O que entra depois que a aula particular estiver rodando.",ent:[
  {s:"fazer",t:"Grupo de estudo e debate"},{s:"fazer",t:"Teste dos outros públicos (mestrado e doutorado, concurso de diplomata)"}]}
]}
];

var LOGOS=[
 {id:2,g:"Logo escolhido",arq:"12-selo-nome",nome:"Selo com nome",fonte:"serif",rl:3000/3066,rs:3000/3104,
  pq:"<b>Selo com nome, o escolhido em 16/12.</b> O nome escrito no anel e as iniciais unidas no centro. Nas peças ele assina pequeno, no canto, e deixa o título e a foto aparecerem."}
];
var PALETAS=[
 {id:3,nome:"Vinho e pedra",bg:"#EEEAE4",cor:"#6A1E2C",ac:"#2B2B2B",sv:"#DDD3CD",tx:"#2A2023",
  pq:"<b>Vinho e pedra, a escolhida em 10/12.</b> O vinho das capas de tese e da beca de doutor, com cinza de pedra. É a que mais fala com a família de alto padrão que procura um tutor."}
];
var TEXTOS={
 bio:"Tutor de humanas no ensino médio\nDoutor em Geografia, 18 anos de sala de aula\nSeu filho aprende a estudar e você acompanha toda semana",
 fx1:"Por que deixei a sala de aula para ensinar um aluno por vez",
 fx2:"Como funciona a tutoria, do primeiro encontro ao relatório para os pais",
 fx3:"O que ex-alunos de sala de aula dizem das minhas aulas"
};
