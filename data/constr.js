RPG.add("constr", [
  {
    id: "constr-canteiro-fundacoes",
    name: "Canteiro, locação e fundações",
    topic: "NR-18, NBR 6122 e NBR 6484",
    resumo: "Serviços preliminares: limpeza do terreno, instalação do canteiro, ligações provisórias e locação da obra (gabarito). O canteiro segue a NR-18, com PGR. Fundações rasas (diretas): sapatas, blocos e radier; profundas: estacas e tubulões. Pela NBR 6122, a fundação é rasa quando assentada a profundidade inferior a 2 vezes a menor dimensão. Sondagem SPT (NBR 6484): martelo de 65 kg caindo de 75 cm; NSPT = golpes dos 30 cm finais.",
    questions: [
      {
        id: "constr-canteiro-fundacoes-1",
        q: "Na sondagem à percussão SPT (NBR 6484), o índice NSPT corresponde ao número de golpes necessários para cravar:",
        options: [
          "os 15 cm iniciais do amostrador, com martelo de 30 kg",
          "os 30 cm finais dos 45 cm cravados, com martelo de 65 kg caindo de 75 cm",
          "os 45 cm totais, com martelo de 65 kg caindo de 50 cm",
          "os primeiros 30 cm, com martelo de 30 kg caindo de 75 cm",
          "os 60 cm totais, com martelo de 100 kg"
        ],
        answer: 1,
        hint: "Os primeiros centímetros da cravação não entram na conta.",
        exp: "O NSPT é o número de golpes dos 30 cm finais dos 45 cm de penetração do amostrador, com martelo de 65 kg caindo de 75 cm.",
        src: "autoral"
      },
      {
        id: "constr-canteiro-fundacoes-2",
        q: "Segundo a NBR 6122, fundação superficial (rasa) é aquela cuja profundidade de assentamento, em relação ao terreno adjacente, é:",
        options: [
          "superior a 5 m, qualquer que seja a dimensão da base",
          "sempre igual a 3 m",
          "inferior a duas vezes a menor dimensão da fundação",
          "superior a quatro vezes a maior dimensão da fundação",
          "definida apenas pela presença de nível d'água"
        ],
        answer: 2,
        hint: "A comparação é feita com a menor dimensão da base.",
        exp: "Na fundação rasa a carga é transmitida pela base, e a profundidade de assentamento é inferior a duas vezes a menor dimensão do elemento.",
        src: "autoral"
      },
      {
        id: "constr-canteiro-fundacoes-3",
        q: "É INCORRETO afirmar sobre fundações:",
        options: [
          "Sapatas, blocos e radier são fundações superficiais.",
          "Estacas e tubulões são fundações profundas.",
          "O radier é uma laje que distribui as cargas da edificação por toda a sua área.",
          "A estaca broca, escavada com trado manual, é indicada para execução abaixo do nível d'água, sem necessidade de qualquer suporte do furo.",
          "A viga baldrame é viga de fundação que recebe o peso das paredes e o transmite às sapatas ou estacas."
        ],
        answer: 3,
        hint: "Furo sem suporte e lençol freático não combinam.",
        exp: "A estaca broca é aberta com trado manual e só se mantém estável acima do nível d'água; abaixo dele o furo desmorona sem suporte.",
        src: "autoral"
      },
      {
        id: "constr-canteiro-fundacoes-4",
        q: "A locação da obra, serviço preliminar executado com gabarito, consiste em:",
        options: [
          "transferir para o terreno, com instrumentos topográficos, os eixos e as posições definidos no projeto",
          "calcular o custo unitário dos serviços da obra",
          "escolher o tipo de fundação mais econômico",
          "alugar equipamentos para a execução da estrutura",
          "executar o aterro compactado de todo o terreno"
        ],
        answer: 0,
        hint: "É levar o projeto do papel para o chão.",
        exp: "Locar é marcar no terreno eixos, alinhamentos e cotas do projeto, geralmente com gabarito de tábuas e apoio de instrumentos topográficos.",
        src: "autoral"
      },
      {
        id: "constr-canteiro-fundacoes-5",
        q: "Na NR-18 vigente (indústria da construção), o antigo PCMAT foi substituído pelo programa:",
        options: [
          "PCMSO",
          "PCA",
          "LTCAT",
          "PPP",
          "PGR – Programa de Gerenciamento de Riscos"
        ],
        answer: 4,
        hint: "A sigla começa com a ideia de gerenciar riscos.",
        exp: "A reformulação da NR-18 passou a exigir o PGR no canteiro, extinguindo o PCMAT como documento próprio.",
        src: "autoral"
      }
    ]
  },
  {
    id: "constr-concreto-argamassas",
    name: "Concreto e argamassas",
    topic: "NBR 6118, NBR 7211, NBR 14081",
    resumo: "Concreto = cimento + areia (agregado miúdo) + brita (graúdo) + água, com ou sem aditivos. Traço 1:2:3 = cimento:areia:brita. O fck é a resistência característica à compressão, em geral aos 28 dias. Quanto maior a relação água/cimento, menor a resistência e a durabilidade. O slump test mede a consistência. A cura úmida evita fissuras de retração. Argamassa de revestimento: chapisco (aderência), emboço e reboco; a cal dá plasticidade e retenção de água. Argamassa colante: AC-I, AC-II e AC-III.",
    questions: [
      {
        id: "constr-concreto-argamassas-1",
        q: "Entre as fórmulas mais populares do concreto, temos o concreto magro (1:4:8), utilizado em contrapisos; e o concreto simples (1:3:4), utilizado em calçadas. A sequência de números apresentada no excerto indica, respectivamente:",
        options: [
          "Pedra, areia e cimento.",
          "Areia, cimento e pedra.",
          "Cimento, areia e cal.",
          "Cimento, areia e água.",
          "Cimento, areia e pedra."
        ],
        answer: 4,
        hint: "O primeiro número é sempre o aglomerante.",
        exp: "O traço do concreto é expresso em cimento : areia : pedra (brita), nessa ordem.",
        src: "FURB 2023, questão 11"
      },
      {
        id: "constr-concreto-argamassas-2",
        q: "Assinale a alternativa que apresenta um cuidado executivo a ser tomado durante a execução de obras em concreto armado:",
        options: [
          "Incorporar gesso hidráulico ao concreto para aumentar a sua resistência às cargas.",
          "Deixar um cobrimento nominal entre a armadura e a fôrma de, no mínimo, 15 mm em pilares.",
          "Realizar a cura do concreto com água durante os dois primeiros dias após a concretagem.",
          "Utilizar a maior quantidade de água possível no traço de concreto para, com isso, aumentar a sua resistência.",
          "Molhar as fôrmas de madeira antes da concretagem para evitar que o concreto perca água em excesso para as fôrmas."
        ],
        answer: 4,
        hint: "Madeira seca funciona como esponja.",
        exp: "Fôrmas de madeira secas absorvem a água do concreto; molhá-las preserva a água necessária à hidratação. As demais opções são erradas: mais água reduz a resistência, o cobrimento de pilares é de pelo menos 25 mm (CAA I) e a cura dura vários dias.",
        src: "FURB Blumenau 2021, questão 50"
      },
      {
        id: "constr-concreto-argamassas-3",
        q: "Mantidos os demais fatores, o aumento da relação água/cimento do concreto provoca:",
        options: [
          "aumento da resistência e da durabilidade",
          "aumento do módulo de elasticidade",
          "redução da porosidade da pasta",
          "redução da resistência e da durabilidade",
          "ganho de resistência inicial sem efeitos a longo prazo"
        ],
        answer: 3,
        hint: "Água em excesso deixa vazios quando evapora.",
        exp: "Pela lei de Abrams, quanto maior a relação água/cimento, maior a porosidade e menores a resistência e a durabilidade do concreto.",
        src: "autoral"
      },
      {
        id: "constr-concreto-argamassas-4",
        q: "O ensaio de abatimento do tronco de cone (slump test) é utilizado para avaliar:",
        options: [
          "a consistência do concreto fresco",
          "a resistência à compressão aos 28 dias",
          "o teor de cloretos do concreto endurecido",
          "o módulo de elasticidade do concreto",
          "o tempo de pega do cimento"
        ],
        answer: 0,
        hint: "Ensaio feito com o concreto ainda fresco, na obra.",
        exp: "O slump test mede a consistência (trabalhabilidade) do concreto fresco pelo abatimento do tronco de cone moldado.",
        src: "autoral"
      },
      {
        id: "constr-concreto-argamassas-5",
        q: "No projeto de estruturas de concreto, a sigla fck indica:",
        options: [
          "a resistência de escoamento do aço da armadura",
          "o módulo de elasticidade do concreto",
          "a resistência característica do concreto à compressão, em geral aos 28 dias",
          "a resistência média do concreto à tração",
          "o fator de segurança aplicado às cargas"
        ],
        answer: 2,
        hint: "O 'c' da sigla é de concreto e o 'k' de característica.",
        exp: "fck é a resistência característica do concreto à compressão, determinada em corpos de prova, normalmente aos 28 dias. A resistência de escoamento do aço é fyk.",
        src: "autoral"
      },
      {
        id: "constr-concreto-argamassas-6",
        q: "O cimento Portland CP V-ARI caracteriza-se por:",
        options: [
          "baixo calor de hidratação e ganho lento de resistência, indicado para peças massivas",
          "alta resistência inicial, o que permite desforma e uso mais rápidos",
          "grande teor de pozolana, indicado para ambientes agressivos",
          "uso exclusivo em argamassa de assentamento, nunca em concreto",
          "cor branca e uso exclusivo em acabamentos"
        ],
        answer: 1,
        hint: "ARI quer dizer alta resistência inicial.",
        exp: "O CP V-ARI desenvolve resistência elevada nos primeiros dias, sendo comum em pré-moldados e onde se deseja desforma rápida.",
        src: "autoral"
      },
      {
        id: "constr-concreto-argamassas-7",
        q: "Conforme a NBR 7211, o agregado miúdo é aquele cujos grãos passam pela peneira de abertura:",
        options: [
          "2,36 mm",
          "4,75 mm",
          "9,5 mm",
          "19 mm",
          "25 mm"
        ],
        answer: 1,
        hint: "É o limite entre areia e brita.",
        exp: "Agregado miúdo passa na peneira de 4,75 mm e fica retido na de 150 micrometros; o graúdo fica retido na de 4,75 mm.",
        src: "autoral"
      },
      {
        id: "constr-concreto-argamassas-8",
        q: "Na execução de revestimento de parede em argamassa, a camada de chapisco tem como principal função:",
        options: [
          "regularizar a superfície, eliminando todas as irregularidades",
          "servir de acabamento final liso para receber pintura",
          "impermeabilizar a parede contra a umidade ascendente",
          "criar uma superfície rugosa que melhora a aderência das camadas seguintes",
          "isolar termicamente a parede"
        ],
        answer: 3,
        hint: "É a camada áspera e fina de cimento e areia grossa.",
        exp: "O chapisco é uma camada de preparo da base que cria rugosidade e melhora a aderência do emboço ou da massa única.",
        src: "autoral"
      },
      {
        id: "constr-concreto-argamassas-9",
        q: "Para o assentamento de porcelanato em fachada, a argamassa colante normalmente indicada é a:",
        options: [
          "AC-I, própria para ambientes internos com cargas leves",
          "argamassa de emboço de cal e areia, sem aditivos",
          "AC-III, de alta resistência de aderência",
          "AC-I, desde que se aumente a espessura da camada",
          "argamassa de chapisco rolado"
        ],
        answer: 2,
        hint: "Quanto mais exigente o uso, maior o algarismo romano.",
        exp: "Pela NBR 14081, a AC-III tem alta resistência de aderência e é indicada para fachadas, porcelanatos e peças de grande formato.",
        src: "autoral"
      },
      {
        id: "constr-concreto-argamassas-10",
        q: "Sobre a cura do concreto, é correto afirmar que:",
        options: [
          "consiste em manter o concreto úmido e protegido nos primeiros dias, em geral por pelo menos 7 dias, para evitar perda precoce de água e fissuras",
          "deve ser feita a seco, para que o concreto endureça mais rápido",
          "é dispensável quando o traço tem muita água",
          "só é necessária em peças de grande volume",
          "deve ser interrompida após 24 horas, para não reduzir a resistência"
        ],
        answer: 0,
        hint: "Pense no que a água perdida cedo causa na superfície.",
        exp: "A cura mantém a umidade necessária à hidratação do cimento e reduz a retração; a boa prática recomenda ao menos 7 dias de cura úmida.",
        src: "autoral"
      }
    ]
  },
  {
    id: "constr-estruturas",
    name: "Estruturas: concreto, aço e madeira",
    topic: "NBR 6118, NBR 7480, NBR 8800, NBR 7190",
    resumo: "Concreto resiste bem à compressão e o aço à tração; juntos formam o concreto armado (NBR 6118 projeto, NBR 14931 execução). A armadura principal vai onde há tração: face inferior em vigas biapoiadas e face superior em balanços. Aços: CA-25 e CA-50 (barras) e CA-60 (fios). O cobrimento mínimo cresce com a agressividade ambiental (vigas e pilares: 25, 30, 40 e 50 mm para CAA I a IV). Estrutura de aço: NBR 8800; exige proteção contra corrosão e fogo. Madeira: NBR 7190; é anisotrópica e mais resistente na direção paralela às fibras.",
    questions: [
      {
        id: "constr-estruturas-1",
        q: "O sistema construtivo em concreto armado é muito utilizado no Brasil. Logo, sobre este sistema assinale a alternativa CORRETA:",
        options: [
          "Após a concretagem, deve-se se realizar a cura a seco do concreto.",
          "Para se executar lajes de concreto armado, deve-se realizar o escoramento das fôrmas.",
          "Os pilares de concreto armado recebem cargas diretamente das fundações.",
          "A armadura em vigas de concreto tem como função principal resistir à compressão.",
          "Deve-se posicionar a armadura principal na metade inferior da espessura de uma marquise de concreto armado."
        ],
        answer: 1,
        hint: "A fôrma da laje precisa de apoio até o concreto ganhar resistência.",
        exp: "As lajes são escoradas até o concreto atingir resistência suficiente. A cura é úmida, o pilar transmite carga à fundação, a armadura das vigas resiste à tração e a marquise (balanço) tem armadura principal na face superior.",
        src: "FURB Blumenau 2021, questão 29"
      },
      {
        id: "constr-estruturas-2",
        q: "Em um balanço de concreto armado, como uma marquise, a armadura principal de flexão deve ser posicionada:",
        options: [
          "na face inferior da laje",
          "no centro da espessura, para equilibrar os esforços",
          "na face superior da laje, onde ocorrem as tensões de tração",
          "somente nos bordos livres",
          "na face inferior, apenas junto ao engaste"
        ],
        answer: 2,
        hint: "No balanço, a face de cima é a que alonga.",
        exp: "No balanço os momentos são negativos: a face superior é tracionada e deve receber a armadura principal, ao contrário de uma laje biapoiada.",
        src: "autoral"
      },
      {
        id: "constr-estruturas-3",
        q: "Conforme a NBR 7480, o aço CA-50 corresponde a:",
        options: [
          "barra com resistência característica de escoamento de 500 MPa",
          "fio com resistência característica de escoamento de 600 MPa",
          "barra com resistência característica de escoamento de 250 MPa",
          "aço de protensão com resistência de 50 MPa",
          "fio com resistência de 50 MPa"
        ],
        answer: 0,
        hint: "O número indica a resistência em kgf/mm², ou seja, 500 MPa.",
        exp: "CA-50 é aço para concreto armado, em barras, com fyk de 500 MPa. CA-25 também é barra e CA-60 é fio.",
        src: "autoral"
      },
      {
        id: "constr-estruturas-4",
        q: "Pela NBR 6118, o cobrimento nominal de vigas e pilares nas classes de agressividade ambiental CAA I e CAA II é, respectivamente:",
        options: [
          "20 mm e 25 mm",
          "15 mm e 20 mm",
          "30 mm e 40 mm",
          "35 mm e 40 mm",
          "25 mm e 30 mm"
        ],
        answer: 4,
        hint: "Para vigas e pilares, o cobrimento sobe de 5 em 5 mm nas duas primeiras classes.",
        exp: "Vigas e pilares: CAA I = 25 mm, CAA II = 30 mm, CAA III = 40 mm e CAA IV = 50 mm. Em lajes, os valores são 20, 25, 35 e 45 mm.",
        src: "autoral"
      },
      {
        id: "constr-estruturas-5",
        q: "A laje pré-moldada treliçada é composta por:",
        options: [
          "vigotas de concreto sem armadura, sem elementos de enchimento nem capa",
          "painéis de gesso e capa de argamassa",
          "blocos maciços de concreto sem capa",
          "vigotas com armadura treliçada, elementos de enchimento (EPS ou cerâmica) e capa de concreto",
          "perfis metálicos e telhas de fibrocimento"
        ],
        answer: 3,
        hint: "Há três componentes: vigota, enchimento e capa.",
        exp: "A laje treliçada reúne vigotas com armadura em treliça, elementos de enchimento que aliviam o peso e uma capa de concreto moldada no local.",
        src: "autoral"
      },
      {
        id: "constr-estruturas-6",
        q: "A laje cogumelo é aquela que:",
        options: [
          "se apoia em vigas em todo o contorno e tem forma de cúpula",
          "se apoia diretamente nos pilares, sem vigas, com engrossamentos (capitéis) sobre os pilares",
          "é formada por vigotas e blocos pré-fabricados",
          "é composta por fôrma de aço incorporada e concreto (steel deck)",
          "é formada por elementos alveolares protendidos"
        ],
        answer: 1,
        hint: "O capitel lembra o chapéu do cogumelo sobre o pilar.",
        exp: "Na laje cogumelo, as cargas vão direto aos pilares, sem vigas; os capitéis ajudam a resistir à punção. Sem os capitéis, tem-se a laje lisa.",
        src: "autoral"
      },
      {
        id: "constr-estruturas-7",
        q: "A NBR 8800 trata do projeto de:",
        options: [
          "estruturas de aço e de estruturas mistas de aço e concreto de edifícios",
          "estruturas de madeira",
          "estruturas de concreto",
          "fundações",
          "alvenaria estrutural cerâmica"
        ],
        answer: 0,
        hint: "A 8800 é a norma do aço.",
        exp: "A NBR 8800 fixa os requisitos para estruturas de aço e mistas de edifícios. Madeira: NBR 7190; concreto: NBR 6118; fundações: NBR 6122.",
        src: "autoral"
      },
      {
        id: "constr-estruturas-8",
        q: "O aço estrutural perde resistência e rigidez com a elevação da temperatura em um incêndio. A proteção passiva contra o fogo pode ser feita com:",
        options: [
          "galvanização a fogo, que dispensa qualquer outro tratamento",
          "pintura de fundo anticorrosiva comum, que garante resistência ao fogo",
          "tinta intumescente, argamassa projetada ou placas de proteção, que retardam o aquecimento do aço",
          "aumento do teor de carbono do aço na obra",
          "cobertura com lona plástica"
        ],
        answer: 2,
        hint: "A ideia é isolar o aço do calor.",
        exp: "Tintas intumescentes, argamassas projetadas, mantas e placas isolam termicamente o perfil. Galvanização e fundo anticorrosivo protegem contra corrosão, não contra o fogo.",
        src: "autoral"
      },
      {
        id: "constr-estruturas-9",
        q: "A madeira é um material anisotrópico. Em geral, sua resistência à compressão é maior na direção:",
        options: [
          "perpendicular às fibras",
          "radial, em qualquer espécie",
          "tangencial, em qualquer espécie",
          "a 90 graus em relação ao eixo da árvore",
          "paralela às fibras"
        ],
        answer: 4,
        hint: "Pense numa coluna de madeira: as fibras acompanham o eixo.",
        exp: "As propriedades mecânicas da madeira variam com a direção das fibras; a resistência é bem maior no sentido paralelo a elas do que no perpendicular.",
        src: "autoral"
      },
      {
        id: "constr-estruturas-10",
        q: "O sistema Light Steel Frame (LSF) é constituído, essencialmente, por:",
        options: [
          "blocos de concreto grauteados e armadura vertical",
          "painéis maciços de madeira laminada cruzada",
          "pilares e vigas de concreto armado moldados no local",
          "perfis de aço galvanizado formados a frio, fechados com placas (OSB, cimentícia, gesso acartonado) e isolamento em lã mineral",
          "perfis de aço laminado soldados em obra, sem fechamento"
        ],
        answer: 3,
        hint: "O nome já diz: aço leve em armação, com fechamento a seco.",
        exp: "O LSF usa perfis leves de aço galvanizado, conformados a frio, que formam painéis fechados a seco com placas e isolamento em lã de vidro ou de rocha.",
        src: "autoral"
      }
    ]
  },
  {
    id: "constr-alvenarias-coberturas",
    name: "Alvenarias, vedações e coberturas",
    topic: "Alvenaria estrutural, drywall e telhados",
    resumo: "Alvenaria de vedação só suporta o próprio peso; na alvenaria estrutural os blocos (concreto, cerâmicos ou sílico-calcários) suportam as cargas e dispensam pilares e vigas. Seus componentes são blocos, argamassa, graute (fluido, preenche os vazados) e armadura. Vergas (sobre o vão) e contravergas (sob a janela) evitam fissuras. Drywall: placa ST padrão, RU verde (umidade) e RF rosa (fogo). Telhado: tesoura, terça, caibro, ripa e telha; rufos e calhas conduzem a água. O amianto foi proibido no Brasil pelo STF em 2017.",
    questions: [
      {
        id: "constr-alvenarias-coberturas-1",
        q: "O sistema construtivo em que os blocos, geralmente de concreto, suportam as cargas da edificação e fazem o fechamento, dispensando pilares e vigas convencionais, é:",
        options: [
          "Steel frame.",
          "Wood frame.",
          "Alvenaria estrutural.",
          "Alvenaria de vedação com estrutura de concreto.",
          "Concreto pré-moldado."
        ],
        answer: 2,
        hint: "A própria parede é a estrutura.",
        exp: "Na alvenaria estrutural as paredes, de blocos, transmitem as cargas às fundações e também vedam os ambientes.",
        src: "autoral"
      },
      {
        id: "constr-alvenarias-coberturas-2",
        q: "A alvenaria estrutural constitui um sistema construtivo amplamente utilizado, no qual os elementos de vedação desempenham também função estrutural, dispensando pilares e vigas típicos das estruturas convencionais. Analise as afirmativas e registre V (verdadeira) ou F (falsa): (__) Os principais componentes são unidades (blocos), argamassa, graute e armadura, sendo o graute um material cimentício, pouco fluido e de elevada granulometria, com a função de assentar as unidades. (__) As unidades são as principais responsáveis pelas características resistentes da estrutura, sendo as mais utilizadas as de concreto, cerâmica e sílico-calcário. (__) As unidades podem ser maciças ou vazadas, consideradas maciças as que têm índice de vazios de até 25% da área total e vazadas as que excedem esse limite. (__) Entre as vantagens estão a racionalização do processo e a redução de desperdícios; como limitação, restringe alterações posteriores na configuração arquitetônica original. Assinale a sequência correta:",
        options: [
          "F − V − F − V.",
          "F − V − V − V.",
          "V − V − F − F.",
          "F − F − F − V.",
          "V − F − V − F."
        ],
        answer: 1,
        hint: "O graute não serve para assentar: ele preenche.",
        exp: "O graute é fluido e preenche vazados para solidarizar a armadura; o assentamento é feito pela argamassa. As demais afirmativas são verdadeiras.",
        src: "FURB Edital 001/2026, questão 33"
      },
      {
        id: "constr-alvenarias-coberturas-3",
        q: "A contraverga é uma peça de reforço executada:",
        options: [
          "acima do vão de portas, para suportar a laje",
          "em todo o perímetro do pavimento, substituindo a viga",
          "apenas em paredes externas, junto ao telhado",
          "abaixo do peitoril de janelas, para absorver tensões nos cantos do vão e reduzir fissuras",
          "sobre as terças, como apoio das ripas"
        ],
        answer: 3,
        hint: "Verga fica em cima; contraverga, embaixo.",
        exp: "A contraverga é posicionada sob o vão de janelas, com transpasse lateral, para evitar fissuras que partem dos cantos inferiores da abertura.",
        src: "autoral"
      },
      {
        id: "constr-alvenarias-coberturas-4",
        q: "O encunhamento da alvenaria de vedação consiste em:",
        options: [
          "preencher a junta entre a última fiada e a viga ou laje superior, depois que a alvenaria acomodou, fixando a parede à estrutura",
          "escorar a alvenaria durante a concretagem",
          "aplicar chapisco na face da parede",
          "executar a primeira fiada sobre a viga baldrame",
          "prender a parede ao pilar com ferros de espera"
        ],
        answer: 0,
        hint: "É o 'aperto' do topo da parede.",
        exp: "O encunhamento fecha o espaço entre o topo da alvenaria e a estrutura, com argamassa ou espuma, depois de a parede e a estrutura terem acomodado as deformações.",
        src: "autoral"
      },
      {
        id: "constr-alvenarias-coberturas-5",
        q: "Nas placas de gesso acartonado (drywall), a placa RU, de cor verde, é indicada para:",
        options: [
          "locais com risco de incêndio, como escadas de emergência",
          "uso externo, exposta diretamente à chuva",
          "áreas secas, por ser a mais econômica",
          "estruturas portantes de edifícios altos",
          "áreas sujeitas à umidade, como banheiros e cozinhas, sem contato direto e contínuo com a água"
        ],
        answer: 4,
        hint: "RU quer dizer resistente à umidade.",
        exp: "A placa ST é a padrão, a RU (verde) resiste à umidade e a RF (rosa) resiste ao fogo. Nenhuma delas se destina a contato direto e contínuo com a água.",
        src: "autoral"
      },
      {
        id: "constr-alvenarias-coberturas-6",
        q: "Em um telhado com estrutura de madeira, a sequência de apoio, da peça principal até a cobertura, é:",
        options: [
          "terça, tesoura, ripa, caibro e telha",
          "caibro, tesoura, terça, telha e ripa",
          "tesoura, terça, caibro, ripa e telha",
          "ripa, caibro, terça, tesoura e telha",
          "tesoura, caibro, terça, telha e ripa"
        ],
        answer: 2,
        hint: "A telha só toca na ripa.",
        exp: "A tesoura apoia as terças, que apoiam os caibros; sobre estes ficam as ripas, onde se assentam as telhas.",
        src: "autoral"
      },
      {
        id: "constr-alvenarias-coberturas-7",
        q: "O uso do amianto, antes comum em telhas de fibrocimento, foi vedado em todo o Brasil por decisão do:",
        options: [
          "Conselho Nacional do Meio Ambiente, em 2002",
          "Supremo Tribunal Federal, em 2017",
          "Congresso Nacional, em 1988",
          "Ministério da Fazenda, em 2010",
          "Conselho Federal de Engenharia, em 2015"
        ],
        answer: 1,
        hint: "A decisão veio do mais alto tribunal do país.",
        exp: "Em 2017, o STF declarou inconstitucional a permissão do uso do amianto crisotila; as telhas atuais usam fibras sintéticas.",
        src: "autoral"
      },
      {
        id: "constr-alvenarias-coberturas-8",
        q: "Em uma cobertura verde, a camada antirraiz tem a função de:",
        options: [
          "reter água para irrigação das plantas",
          "drenar o excesso de água até as calhas",
          "fornecer nutrientes às raízes",
          "impedir que as raízes danifiquem a impermeabilização e a laje",
          "filtrar partículas do substrato"
        ],
        answer: 3,
        hint: "O nome da camada já responde.",
        exp: "A camada antirraiz protege a impermeabilização. Acima dela vêm drenagem, filtro (geotêxtil), substrato e vegetação.",
        src: "autoral"
      },
      {
        id: "constr-alvenarias-coberturas-9",
        q: "Os rufos são peças, em geral metálicas, usadas em telhados para:",
        options: [
          "vedar o encontro do telhado com paredes ou platibandas, evitando infiltrações",
          "fixar as telhas ao ripamento",
          "reter folhas e detritos nas calhas",
          "apoiar as terças sobre as tesouras",
          "ventilar o ático"
        ],
        answer: 0,
        hint: "Pense no ponto onde o telhado encosta na parede.",
        exp: "O rufo é a peça que faz a vedação nos encontros do telhado com paredes, platibandas e chaminés.",
        src: "autoral"
      },
      {
        id: "constr-alvenarias-coberturas-10",
        q: "A inclinação mínima de um telhado deve ser definida:",
        options: [
          "apenas pela cor da telha",
          "pela largura do lote",
          "como 5% para qualquer tipo de telha",
          "pelo número de pavimentos da edificação",
          "conforme o tipo de telha e as recomendações do fabricante, considerando chuvas e ventos da região"
        ],
        answer: 4,
        hint: "Cada telha tem sua inclinação mínima.",
        exp: "A inclinação mínima varia com o tipo de telha (cerâmica, fibrocimento, metálica etc.) e é fornecida pelo fabricante, devendo ser conferida com as condições locais.",
        src: "autoral"
      }
    ]
  },
  {
    id: "constr-impermeab-acabamentos",
    name: "Impermeabilização e acabamentos",
    topic: "NBR 9575, NBR 9574 e revestimentos",
    resumo: "NBR 9575: seleção e projeto de impermeabilização; NBR 9574: execução. Locais sujeitos a fissuras pedem sistema flexível (manta asfáltica, membranas); sistemas rígidos (cristalizantes, argamassa polimérica) servem para estruturas sem movimentação. A impermeabilização sobe no mínimo 20 cm acima do piso acabado. Teste de estanqueidade com lâmina d'água por 72 horas. Porcelanato: absorção de água até 0,5%. PEI mede a abrasão de pisos esmaltados (0 a 5). Massa corrida PVA: só áreas internas secas; para áreas externas e úmidas, acrílica.",
    questions: [
      {
        id: "constr-impermeab-acabamentos-1",
        q: "A norma que trata da seleção e do projeto de impermeabilização de edificações é a:",
        options: [
          "NBR 9574",
          "NBR 9575",
          "NBR 15575",
          "NBR 5674",
          "NBR 13753"
        ],
        answer: 1,
        hint: "A de execução é a 9574; a de projeto, a seguinte.",
        exp: "A NBR 9575 trata da seleção e projeto de impermeabilização; a NBR 9574 trata da execução.",
        src: "autoral"
      },
      {
        id: "constr-impermeab-acabamentos-2",
        q: "Para uma laje de cobertura exposta a variações térmicas e sujeita a movimentações e fissuras, o sistema de impermeabilização mais indicado é:",
        options: [
          "o flexível, como manta asfáltica ou membrana de poliuretano ou acrílica, que acompanha a movimentação",
          "a argamassa cristalizante rígida, por não admitir movimentação",
          "apenas pintura comum",
          "argamassa de cimento e areia sem aditivos",
          "chapisco de cimento e areia grossa"
        ],
        answer: 0,
        hint: "Se a base mexe, o material precisa acompanhar.",
        exp: "Sistemas flexíveis absorvem a movimentação e a microfissuração da base; os rígidos só servem onde não há movimentação significativa.",
        src: "autoral"
      },
      {
        id: "constr-impermeab-acabamentos-3",
        q: "Nas áreas molhadas, a impermeabilização do piso deve subir pelas paredes, acima do piso acabado, no mínimo:",
        options: [
          "5 cm",
          "8 cm",
          "10 cm",
          "15 cm",
          "20 cm"
        ],
        answer: 4,
        hint: "Quanto maior a altura exigida, mais segura a vedação do rodapé.",
        exp: "Pelas NBR 9575 e 9574, o tratamento nos rodapés deve ultrapassar em pelo menos 20 cm o nível do piso acabado.",
        src: "autoral"
      },
      {
        id: "constr-impermeab-acabamentos-4",
        q: "O teste de estanqueidade da impermeabilização, com lâmina d'água, deve ser mantido por, no mínimo:",
        options: [
          "6 horas",
          "24 horas",
          "72 horas",
          "10 dias",
          "30 dias"
        ],
        answer: 2,
        hint: "Três dias completos.",
        exp: "A prova de estanqueidade é feita com lâmina d'água mantida por pelo menos 72 horas antes da proteção mecânica.",
        src: "autoral"
      },
      {
        id: "constr-impermeab-acabamentos-5",
        q: "O porcelanato é classificado como placa cerâmica de baixíssima absorção de água, que é de, no máximo:",
        options: [
          "10%",
          "6%",
          "3%",
          "0,5%",
          "zero, sempre"
        ],
        answer: 3,
        hint: "É um valor menor que 1%.",
        exp: "O porcelanato (grupo BIa) tem absorção de água de até 0,5%, o que o torna denso, resistente e pouco poroso.",
        src: "autoral"
      },
      {
        id: "constr-impermeab-acabamentos-6",
        q: "A classificação PEI de pisos cerâmicos esmaltados indica:",
        options: [
          "a resistência à abrasão superficial, em escala de 0 a 5",
          "a absorção de água do corpo cerâmico",
          "a resistência ao escorregamento",
          "a resistência a manchas",
          "a dilatação térmica do esmalte"
        ],
        answer: 0,
        hint: "Quanto maior o número, mais resistente ao tráfego de pessoas.",
        exp: "O PEI classifica a resistência da superfície esmaltada à abrasão, de 0 (sem tráfego) a 5 (tráfego intenso).",
        src: "autoral"
      },
      {
        id: "constr-impermeab-acabamentos-7",
        q: "Em revestimentos cerâmicos de fachada, as juntas de movimentação servem para:",
        options: [
          "aumentar a absorção de água do revestimento",
          "aliviar tensões de origem térmica e higroscópica, reduzindo fissuras e descolamentos",
          "dispensar o rejunte",
          "ventilar a parede",
          "eliminar a argamassa colante"
        ],
        answer: 1,
        hint: "A fachada dilata e contrai o tempo todo.",
        exp: "As juntas dividem o revestimento em painéis e absorvem a movimentação diferencial, evitando fissuras e destacamento das peças.",
        src: "autoral"
      },
      {
        id: "constr-impermeab-acabamentos-8",
        q: "Ao se romper, o vidro laminado:",
        options: [
          "fragmenta-se em pequenos pedaços arredondados e soltos",
          "desintegra-se por completo em pó",
          "é retido por uma tela de aço embutida",
          "é sempre mais frágil que o vidro comum",
          "mantém os fragmentos aderidos à película intermediária (PVB), reduzindo o risco de queda de cacos"
        ],
        answer: 4,
        hint: "O 'sanduíche' de vidro e película segura os cacos.",
        exp: "O vidro laminado tem película plástica entre as lâminas e mantém os fragmentos presos. A fragmentação em pedaços pequenos é típica do vidro temperado.",
        src: "autoral"
      },
      {
        id: "constr-impermeab-acabamentos-9",
        q: "A NBR 10821 trata de requisitos e ensaios de:",
        options: [
          "fundações superficiais",
          "instalações de gás",
          "esquadrias externas de edificações, como estanqueidade à água e permeabilidade ao ar",
          "revestimentos cerâmicos de piso",
          "pinturas internas"
        ],
        answer: 2,
        hint: "Janelas e portas voltadas para fora.",
        exp: "A NBR 10821 trata de esquadrias externas, com ensaios de estanqueidade à água, permeabilidade ao ar e resistência a cargas de vento.",
        src: "autoral"
      },
      {
        id: "constr-impermeab-acabamentos-10",
        q: "Sobre massa corrida e preparo de superfície para pintura, é correto afirmar que:",
        options: [
          "a massa PVA é indicada para áreas externas e molhadas",
          "a massa acrílica é só para áreas internas secas",
          "a massa corrida dispensa lixamento",
          "a massa PVA é indicada apenas para áreas internas secas; em áreas externas ou úmidas usa-se a massa acrílica",
          "selador e massa corrida são o mesmo produto"
        ],
        answer: 3,
        hint: "PVA não gosta de umidade.",
        exp: "A massa PVA tem baixa resistência à umidade e fica restrita a áreas internas secas; a acrílica serve a áreas externas e úmidas. A massa corrida exige lixamento antes da pintura.",
        src: "autoral"
      }
    ]
  },
  {
    id: "constr-patologias",
    name: "Patologias e manutenção",
    topic: "NBR 5674, NBR 14037 e NBR 16747",
    resumo: "Patologia estuda defeitos das construções e suas causas. Eflorescência: sais solúveis levados pela água e depositados na superfície. A corrosão da armadura expande o óxido e causa fissuras paralelas às barras e desplacamento do cobrimento. A carbonatação reduz o pH do concreto e despassiva o aço. A umidade ascensional vem do solo por capilaridade. Manutenção: NBR 5674 (gestão da manutenção) e NBR 14037 (manual de uso, operação e manutenção); inspeção predial: NBR 16747.",
    questions: [
      {
        id: "constr-patologias-1",
        q: "A eflorescência em paredes e pisos é:",
        options: [
          "mancha escura causada apenas por fungos",
          "fissura inclinada causada por recalque de fundação",
          "depósito esbranquiçado de sais solúveis, trazidos à superfície pela água que percola o material",
          "descolamento do revestimento cerâmico por falta de juntas",
          "oxidação do aço da armadura"
        ],
        answer: 2,
        hint: "Precisa de água e de sais; o resultado é um pó branco.",
        exp: "A água dissolve sais do material, migra até a superfície e, ao evaporar, deixa o depósito branco característico.",
        src: "autoral"
      },
      {
        id: "constr-patologias-2",
        q: "A corrosão da armadura do concreto armado costuma manifestar-se por:",
        options: [
          "fissuras paralelas às barras, manchas de ferrugem e desplacamento do cobrimento, pois os produtos da corrosão expandem",
          "retração do aço e afastamento do concreto, sem sinais externos",
          "aumento de resistência do cobrimento",
          "surgimento exclusivo de eflorescência branca",
          "contração do concreto, sem fissuras"
        ],
        answer: 0,
        hint: "O óxido ocupa mais volume que o aço original.",
        exp: "A ferrugem ocupa volume maior que o aço, gera tensões internas e provoca fissuras ao longo das barras, manchas e destacamento do concreto.",
        src: "autoral"
      },
      {
        id: "constr-patologias-3",
        q: "A carbonatação do concreto é um fenômeno que:",
        options: [
          "aumenta o pH e protege a armadura",
          "ocorre apenas em concreto submerso",
          "aumenta a resistência a cloretos",
          "só ocorre em concreto protendido",
          "reduz o pH do concreto de cobrimento, podendo despassivar a armadura e favorecer sua corrosão"
        ],
        answer: 4,
        hint: "O gás carbônico do ar entra em cena.",
        exp: "O CO2 reage com os compostos alcalinos do concreto e baixa o pH, destruindo a película que protege o aço e facilitando a corrosão.",
        src: "autoral"
      },
      {
        id: "constr-patologias-4",
        q: "Assinale a associação correta entre a norma e o seu tema:",
        options: [
          "NBR 5674 – seleção de impermeabilização; NBR 14037 – projeto de fundações",
          "NBR 5674 – gestão do sistema de manutenção de edificações; NBR 14037 – manual de uso, operação e manutenção",
          "NBR 5674 – desempenho de edificações; NBR 14037 – instalações de gás",
          "NBR 5674 – manual do proprietário; NBR 14037 – gestão da manutenção",
          "NBR 5674 – segurança contra incêndio; NBR 14037 – impermeabilização"
        ],
        answer: 1,
        hint: "Uma trata do sistema de gestão; a outra, do manual entregue ao usuário.",
        exp: "A NBR 5674 define os requisitos do sistema de gestão da manutenção; a NBR 14037 orienta a elaboração do manual de uso, operação e manutenção.",
        src: "autoral"
      },
      {
        id: "constr-patologias-5",
        q: "A umidade ascensional em paredes térreas tem origem:",
        options: [
          "em vazamento da cobertura",
          "na condensação interna do vapor",
          "na chuva batida sobre a fachada",
          "na água do solo, que sobe por capilaridade pelos materiais porosos quando não há barreira ou impermeabilização do baldrame",
          "em tubulação de gás"
        ],
        answer: 3,
        hint: "Vem de baixo para cima, como um pavio.",
        exp: "A água do solo sobe por capilaridade em alvenarias e pisos. A prevenção é a impermeabilização de baldrames e a barreira de umidade na base das paredes.",
        src: "autoral"
      }
    ]
  },
  {
    id: "constr-nbr15575",
    name: "Norma de desempenho NBR 15575",
    topic: "NBR 15575 (edificações habitacionais)",
    resumo: "A NBR 15575 define requisitos de desempenho para edificações habitacionais, em seis partes (1 requisitos gerais, 2 estruturas, 3 pisos, 4 vedações verticais, 5 coberturas, 6 hidrossanitários). As exigências são de segurança, habitabilidade e sustentabilidade. Há três níveis de desempenho: mínimo (obrigatório), intermediário e superior. Vida útil de projeto (VUP) mínima: estrutura 50 anos, vedação externa 40 anos, vedação interna 20 anos. A VUP não é prazo de garantia e só se cumpre com manutenção (NBR 5674) e manual (NBR 14037).",
    questions: [
      {
        id: "constr-nbr15575-1",
        q: "Segundo a Norma de Desempenho (NBR 15575), qual é a Vida Útil de Projeto (VUP) mínima da estrutura principal?",
        options: [
          "20 anos",
          "30 anos",
          "40 anos",
          "50 anos",
          "75 anos"
        ],
        answer: 3,
        hint: "Meio século para o sistema estrutural.",
        exp: "A VUP mínima do sistema estrutural é de 50 anos.",
        src: "autoral"
      },
      {
        id: "constr-nbr15575-2",
        q: "Qual é a Vida Útil de Projeto (VUP) mínima exigida para as vedações verticais externas na NBR 15575?",
        options: [
          "20 anos",
          "30 anos",
          "40 anos",
          "50 anos",
          "60 anos"
        ],
        answer: 2,
        hint: "Dez anos a menos que a estrutura principal.",
        exp: "As vedações verticais externas têm VUP mínima de 40 anos; as internas, 20 anos.",
        src: "autoral"
      },
      {
        id: "constr-nbr15575-3",
        q: "A NBR 15575 estabelece os níveis de desempenho mínimo, intermediário e superior. Deve ser atendido obrigatoriamente o nível:",
        options: [
          "mínimo",
          "intermediário",
          "superior",
          "intermediário ou superior, à escolha do usuário",
          "superior, nas edificações com mais de cinco pavimentos"
        ],
        answer: 0,
        hint: "Os outros dois níveis são opcionais.",
        exp: "O nível mínimo é obrigatório. Os níveis intermediário e superior são opcionais, aplicados quando o incorporador decide oferecer um desempenho acima do mínimo.",
        src: "autoral"
      },
      {
        id: "constr-nbr15575-4",
        q: "Na série NBR 15575, a parte dedicada aos sistemas de coberturas é a:",
        options: [
          "Parte 2",
          "Parte 3",
          "Parte 4",
          "Parte 6",
          "Parte 5"
        ],
        answer: 4,
        hint: "As partes seguem a ordem: gerais, estrutura, pisos, vedações, coberturas, hidrossanitários.",
        exp: "Partes: 1 requisitos gerais; 2 estruturas; 3 pisos; 4 vedações verticais; 5 coberturas; 6 sistemas hidrossanitários.",
        src: "autoral"
      },
      {
        id: "constr-nbr15575-5",
        q: "A vida útil de projeto (VUP) é:",
        options: [
          "o prazo de garantia legal concedido ao comprador",
          "o período estimado para o qual um sistema é projetado, a fim de atender aos requisitos de desempenho, considerando a manutenção prevista",
          "o tempo real, medido em obra, até a primeira falha",
          "o prazo de duração da obra",
          "o período em que o construtor responde por vícios aparentes"
        ],
        answer: 1,
        hint: "É uma estimativa feita no projeto, não um prazo contratual.",
        exp: "VUP é o período estimado de projeto para o sistema atender aos requisitos de desempenho, com manutenção prevista. Ela não se confunde com o prazo de garantia.",
        src: "autoral"
      },
      {
        id: "constr-nbr15575-6",
        q: "Segundo a NBR 15575, para que a vida útil de projeto seja alcançada, cabe ao usuário:",
        options: [
          "reformar a edificação a cada 5 anos, independentemente de necessidade",
          "nada, pois a responsabilidade é exclusivamente do construtor",
          "realizar a manutenção conforme a NBR 5674 e o manual de uso, operação e manutenção entregue",
          "substituir o sistema estrutural ao atingir metade da vida útil",
          "contratar apenas serviços sem projeto"
        ],
        answer: 2,
        hint: "Sem manutenção, a vida útil encurta.",
        exp: "A norma atribui ao usuário a manutenção da edificação conforme a NBR 5674 e as orientações do manual entregue pelo construtor ou incorporador.",
        src: "autoral"
      },
      {
        id: "constr-nbr15575-7",
        q: "Quanto ao escopo da NBR 15575, é correto afirmar que ela:",
        options: [
          "aplica-se somente a edificações de até dois pavimentos",
          "aplica-se a qualquer edificação, inclusive industrial",
          "aplica-se apenas à estrutura, e não aos demais sistemas",
          "trata de edificações habitacionais e não se aplica a obras já concluídas nem a edificações provisórias",
          "aplica-se apenas a edificações de alvenaria"
        ],
        answer: 3,
        hint: "O título da norma já restringe o tipo de uso.",
        exp: "A norma trata de desempenho de edificações habitacionais, de qualquer tipo construtivo, e não alcança obras já concluídas nem edificações provisórias.",
        src: "autoral"
      },
      {
        id: "constr-nbr15575-8",
        q: "As exigências dos usuários consideradas na NBR 15575 são organizadas em três grandes grupos:",
        options: [
          "segurança, habitabilidade e sustentabilidade",
          "custo, prazo e qualidade",
          "estrutura, vedação e cobertura",
          "projeto, execução e uso",
          "mínimo, intermediário e superior"
        ],
        answer: 0,
        hint: "Um dos grupos envolve a vida do usuário no dia a dia; outro, o meio ambiente e a durabilidade.",
        exp: "As exigências do usuário são agrupadas em segurança, habitabilidade e sustentabilidade. Mínimo, intermediário e superior são os níveis de desempenho.",
        src: "autoral"
      },
      {
        id: "constr-nbr15575-9",
        q: "Na NBR 15575, cabe ao construtor ou incorporador:",
        options: [
          "realizar, após a entrega, a manutenção rotineira de todas as unidades autônomas",
          "determinar sozinho os valores de VUP exigidos de cada material",
          "fabricar os componentes e fornecer os dados técnicos do produto",
          "substituir o usuário nas inspeções prediais",
          "entregar ao usuário o manual de uso, operação e manutenção da edificação"
        ],
        answer: 4,
        hint: "É o documento que orienta a manutenção do usuário.",
        exp: "O construtor ou incorporador deve entregar o manual de uso, operação e manutenção. Fabricantes, projetistas e usuários têm incumbências próprias.",
        src: "autoral"
      },
      {
        id: "constr-nbr15575-10",
        q: "A vida útil real (VU) de um sistema pode ficar abaixo da VUP quando:",
        options: [
          "o sistema recebe manutenção preventiva adequada",
          "a manutenção prevista é negligenciada ou o uso é inadequado",
          "a edificação atende ao nível superior de desempenho",
          "o manual está dentro do prazo de garantia",
          "a edificação é residencial"
        ],
        answer: 1,
        hint: "A VU depende de como a edificação é cuidada.",
        exp: "A VU é influenciada por manutenção e uso. Sem manutenção ou com uso inadequado, ela pode ser menor que a VUP prevista.",
        src: "autoral"
      }
    ]
  },
  {
    id: "constr-hidrossanitarias",
    name: "Água, esgoto e águas pluviais",
    topic: "NBR 5626, NBR 8160 e NBR 10844",
    resumo: "Água fria e quente (NBR 5626): ramal predial liga a rede pública ao alimentador; o barrilete sai do reservatório e alimenta as colunas; pressão estática máxima de 400 kPa e velocidade máxima de 3 m/s; água quente pede CPVC, PPR ou cobre. Esgoto (NBR 8160): desconectores com fecho hídrico mínimo de 50 mm, protegidos pela ventilação; ramal de descarga de banheira e chuveiro: 40 mm. Pluviais (NBR 10844): rede independente do esgoto; declividade mínima de 0,5% em calhas e lajes; caixas de areia a cada 20 m em trechos retos enterrados.",
    questions: [
      {
        id: "constr-hidrossanitarias-1",
        q: "A tubulação compreendida entre a rede pública de abastecimento de água e a extremidade a montante do alimentador predial ou da rede predial de distribuição é o:",
        options: [
          "Ramal predial.",
          "Desconector.",
          "Conector de entrada.",
          "Barrilete.",
          "Ramal."
        ],
        answer: 0,
        hint: "É o trecho que parte da rua até o limite do imóvel.",
        exp: "O ramal predial liga a rede pública ao alimentador predial ou à rede predial de distribuição. O barrilete, por sua vez, sai do reservatório.",
        src: "FURB Blumenau 2021, questão 49"
      },
      {
        id: "constr-hidrossanitarias-2",
        q: "O barrilete, em uma instalação predial de água fria, é:",
        options: [
          "a tubulação que liga a rede pública ao reservatório inferior",
          "o conjunto de torneiras de um pavimento",
          "a tubulação que se origina no reservatório e da qual derivam as colunas de distribuição",
          "a tubulação que conduz a água até o ponto de utilização",
          "o tubo que recebe o extravasor"
        ],
        answer: 2,
        hint: "Fica logo abaixo do reservatório superior.",
        exp: "Segundo a NBR 5626, o barrilete é a tubulação que se origina no reservatório e da qual derivam as colunas de distribuição.",
        src: "autoral"
      },
      {
        id: "constr-hidrossanitarias-3",
        q: "Pela NBR 5626, a pressão estática máxima em qualquer ponto da instalação predial de água é de:",
        options: [
          "100 kPa",
          "200 kPa",
          "300 kPa",
          "400 kPa",
          "600 kPa"
        ],
        answer: 3,
        hint: "Equivale a 40 metros de coluna d'água.",
        exp: "A pressão estática máxima admitida é de 400 kPa (40 m.c.a.). Acima disso, usam-se válvulas redutoras de pressão ou zonas de pressão.",
        src: "autoral"
      },
      {
        id: "constr-hidrossanitarias-4",
        q: "A NBR 5626 limita a velocidade da água nas tubulações prediais a:",
        options: [
          "1 m/s",
          "3 m/s",
          "5 m/s",
          "8 m/s",
          "10 m/s"
        ],
        answer: 1,
        hint: "Valor baixo, para evitar ruído e golpe de aríete.",
        exp: "A velocidade máxima de escoamento é de 3 m/s, para evitar ruídos, vibrações e sobrepressões.",
        src: "autoral"
      },
      {
        id: "constr-hidrossanitarias-5",
        q: "Para tubulações de água quente predial, entre os materiais indicados estão:",
        options: [
          "PVC soldável marrom de água fria",
          "PVC branco de esgoto",
          "ferro fundido de esgoto",
          "PEAD de irrigação",
          "CPVC, PPR ou cobre"
        ],
        answer: 4,
        hint: "O CPVC é o PVC clorado, que suporta temperaturas maiores.",
        exp: "CPVC, PPR e cobre resistem às temperaturas da água quente. O PVC comum de água fria não suporta essa condição de uso.",
        src: "autoral"
      },
      {
        id: "constr-hidrossanitarias-6",
        q: "Nas instalações de esgoto sanitário, o fecho hídrico mínimo dos desconectores (sifões e caixas sifonadas) é de:",
        options: [
          "50 mm",
          "25 mm",
          "10 mm",
          "100 mm",
          "150 mm"
        ],
        answer: 0,
        hint: "Cinco centímetros de água impedem o retorno de gases.",
        exp: "A NBR 8160 exige fecho hídrico mínimo de 50 mm nos desconectores, barrando a passagem dos gases do esgoto.",
        src: "autoral"
      },
      {
        id: "constr-hidrossanitarias-7",
        q: "Em instalações de esgoto sanitário, a ventilação tem como função principal:",
        options: [
          "aumentar a vazão de água nas tubulações",
          "receber as águas pluviais da cobertura",
          "proteger os fechos hídricos contra sifonagem e retropressão e permitir a saída dos gases",
          "armazenar gordura",
          "resfriar a tubulação"
        ],
        answer: 2,
        hint: "Mantém a pressão atmosférica na rede e preserva o 'selo de água'.",
        exp: "A ventilação equilibra a pressão na rede, evita que o fecho hídrico seja rompido por sifonagem ou retropressão e dá saída aos gases.",
        src: "autoral"
      },
      {
        id: "constr-hidrossanitarias-8",
        q: "Em uma instalação de esgoto, de uma banheira e de um chuveiro de residência, os diâmetros mínimos dos ramais de descarga devem ser respectivamente iguais a:",
        options: [
          "50 mm e 50 mm",
          "40 mm e 50 mm",
          "40 mm e 40 mm",
          "75 mm e 50 mm",
          "50 mm e 40 mm"
        ],
        answer: 2,
        hint: "Os dois aparelhos têm o mesmo diâmetro mínimo, o menor da tabela de ramais.",
        exp: "Pela NBR 8160, o ramal de descarga de banheira e o de chuveiro residencial têm diâmetro mínimo de 40 mm.",
        src: "FURB Blumenau 2021, questão 30"
      },
      {
        id: "constr-hidrossanitarias-9",
        q: "A NBR 10844:1989 estabelece critérios para o projeto das instalações prediais de águas pluviais. Analise as assertivas e registre V ou F: (__) A instalação predial de águas pluviais destina-se exclusivamente ao recolhimento e à condução das águas pluviais, não sendo admitidas, em nenhuma situação, interligações com outras instalações prediais. (__) Nas coberturas horizontais de lajes, as superfícies devem apresentar declividade mínima de 0,5%, e a drenagem deve ser feita por mais de uma saída, exceto nos casos em que não houver risco de obstrução. (__) Nas tubulações enterradas, devem ser previstas caixas de areia sempre que houver conexões com outras tubulações, mudanças de declividade, mudança de direção e, ainda, a cada trecho de 20 m em percursos retilíneos. (__) As calhas de beiral e de platibanda devem, sempre que possível, ser fixadas centralmente sob a extremidade da cobertura e o mais próximo desta, com inclinação uniforme mínima de 0,5%. Assinale a sequência correta:",
        options: [
          "V − V − V − V.",
          "V − V − F − F.",
          "V − F − V − F.",
          "F − F − F − F.",
          "F − V − F − V."
        ],
        answer: 0,
        hint: "Todas as afirmativas repetem o texto da norma.",
        exp: "As quatro afirmativas conferem com a NBR 10844: rede exclusiva de pluviais, declividade mínima de 0,5% em lajes e calhas, e caixas de areia a cada 20 m.",
        src: "FURB Edital 001/2026, questão 38"
      },
      {
        id: "constr-hidrossanitarias-10",
        q: "Na NBR 10844, o período de retorno de 25 anos é adotado para:",
        options: [
          "áreas pavimentadas onde empoçamentos podem ser tolerados",
          "qualquer área ajardinada",
          "coberturas e terraços comuns",
          "apenas condutores horizontais enterrados",
          "coberturas e áreas onde empoçamento ou extravasamento não podem ser tolerados"
        ],
        answer: 4,
        hint: "Quanto mais grave a falha, maior o período de retorno.",
        exp: "T = 1 ano para áreas pavimentadas com empoçamento tolerável; T = 5 anos para coberturas e terraços; T = 25 anos onde empoçamento ou extravasamento não podem ser tolerados.",
        src: "autoral"
      }
    ]
  },
  {
    id: "constr-eletrica-gas-elevadores-ar",
    name: "Elétrica, gás, elevadores e ar",
    topic: "NBR 5410, NBR 5419, gás, elevadores e climatização",
    resumo: "Baixa tensão (NBR 5410): até 1000 V em CA ou 1500 V em CC. DR de alta sensibilidade (até 30 mA) em banheiros, cozinhas e áreas externas. Condutor de proteção: verde ou verde-amarelo; neutro: azul-claro. DPS protege contra surtos; SPDA (NBR 5419) tem captação, descida e aterramento. Tomadas: NBR 14136. GLP é mais denso que o ar; GN é mais leve. Elevador sem casa de máquinas (MRL) tem a máquina na caixa. 1 TR = 12.000 BTU/h. PMOC (Lei 13.589/2018) é o plano de manutenção de climatização.",
    questions: [
      {
        id: "constr-eletrica-gas-elevadores-ar-1",
        q: "A NBR 5410 aplica-se às instalações elétricas de baixa tensão, ou seja, com tensão nominal de até:",
        options: [
          "220 V em corrente alternada",
          "500 V em corrente alternada",
          "1000 V em corrente alternada ou 1500 V em corrente contínua",
          "13,8 kV em corrente alternada",
          "69 kV em corrente alternada"
        ],
        answer: 2,
        hint: "O limite de baixa tensão é a casa do milhar.",
        exp: "A NBR 5410 abrange instalações com tensão nominal de até 1000 V em CA ou 1500 V em CC.",
        src: "autoral"
      },
      {
        id: "constr-eletrica-gas-elevadores-ar-2",
        q: "A NBR 5410 exige dispositivo diferencial-residual (DR) de alta sensibilidade, em circuitos de banheiros, cozinhas e áreas externas, com corrente diferencial-residual nominal de atuação de, no máximo:",
        options: [
          "30 mA",
          "100 mA",
          "300 mA",
          "500 mA",
          "1 A"
        ],
        answer: 0,
        hint: "É o limite de proteção contra choque em pessoas.",
        exp: "O DR de alta sensibilidade atua com corrente de até 30 mA e protege as pessoas contra choques elétricos em locais molhados.",
        src: "autoral"
      },
      {
        id: "constr-eletrica-gas-elevadores-ar-3",
        q: "Na NBR 5410, o condutor de proteção (terra) é identificado pela cor:",
        options: [
          "preta",
          "vermelha",
          "branca",
          "marrom",
          "verde ou verde-amarela"
        ],
        answer: 4,
        hint: "O neutro é azul-claro; o terra tem cor de gramado.",
        exp: "O condutor de proteção deve ser verde ou verde-amarelo; o neutro, azul-claro. As fases podem ter outras cores.",
        src: "autoral"
      },
      {
        id: "constr-eletrica-gas-elevadores-ar-4",
        q: "O dispositivo que protege a instalação elétrica contra sobretensões transitórias (surtos) é o:",
        options: [
          "DR",
          "DPS",
          "disjuntor termomagnético",
          "fusível de ação retardada",
          "contator"
        ],
        answer: 1,
        hint: "A sigla começa com 'dispositivo de proteção'.",
        exp: "O DPS (dispositivo de proteção contra surtos) desvia sobretensões transitórias. O DR protege contra choques e fuga de corrente; o disjuntor, contra sobrecarga e curto-circuito.",
        src: "autoral"
      },
      {
        id: "constr-eletrica-gas-elevadores-ar-5",
        q: "O padrão brasileiro de plugues e tomadas, de 10 A e 20 A, é definido pela NBR:",
        options: [
          "5410",
          "5419",
          "5626",
          "14136",
          "9077"
        ],
        answer: 3,
        hint: "É a norma do 'pino de três furos' brasileiro.",
        exp: "A NBR 14136 padroniza plugues e tomadas de uso doméstico e análogo, de 10 A e 20 A, em 250 V.",
        src: "autoral"
      },
      {
        id: "constr-eletrica-gas-elevadores-ar-6",
        q: "O GLP é mais denso que o ar. Por isso, em caso de vazamento, ele tende a:",
        options: [
          "acumular-se em pontos baixos, como ralos e rebaixos de piso",
          "subir e acumular-se no forro",
          "dissipar-se instantaneamente",
          "condensar-se na tubulação de ar-condicionado",
          "reagir com o concreto"
        ],
        answer: 0,
        hint: "Mais pesado que o ar, ele desce.",
        exp: "O GLP é mais pesado que o ar e se acumula em locais baixos; o gás natural é mais leve e tende a subir.",
        src: "autoral"
      },
      {
        id: "constr-eletrica-gas-elevadores-ar-7",
        q: "Segundo a NBR 5419, o sistema de proteção contra descargas atmosféricas (SPDA) é composto pelos subsistemas de:",
        options: [
          "medição, proteção e comando",
          "captação, descida e aterramento",
          "fornecimento, distribuição e utilização",
          "fase, neutro e terra",
          "quadro, disjuntor e tomada"
        ],
        answer: 1,
        hint: "O raio é captado, conduzido para baixo e dissipado no solo.",
        exp: "O SPDA externo é formado por captação, descida e aterramento, que capturam e escoam a corrente do raio com segurança.",
        src: "autoral"
      },
      {
        id: "constr-eletrica-gas-elevadores-ar-8",
        q: "Nos elevadores sem casa de máquinas (MRL), a máquina de tração é instalada:",
        options: [
          "em uma sala técnica no térreo",
          "na casa de bombas",
          "no interior da caixa de corrida do elevador",
          "no subsolo, fora da edificação",
          "sobre a cobertura, exposta ao tempo"
        ],
        answer: 2,
        hint: "MRL quer dizer Machine Room Less: sem sala de máquinas.",
        exp: "Nos elevadores MRL o equipamento fica dentro da própria caixa, dispensando a casa de máquinas.",
        src: "autoral"
      },
      {
        id: "constr-eletrica-gas-elevadores-ar-9",
        q: "Uma tonelada de refrigeração (TR) equivale, aproximadamente, a:",
        options: [
          "1.200 BTU/h",
          "6.000 BTU/h",
          "9.000 BTU/h",
          "12.000 BTU/h",
          "24.000 BTU/h"
        ],
        answer: 3,
        hint: "É o dobro dos clássicos 6.000 BTU/h.",
        exp: "1 TR equivale a 12.000 BTU/h, cerca de 3,5 kW de capacidade de refrigeração.",
        src: "autoral"
      },
      {
        id: "constr-eletrica-gas-elevadores-ar-10",
        q: "A Lei 13.589/2018 trata da manutenção de sistemas de climatização e exige o PMOC. Essa sigla significa:",
        options: [
          "Programa de Medição de Ocupação e Conforto",
          "Projeto de Montagem e Operação de Compressores",
          "Plano de Medição e Orçamento de Climatização",
          "Programa de Manutenção Obrigatória de Condensadores",
          "Plano de Manutenção, Operação e Controle dos sistemas de climatização"
        ],
        answer: 4,
        hint: "Três verbos: manter, operar e controlar.",
        exp: "O PMOC é o plano que organiza a manutenção, operação e controle dos sistemas de climatização, visando a qualidade do ar interior.",
        src: "autoral"
      }
    ]
  },
  {
    id: "constr-incendio",
    name: "Incêndio e saídas de emergência",
    topic: "NBR 9077 e normas de proteção contra incêndio",
    resumo: "NBR 9077: a saída de emergência compreende acessos, rotas horizontais, escadas ou rampas e descarga. A unidade de passagem é de 55 cm; a largura mínima geral é de 1,10 m (duas unidades). Degraus: 63 cm ≤ 2h + b ≤ 64 cm. Escada à prova de fumaça: enclausurada, com antecâmara. Elevador comum não é saída de emergência. Portas abrem no sentido da fuga. Extintores: A (sólidos), B (líquidos), C (elétrico), D (metais), K (óleos). Outras normas: 14432 (TRRF), 10897 (sprinklers), 13434 (sinalização), 10898 (iluminação de emergência). Em SC, o CBMSC regulamenta por instruções normativas.",
    questions: [
      {
        id: "constr-incendio-1",
        q: "Segundo a NBR 9077, uma saída de emergência é composta por:",
        options: [
          "somente escadas e elevadores",
          "hidrantes, extintores e alarmes",
          "apenas portas e corredores",
          "acessos, rotas de saída horizontais, escadas ou rampas e descarga",
          "casa de máquinas, barrilete e reservatório"
        ],
        answer: 3,
        hint: "É o caminho completo, da área ocupada até o exterior.",
        exp: "A saída de emergência compreende acessos ou rotas horizontais, escadas ou rampas entre pavimentos e a descarga para o logradouro.",
        src: "autoral"
      },
      {
        id: "constr-incendio-2",
        q: "Pela NBR 9077, em edificações em geral, a largura mínima das saídas de emergência, correspondente a duas unidades de passagem de 55 cm, é de:",
        options: [
          "1,10 m",
          "0,90 m",
          "0,80 m",
          "1,50 m",
          "1,20 m"
        ],
        answer: 0,
        hint: "Duas vezes 0,55 m.",
        exp: "A unidade de passagem é de 0,55 m; duas unidades resultam em 1,10 m, largura mínima geral das saídas de emergência.",
        src: "autoral"
      },
      {
        id: "constr-incendio-3",
        q: "Na NBR 9077, os degraus das escadas devem atender a 63 cm ≤ (2h + b) ≤ 64 cm, em que h é a altura (espelho) e b a largura (piso) do degrau. Com h = 17 cm, uma largura de piso adequada é:",
        options: [
          "20 cm",
          "25 cm",
          "29 cm",
          "35 cm",
          "40 cm"
        ],
        answer: 2,
        hint: "Faça 63 menos 2 vezes 17.",
        exp: "Com h = 17 cm, 2h = 34 cm; para 2h + b entre 63 e 64 cm, b deve estar entre 29 e 30 cm.",
        src: "autoral"
      },
      {
        id: "constr-incendio-4",
        q: "Na NBR 9077, a escada à prova de fumaça (PF) caracteriza-se por:",
        options: [
          "ser aberta e externa, sem paredes de fechamento",
          "ter portas comuns, sem fechamento automático",
          "ser compartilhada com os elevadores de passageiros",
          "ser helicoidal, de uso restrito a residências unifamiliares",
          "ser enclausurada, com acesso por antecâmara ventilada (ou sistema de pressurização), impedindo a entrada de fumaça"
        ],
        answer: 4,
        hint: "A antecâmara funciona como um filtro entre o corredor e a escada.",
        exp: "A escada PF é enclausurada por paredes corta-fogo e protegida por antecâmara ventilada ou pressurização, mantendo a rota livre de fumaça.",
        src: "autoral"
      },
      {
        id: "constr-incendio-5",
        q: "Quanto às classes de fogo para extintores, a classe C corresponde a incêndios em:",
        options: [
          "sólidos comuns, como madeira e papel",
          "equipamentos elétricos energizados",
          "líquidos inflamáveis",
          "metais pirofóricos",
          "óleos e gorduras de cozinha"
        ],
        answer: 1,
        hint: "A letra C vem de condutor, de eletricidade.",
        exp: "Classe A: sólidos; B: líquidos e gases inflamáveis; C: equipamentos elétricos energizados; D: metais pirofóricos; K: óleos e gorduras de cozinha.",
        src: "autoral"
      },
      {
        id: "constr-incendio-6",
        q: "Em caso de incêndio, o elevador comum de passageiros:",
        options: [
          "constitui a principal saída de emergência",
          "é computado na largura das saídas pela NBR 9077",
          "só deve ser usado por brigadistas",
          "não é considerado saída de emergência e não deve ser usado para a fuga",
          "substitui a escada em edificações altas"
        ],
        answer: 3,
        hint: "Há risco de o elevador parar com fumaça ou sem energia.",
        exp: "O elevador comum não integra as saídas de emergência. A fuga deve ser feita pelas escadas protegidas.",
        src: "autoral"
      },
      {
        id: "constr-incendio-7",
        q: "A NBR 14432 trata de:",
        options: [
          "exigências de resistência ao fogo de elementos construtivos das edificações (TRRF)",
          "saídas de emergência",
          "extintores portáteis",
          "hidrantes e mangotinhos",
          "sinalização de emergência"
        ],
        answer: 0,
        hint: "TRRF é o tempo requerido de resistência ao fogo.",
        exp: "A NBR 14432 define o tempo requerido de resistência ao fogo (TRRF) dos elementos estruturais e de compartimentação.",
        src: "autoral"
      },
      {
        id: "constr-incendio-8",
        q: "O sistema de chuveiros automáticos (sprinklers), regido pela NBR 10897, funciona de modo que:",
        options: [
          "só atua por acionamento manual de um brigadista",
          "sensores de gás liberam CO2 em todo o prédio",
          "elementos termossensíveis se rompem com o calor e descarregam água sobre a área do foco",
          "atua apenas em áreas externas",
          "emite alarme sonoro, sem descarga de água"
        ],
        answer: 2,
        hint: "Cada bico abre sozinho, pelo calor.",
        exp: "Nos sprinklers, uma ampola ou elo fusível se rompe com a temperatura e libera água sobre a área do foco.",
        src: "autoral"
      },
      {
        id: "constr-incendio-9",
        q: "As normas NBR 13434 e NBR 10898 tratam, respectivamente, de:",
        options: [
          "extintores e hidrantes",
          "saídas de emergência e brigada de incêndio",
          "detecção e alarme; resistência ao fogo",
          "SPDA e aterramento",
          "sinalização de segurança contra incêndio e pânico; sistema de iluminação de emergência"
        ],
        answer: 4,
        hint: "Uma indica o caminho com placas; a outra mantém a luz acesa.",
        exp: "A NBR 13434 trata da sinalização de segurança contra incêndio e pânico; a NBR 10898, do sistema de iluminação de emergência.",
        src: "autoral"
      },
      {
        id: "constr-incendio-10",
        q: "Nas rotas de saída de emergência, as portas devem, em regra, abrir:",
        options: [
          "contra o sentido de saída, para reter o fogo",
          "no sentido do fluxo de saída",
          "somente por chave, por segurança",
          "para qualquer lado, sem restrição",
          "somente para cima, como guilhotina"
        ],
        answer: 1,
        hint: "Pense numa multidão tentando sair às pressas.",
        exp: "As portas de rotas de saída devem abrir no sentido do trânsito de saída, evitando que a pressão das pessoas as mantenha fechadas.",
        src: "autoral"
      }
    ]
  },
  {
    id: "constr-provas-furb",
    name: "Provas reais da FURB",
    topic: "Questões de provas anteriores",
    resumo: "Questões reais de construção das provas FURB de Bombinhas 2024, Blumenau 2021 e Edital 005/2023. A banca cobra sistemas construtivos (alvenaria estrutural, light steel frame), regras do canteiro de obras (NR-18 e NR-24) e noções de saneamento.",
    questions: [
      {
        id: "constr-provas-furb-1",
        q: "Marque a alternativa que corresponde ao sistema construtivo em que os elementos estruturais, geralmente blocos de concreto, também servem de vedação. Ou seja, as próprias paredes suportam as cargas da edificação e fazem seu fechamento:",
        options: [
          "Steel frame.",
          "Alvenaria estrutural.",
          "Wood frame.",
          "Alvenaria convencional.",
          "Concreto pré-moldado."
        ],
        answer: 1,
        hint: "Paredes que fazem as duas funções: carregar e vedar.",
        exp: "Na alvenaria estrutural, as paredes (em geral de blocos de concreto ou cerâmicos) dispensam pilares e vigas e funcionam ao mesmo tempo como estrutura e vedação.",
        src: "FURB Bombinhas 2024, questão 34 (gabarito oficial)"
      },
      {
        id: "constr-provas-furb-2",
        q: "Analise as afirmações acerca das áreas de vivência em um canteiro de obras: I. Em canteiros de obras, deve existir um ambulatório quando se tratar de frentes de trabalho com 50 (cinquenta) ou mais trabalhadores. II. As instalações sanitárias em canteiros de obras devem ter paredes de material resistente e lavável, podendo ser de madeira. III. Os lavatórios em canteiros de obras devem ser individuais ou coletivos, tipo calha. Entre as afirmativas anteriores, quais estão CORRETAS?",
        options: [
          "Apenas II e III.",
          "Apenas I e III.",
          "Apenas I e II.",
          "I, II e III.",
          "Apenas III."
        ],
        answer: 1,
        hint: "Uma das três foi considerada incorreta pela banca: a que trata das paredes.",
        exp: "Gabarito da banca: I e III corretas (ambulatório com 50 ou mais trabalhadores; lavatórios individuais ou coletivos tipo calha). A banca considerou a afirmação II incorreta.",
        src: "FURB Blumenau 2021, questão 27 (gabarito oficial)"
      },
      {
        id: "constr-provas-furb-3",
        q: "O sistema construtivo em Light Steel Frame (LSF) tem crescido nos últimos anos no Brasil. Analise as afirmações: I. Na face de fora, paredes externas do LSF, costuma-se adotar uma camada de chapas OSB seguidas de uma camada de placa de gesso. II. A fundação do tipo radier não deve ser adotada em casas térreas de LSF devido às cargas altas que o sistema possui. III. O LSF tem uma velocidade de construção superior a métodos tradicionais como alvenaria e concreto. IV. Geralmente os isolamentos térmicos em paredes de LSF são executados com lãs de vidro ou rocha. Quais estão CORRETAS?",
        options: [
          "IV, apenas.",
          "I e II, apenas.",
          "II e III, apenas.",
          "III e IV, apenas.",
          "I, II, III e IV."
        ],
        answer: 3,
        hint: "O LSF é leve: o radier é adequado, e a obra é rápida e a seco.",
        exp: "III e IV são corretas: o LSF é industrializado e rápido, e o isolamento das paredes é feito com lã de vidro ou de rocha. II é falsa porque o sistema é leve e o radier é solução comum. I é falsa porque, na face externa, o OSB recebe membrana e placa cimentícia, e não placa de gesso.",
        src: "FURB Blumenau 2021, questão 43 (gabarito oficial)"
      },
      {
        id: "constr-provas-furb-4",
        q: "Sobre o sistema de saneamento residencial que possui, em sua composição, fossa séptica para tratamento de esgoto doméstico, analise as asserções: I. Em fossas sépticas, o período de detenção dos despejos não deve ser superior a 5 anos. PORQUE II. Acima deste período, torna-se impossível remover o lodo, independentemente da técnica adotada. A respeito das asserções I e II, assinale a alternativa CORRETA:",
        options: [
          "A asserção I é uma proposição verdadeira, e a II, falsa.",
          "As asserções I e II são proposições falsas.",
          "A asserção I é uma proposição falsa, e a II, verdadeira.",
          "As asserções I e II são proposições verdadeiras, e a II justifica a I.",
          "As asserções I e II são proposições verdadeiras, mas a II não justifica a I."
        ],
        answer: 1,
        hint: "Anos é a escala do lodo acumulado, não do tempo que o despejo fica na fossa.",
        exp: "Gabarito da banca: as duas asserções são falsas. O despejo permanece na fossa por horas ou dias; o intervalo de anos se refere à limpeza do lodo acumulado, e o lodo pode ser removido por limpeza periódica.",
        src: "FURB Blumenau 2021, questão 44 (gabarito oficial)"
      },
      {
        id: "constr-provas-furb-5",
        q: "Entre as alternativas a seguir, assinale a CORRETA no que se refere ao sistema construtivo em alvenaria estrutural:",
        options: [
          "Além dos blocos padrão, o sistema de alvenaria estrutural cerâmica possui blocos especiais como, por exemplo, canaletas U.",
          "As paredes em alvenaria estrutural têm função de vedação, apoiando-se na estrutura principal de concreto armado.",
          "Em alvenaria estrutural, os blocos utilizados devem ser de concreto e sílico-calcáreos.",
          "Os blocos de alvenaria estrutural possuem dimensões não padronizadas por norma.",
          "O sistema construtivo de alvenaria estrutural pode ser implantado em qualquer projeto arquitetônico sem necessitar de nenhuma alteração na modulação dos cômodos."
        ],
        answer: 0,
        hint: "Existem peças complementares ao bloco comum, como as canaletas.",
        exp: "A alvenaria estrutural trabalha com blocos padrão e blocos especiais (canaleta U, compensadores etc.). As demais alternativas erram: a parede é estrutural, os blocos podem ser cerâmicos também, as dimensões são normalizadas e o projeto exige modulação.",
        src: "FURB Blumenau 2021, questão 47 (gabarito oficial)"
      },
      {
        id: "constr-provas-furb-6",
        q: "Em relação à NR 24 sobre chuveiros, será exigido, para cada grupo de trabalhadores ou fração, 1 (um) chuveiro para cada: I. ______ trabalhadores, nas atividades laborais em que haja exposição e manuseio de material infectante, substâncias tóxicas, irritantes ou aerodispersóides que impregnem a pele e as roupas do trabalhador. II. ______ trabalhadores, nas atividades laborais em que haja contato com substâncias que provoquem deposição de poeiras que impregnem a pele e as roupas do trabalhador, que exijam esforço físico ou em que os trabalhadores sejam submetidos a condições ambientais de calor intenso. Assinale a alternativa que preenche corretamente as lacunas:",
        options: [
          "I = 15 e II = 25.",
          "I = 5 e II = 20.",
          "I = 5 e II = 10.",
          "I = 10 e II = 20.",
          "I = 15 e II = 30."
        ],
        answer: 3,
        hint: "A atividade mais insalubre (infectante, tóxica) tem proporção menor de trabalhadores por chuveiro.",
        exp: "Gabarito da banca: 1 chuveiro para cada 10 trabalhadores nas atividades com material infectante, tóxico ou irritante (I) e 1 para cada 20 nas demais atividades listadas (II).",
        src: "FURB Edital 005/2023, questão 12 (gabarito oficial)"
      }
    ]
  }
]);
