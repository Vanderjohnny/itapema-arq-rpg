RPG.add("projeto", [
  {
    id: "projeto-etapas",
    name: "Etapas do projeto de arquitetura",
    topic: "NBR 16636-2:2017 e NBR 6492:2021",
    resumo: "A sequência das etapas do projeto arquitetônico é: levantamento de dados (LV-ARQ), programa de necessidades (PN-ARQ), estudo de viabilidade (EV-ARQ), estudo preliminar (EP-ARQ), anteprojeto (AP-ARQ), projeto para licenciamentos ou legal (PL-ARQ) e projeto executivo (PE-ARQ). A NBR 6492:2021 ainda trata da documentação como construído (as built), última revisão do projeto executivo. O estudo preliminar é a concepção inicial e pode ter várias versões. O anteprojeto faz o pré-dimensionamento e subsidia a aprovação do cliente e dos órgãos oficiais. O projeto legal segue a legislação de cada local. O projeto executivo reúne tudo o que é necessário para construir.",
    questions: [
      {
        id: "projeto-etapas-1",
        q: "Qual etapa do projeto arquitetônico é a coleta de dados sobre terreno, vizinhança, legislação incidente e condições ambientais?",
        options: ["Programa de necessidades (PN-ARQ)", "Estudo preliminar (EP-ARQ)", "Levantamento de dados (LV-ARQ)", "Anteprojeto (AP-ARQ)", "Projeto executivo (PE-ARQ)"],
        answer: 2,
        hint: "É a etapa que abastece todas as demais com informação.",
        exp: "A NBR 6492:2021, item 5.1, define o levantamento como a coleta de dados sobre terreno, vizinhança, legislação incidente e condições ambientais locais.",
        src: "autoral"
      },
      {
        id: "projeto-etapas-2",
        q: "Assinale a sequência correta das etapas do projeto arquitetônico, da primeira para a última.",
        options: ["Levantamento, programa de necessidades, estudo de viabilidade, estudo preliminar, anteprojeto, projeto legal, projeto executivo", "Programa de necessidades, levantamento, estudo preliminar, estudo de viabilidade, projeto legal, anteprojeto, projeto executivo", "Levantamento, estudo preliminar, programa de necessidades, anteprojeto, estudo de viabilidade, projeto executivo, projeto legal", "Estudo de viabilidade, levantamento, programa de necessidades, anteprojeto, estudo preliminar, projeto executivo, projeto legal", "Levantamento, programa de necessidades, estudo preliminar, estudo de viabilidade, anteprojeto, projeto executivo, projeto legal"],
        answer: 0,
        hint: "Primeiro se conhece o lugar, depois se define o que construir, depois se testa a viabilidade.",
        exp: "A ordem das etapas na NBR 6492:2021 (itens 5.1 a 5.7) é LV, PN, EV, EP, AP, PL e PE.",
        src: "autoral"
      },
      {
        id: "projeto-etapas-3",
        q: "Organograma funcional e esquemas básicos de ambientes (área, dimensões, mobiliário) são documentos gráficos de qual etapa?",
        options: ["Levantamento de dados (LV-ARQ)", "Projeto executivo (PE-ARQ)", "Projeto legal (PL-ARQ)", "Documentação como construído", "Programa de necessidades (PN-ARQ)"],
        answer: 4,
        hint: "O organograma mostra a relação entre ambientes e fluxos pretendidos.",
        exp: "A NBR 6492:2021, item 5.2.1, indica organograma funcional e esquemas básicos como documentos gráficos do programa de necessidades.",
        src: "autoral"
      },
      {
        id: "projeto-etapas-4",
        q: "Estudos volumétricos por perspectivas ilustrativas e cortes esquemáticos de implantação subsidiam a decisão entre opções formais. Esses documentos pertencem a qual etapa?",
        options: ["Anteprojeto (AP-ARQ)", "Estudo de viabilidade (EV-ARQ)", "Projeto executivo (PE-ARQ)", "Levantamento de dados (LV-ARQ)", "Programa de necessidades (PN-ARQ)"],
        answer: 1,
        hint: "Serve para decidir entre opções antes de desenvolver o projeto.",
        exp: "Segundo a NBR 6492:2021, itens 5.3.1 e 5.3.2, o estudo de viabilidade embasa decisões sobre opções formais, com estudos volumétricos e cortes esquemáticos.",
        src: "autoral"
      },
      {
        id: "projeto-etapas-5",
        q: "Sobre o estudo preliminar arquitetônico (EP-ARQ), é INCORRETO afirmar que:",
        options: ["É a concepção inicial do projeto, com funções, usos, formas e dimensões dos ambientes.", "Pode apresentar várias versões, conforme acordado entre as partes.", "Pode ser acompanhado, opcionalmente, de memorial justificativo com o partido arquitetônico.", "É a etapa em que se detalham todos os componentes construtivos para a execução da obra.", "Inclui planta de implantação, plantas dos pavimentos, cortes e elevações."],
        answer: 3,
        hint: "Detalhamento completo pertence a outra etapa, bem mais adiante.",
        exp: "A NBR 6492:2021, item 5.4, descreve o EP como concepção inicial; o detalhamento para construir é do projeto executivo (item 5.7).",
        src: "autoral"
      },
      {
        id: "projeto-etapas-6",
        q: "Qual etapa faz o pré-dimensionamento dos elementos construtivos e as definições gerais dos projetos complementares, subsidiando a aprovação do cliente e dos órgãos oficiais?",
        options: ["Estudo preliminar (EP-ARQ)", "Anteprojeto (AP-ARQ)", "Estudo de viabilidade (EV-ARQ)", "Levantamento de dados (LV-ARQ)", "Documentação como construído"],
        answer: 1,
        hint: "Está entre o estudo preliminar e o projeto executivo.",
        exp: "A NBR 6492:2021, item 5.5.1, atribui ao anteprojeto o pré-dimensionamento e as definições gerais dos complementares.",
        src: "autoral"
      },
      {
        id: "projeto-etapas-7",
        q: "Os desenhos e textos exigidos por lei, enviados à prefeitura, ao corpo de bombeiros e a outros órgãos para análise e aprovação, constituem:",
        options: ["Estudo de viabilidade", "Anteprojeto de pré-execução", "Projeto básico", "Projeto executivo", "Projeto legal (para licenciamentos)"],
        answer: 4,
        hint: "A forma de representação varia conforme a legislação de cada local.",
        exp: "A NBR 6492:2021, item 5.6, diz que o projeto para licenciamentos tem representação variável por região e deve atender à legislação vigente.",
        src: "FURB 2023, questão 16 (gabarito oficial B, adaptada)"
      },
      {
        id: "projeto-etapas-8",
        q: "Em qual etapa é necessária a definição de referenciação única para as cotas de nível do projeto a ser executado?",
        options: ["Projeto executivo (PE-ARQ)", "Levantamento de dados (LV-ARQ)", "Estudo preliminar (EP-ARQ)", "Programa de necessidades (PN-ARQ)", "Estudo de viabilidade (EV-ARQ)"],
        answer: 0,
        hint: "É a etapa com todas as cotas necessárias para construir.",
        exp: "A NBR 6492:2021, item 5.7.2, exige referenciação única das cotas de nível no projeto executivo.",
        src: "autoral"
      },
      {
        id: "projeto-etapas-9",
        q: "A última revisão do projeto executivo, que registra todas as alterações feitas durante a obra e retrata a edificação acabada, é denominada:",
        options: ["Anteprojeto de pré-execução", "Projeto legal", "Estudo preliminar revisado", "Documentação como construído (as built)", "Memorial de viabilidade"],
        answer: 3,
        hint: "A palavra-chave é o que de fato foi construído.",
        exp: "A NBR 6492:2021, item 5.8, define a documentação como construído como a última revisão do projeto executivo, condizente com a obra acabada.",
        src: "autoral"
      },
      {
        id: "projeto-etapas-10",
        q: "Analise as afirmativas: I. O levantamento de dados inclui dados legislativos como recuos, taxa de ocupação e gabaritos. II. O programa de necessidades inclui planilha de ambientes, dimensões e áreas mínimas. III. O estudo de viabilidade ocorre depois do anteprojeto. É correto o que se afirma em:",
        options: ["I, apenas.", "II e III, apenas.", "I e II, apenas.", "I e III, apenas.", "I, II e III."],
        answer: 2,
        hint: "Confira a posição do estudo de viabilidade na sequência.",
        exp: "Itens 5.1, 5.2 e 5.3 da NBR 6492:2021: I e II são corretas; a viabilidade vem antes do estudo preliminar e do anteprojeto, o que torna a III falsa.",
        src: "autoral"
      }
    ]
  },
  {
    id: "projeto-documentos",
    name: "Documentos de cada etapa",
    topic: "NBR 6492:2021, seção 5",
    resumo: "Levantamento: plantas cadastrais, planialtimétrico com curvas de nível a cada metro e relatórios (dados ambientais, urbanísticos, legislativos, fotos). Anteprojeto: documentos escritos são memorial descritivo do projeto, memorial dos elementos e materiais e lista de pranchas. Projeto executivo: desenhos obrigatórios incluem plantas, coberturas, ambientes especiais (áreas molhadas e oficinas) e detalhes; perspectivas, maquetes, fotos e recursos audiovisuais são opcionais. Croqui é desenho livre, sem exigência de escala.",
    questions: [
      {
        id: "projeto-documentos-1",
        q: "Na planta do levantamento planialtimétrico do terreno, os pontos cotados e as curvas de nível são representados a cada:",
        options: ["Cinco centímetros", "Um metro", "Vinte centímetros", "Cinco metros", "Dez metros"],
        answer: 1,
        hint: "A curva de nível é desenhada a cada unidade inteira do sistema métrico.",
        exp: "A NBR 6492:2021, item 5.1.1 b, prevê pontos cotados e curvas de nível a cada metro na planta planialtimétrica.",
        src: "autoral"
      },
      {
        id: "projeto-documentos-2",
        q: "Segundo a NBR 6492, o tipo de dado que reúne temperaturas, pluviosidades, insolação, regime de ventos e marés, com as respectivas fontes, é:",
        options: ["Dados arquitetônicos", "Dados urbanísticos", "Registros fotográficos de terreno e vizinhança", "Dados ambientais locais", "Dados legislativos"],
        answer: 3,
        hint: "Pense no clima do lugar.",
        exp: "O item sobre documentos escritos do levantamento classifica temperatura, chuva, insolação, ventos e marés como dados ambientais locais.",
        src: "FURB Bombinhas 2024, questão 36 (gabarito oficial B, adaptada)"
      },
      {
        id: "projeto-documentos-3",
        q: "Quais são os documentos escritos do anteprojeto arquitetônico (AP-ARQ) segundo a NBR 6492:2021?",
        options: ["Planilhas orçamentárias e memorial quantitativo, apenas", "Memorial descritivo do projeto, memorial dos elementos e materiais e lista de pranchas e documentos", "Relatórios de sondagem e topografia, apenas", "Planta de situação e cortes gerais, apenas", "Maquetes e perspectivas, apenas"],
        answer: 1,
        hint: "São textos que descrevem o projeto, não desenhos.",
        exp: "O item 5.5.3 lista memorial descritivo do projeto, memorial descritivo dos elementos e materiais, e lista de pranchas e documentos.",
        src: "autoral"
      },
      {
        id: "projeto-documentos-4",
        q: "São documentos opcionais e complementares aos gráficos do projeto executivo arquitetônico, EXCETO:",
        options: ["Fotografias e montagens", "Recursos audiovisuais", "Maquetes construídas em escala ou eletrônicas", "Perspectivas de interiores ou exteriores", "Elevações de ambientes especiais (áreas molhadas e oficinas)"],
        answer: 4,
        hint: "Um deles aparece na lista de desenhos obrigatórios.",
        exp: "O item 5.7.3 e) torna obrigatórias plantas, cortes e elevações de ambientes especiais; os demais estão no item 5.7.4 como opcionais.",
        src: "FURB Blumenau 2021, questão 35 (gabarito oficial D, adaptada)"
      },
      {
        id: "projeto-documentos-5",
        q: "O desenho de caráter livre, que não exige precisão, escala ou dimensões exatas e serve para discutir o partido e esclarecer dúvidas no início do processo criativo, é o:",
        options: ["Croqui", "Detalhe construtivo", "Corte esquemático", "Planta de situação", "Elevação"],
        answer: 0,
        hint: "É o primeiro registro das ideias.",
        exp: "A NBR 6492:2021, item 4.1.2, define croquis como representações que não exigem precisão, escalas ou dimensões exatas.",
        src: "autoral"
      }
    ]
  },
  {
    id: "projeto-folhas-escalas",
    name: "Folhas, escalas e carimbo",
    topic: "NBR 6492:2021, NBR 10068 e NBR 8196",
    resumo: "Usam-se folhas da série A, com A0 como máximo e A4 como mínimo. A0 mede 841 x 1189 mm, A1 594 x 841, A2 420 x 594, A3 297 x 420 e A4 210 x 297. A margem esquerda é de 25 mm, para encadernação. Cópias são dobradas até o formato A4, com aba à esquerda e carimbo sempre visível. O carimbo fica no canto inferior direito e segue o formato A4. Escalas usuais da NBR 6492:2021: 1:1, 1:2, 1:5, 1:10, 1:20, 1:25, 1:50, 1:100, 1:200, 1:250, 1:500, 1:1000 e 1:2000. Escala = medida no desenho dividida pela medida real.",
    questions: [
      {
        id: "projeto-folhas-escalas-1",
        q: "A NBR 6492:2021 determina que os formatos de papel sejam da série A, com limites de:",
        options: ["A1 como máximo e A5 como mínimo", "A0 como máximo e A3 como mínimo", "A2 como máximo e A4 como mínimo", "A00 como máximo e A4 como mínimo", "A0 como máximo e A4 como mínimo"],
        answer: 4,
        hint: "O número menor indica a folha maior.",
        exp: "Item 4.3 da NBR 6492:2021: formatos da série A, A0 máximo e A4 mínimo, para evitar problemas de manuseio e arquivamento.",
        src: "autoral"
      },
      {
        id: "projeto-folhas-escalas-2",
        q: "As dimensões do formato A3 da série A são:",
        options: ["297 x 420 mm", "210 x 297 mm", "420 x 594 mm", "594 x 841 mm", "841 x 1189 mm"],
        answer: 0,
        hint: "Metade do A2 e o dobro do A4.",
        exp: "Série A: A4 = 210 x 297; A3 = 297 x 420; A2 = 420 x 594; A1 = 594 x 841; A0 = 841 x 1189 mm.",
        src: "autoral"
      },
      {
        id: "projeto-folhas-escalas-3",
        q: "Sobre o dobramento de cópias, a NBR 6492:2021 estabelece que:",
        options: ["Devem ser dobradas até o formato A3, com aba à direita e carimbo oculto.", "Devem ser enroladas, sem dobras, para não danificar o desenho.", "Devem ser dobradas até o formato A4, com aba à direita e carimbo na face interna.", "Devem ser dobradas até o formato A4, com aba lateral à esquerda e carimbo totalmente visível.", "Devem ser dobradas conforme o formato original, sem padrão."],
        answer: 3,
        hint: "A aba serve para fixar a folha em pastas.",
        exp: "Item 4.4: dobramento até A4, aba à esquerda para fixação em pastas e carimbo sempre totalmente visível.",
        src: "autoral"
      },
      {
        id: "projeto-folhas-escalas-4",
        q: "Segundo a NBR 6492:2021, o carimbo das folhas de desenho deve ser posicionado:",
        options: ["No canto superior esquerdo, com formato A3", "No centro da margem superior", "No canto inferior direito, com formato A4", "No canto inferior esquerdo, com formato A4", "No canto superior direito, com formato A5"],
        answer: 2,
        hint: "Fica visível após o dobramento.",
        exp: "Item 4.5: o carimbo fica no canto inferior direito e segue o formato A4.",
        src: "autoral"
      },
      {
        id: "projeto-folhas-escalas-5",
        q: "Segundo a NBR 6492:2021, devem constar no carimbo as informações a seguir, EXCETO:",
        options: ["Escala", "Local e data", "Planta-chave", "Indicação da revisão", "Responsável(is) técnico(s)"],
        answer: 2,
        hint: "Ela aparece perto do carimbo, mas acima dele.",
        exp: "O item 4.5.2 manda colocar planta-chave, escala gráfica, legenda e notas acima do carimbo; o item 4.5.1 lista o conteúdo mínimo do carimbo.",
        src: "autoral"
      },
      {
        id: "projeto-folhas-escalas-6",
        q: "Qual das escalas a seguir NÃO consta entre as escalas usuais da NBR 6492:2021?",
        options: ["1:75", "1:25", "1:50", "1:200", "1:500"],
        answer: 0,
        hint: "Observe a sequência 1:50, 1:100.",
        exp: "O item A.3.1 lista 1:1, 1:2, 1:5, 1:10, 1:20, 1:25, 1:50, 1:100, 1:200, 1:250, 1:500, 1:1000 e 1:2000; não inclui 1:75.",
        src: "autoral"
      },
      {
        id: "projeto-folhas-escalas-7",
        q: "Em um desenho na escala 1:50, um comprimento de 8 cm no papel corresponde, na realidade, a:",
        options: ["0,4 m", "0,16 m", "40 m", "8,0 m", "4,0 m"],
        answer: 4,
        hint: "Multiplique 8 cm por 50 e converta para metros.",
        exp: "8 cm x 50 = 400 cm = 4,0 m.",
        src: "autoral"
      },
      {
        id: "projeto-folhas-escalas-8",
        q: "Uma escala 5:1, segundo a NBR 8196, é classificada como:",
        options: ["Escala de redução", "Escala de ampliação", "Escala natural", "Escala gráfica", "Escala usual de implantação"],
        answer: 1,
        hint: "O primeiro número é maior que o segundo.",
        exp: "Na NBR 8196, escalas 1:1 são naturais, as com razão menor que 1 são de redução (1:50) e as maiores que 1 são de ampliação (5:1).",
        src: "autoral"
      },
      {
        id: "projeto-folhas-escalas-9",
        q: "A escala gráfica, representada ao lado do desenho, tem a vantagem de:",
        options: ["Dispensar o uso de cotas em qualquer fase", "Substituir o carimbo em plantas de pequeno porte", "Impedir a impressão em formatos diferentes do original", "Permanecer correta quando a cópia é ampliada ou reduzida", "Fixar a escala numérica em 1:100"],
        answer: 3,
        hint: "Ela muda de tamanho junto com o desenho.",
        exp: "Como a escala gráfica se redimensiona com a cópia, a medição continua válida; o item A.3.2 da NBR 6492:2021 trata de sua representação.",
        src: "autoral"
      },
      {
        id: "projeto-folhas-escalas-10",
        q: "Na folha de desenho, a margem esquerda deve ter largura de:",
        options: ["5 mm, igual às demais margens", "25 mm, para permitir a fixação das folhas em pastas", "10 mm, para todos os formatos", "15 mm, apenas no formato A4", "50 mm, para fixação em mural"],
        answer: 1,
        hint: "Serve para furar e encadernar.",
        exp: "A NBR 10068 prevê margem esquerda de 25 mm para fixação em pastas; as demais variam conforme o formato.",
        src: "autoral"
      }
    ]
  },
  {
    id: "projeto-linhas-cotas",
    name: "Linhas, plantas, cortes e cotas",
    topic: "NBR 6492:2021, Anexo A",
    resumo: "Planta de pavimento: plano secante horizontal, recomendado a 1,50 m (pode variar, com exceções informadas). Linhas: contínua extralarga e larga para contornos em corte (extralarga sem hachura, larga com hachura), contínua estreita para cotas e hachuras, tracejada estreita para arestas não visíveis. Larguras: extralarga, larga e estreita seguem a proporção 1, 1/2 e 1/4. Cotas: sistema métrico, mesma unidade no desenho; chamadas param 2 a 3 mm do objeto; em cortes só cotas verticais; vãos de portas e janelas são cotados acabados. N.A. considera revestimento; N.O. (osso) não considera. Eixos: números nos transversais e letras nos longitudinais; P1, J1 para esquadrias.",
    questions: [
      {
        id: "projeto-linhas-cotas-1",
        q: "Qual é a altura do plano secante horizontal recomendada pela NBR 6492:2021 para as plantas de edificação?",
        options: ["1,00 m, sem possibilidade de variação", "2,10 m, altura das portas", "1,50 m, podendo variar com as exceções claramente informadas", "0,50 m, altura das esquadrias baixas", "3,00 m, altura média do pé-direito"],
        answer: 2,
        hint: "Corta portas e janelas.",
        exp: "O item 4.1.2 recomenda 1,50 m, que pode variar por projeto para mostrar os elementos fundamentais, com exceções informadas.",
        src: "autoral"
      },
      {
        id: "projeto-linhas-cotas-2",
        q: "Qual linha é usada para os contornos visíveis de elementos em corte quando NÃO se utilizam hachuras?",
        options: ["Contínua estreita", "Tracejada estreita", "Contínua extralarga", "Traço e ponto estreita", "Contínua larga"],
        answer: 2,
        hint: "É a mais grossa da família.",
        exp: "Na Tabela A.1, a contínua extralarga traça contornos de elementos em corte quando não há hachuras; a larga é usada quando há hachuras.",
        src: "autoral"
      },
      {
        id: "projeto-linhas-cotas-3",
        q: "As arestas e contornos não visíveis são representados por linha:",
        options: ["Tracejada estreita", "Contínua extralarga", "Contínua larga", "Traço e ponto extralarga", "Contínua estreita com zigue-zague"],
        answer: 0,
        hint: "A linha é interrompida em segmentos curtos.",
        exp: "Tabela A.1 da NBR 6492:2021: tracejada estreita para arestas não visíveis.",
        src: "autoral"
      },
      {
        id: "projeto-linhas-cotas-4",
        q: "Linhas de cotas, linhas de chamada e hachuras são traçadas com linha:",
        options: ["Contínua extralarga", "Contínua larga", "Tracejada estreita", "Traço e dois pontos estreita", "Contínua estreita"],
        answer: 4,
        hint: "São linhas auxiliares, não de contorno.",
        exp: "Tabela A.1: linhas de cotas, de indicação de chamadas e hachuras usam contínua estreita.",
        src: "autoral"
      },
      {
        id: "projeto-linhas-cotas-5",
        q: "Em cada grupo de linhas da NBR 6492:2021, as larguras extralarga, larga e estreita seguem a proporção:",
        options: ["1, 1/3 e 1/9", "1, 1/2 e 1/4", "1, 2 e 4", "1, 1/2 e 1/8", "1, 3/4 e 1/2"],
        answer: 1,
        hint: "Cada tipo é a metade do anterior.",
        exp: "Item A.1.3: extralarga, larga e estreita seguem 1, 1/2 e 1/4; por exemplo, 1,00 mm, 0,50 mm e 0,25 mm.",
        src: "autoral"
      },
      {
        id: "projeto-linhas-cotas-6",
        q: "Sobre as cotas em desenhos de arquitetura, segundo a NBR 6492:2021, assinale a correta:",
        options: ["Nos cortes, devem ser marcadas somente as cotas horizontais.", "É recomendável duplicar as cotas para facilitar a leitura.", "Cada elemento do desenho pode usar uma unidade de medida diferente.", "Nos cortes, devem ser marcadas somente as cotas verticais.", "As linhas de cota devem ficar preferencialmente dentro do desenho."],
        answer: 3,
        hint: "Cortes mostram principalmente alturas.",
        exp: "Item A.5.1: nos cortes, só cotas verticais; linhas de cota preferencialmente fora do desenho; mesma unidade; evitar duplicação.",
        src: "autoral"
      },
      {
        id: "projeto-linhas-cotas-7",
        q: "As linhas de chamada das cotas devem parar a que distância do objeto dimensionado?",
        options: ["Encostadas no objeto", "De 2 mm a 3 mm", "De 10 mm a 15 mm", "De 25 mm", "De 0,5 mm"],
        answer: 1,
        hint: "Existe um pequeno afastamento.",
        exp: "O item A.5.1 b) da NBR 6492:2021 determina que as linhas de chamada parem a 2 mm a 3 mm do objeto.",
        src: "autoral"
      },
      {
        id: "projeto-linhas-cotas-8",
        q: "As cotas de portas e janelas em planta indicam:",
        options: ["Somente as dimensões das folhas das esquadrias", "Somente os vãos em osso, sem revestimento", "A altura do peitoril em relação ao teto", "A espessura do marco", "Os vãos acabados, prontos para receber as esquadrias"],
        answer: 4,
        hint: "A cota diz respeito à abertura na parede.",
        exp: "Item A.5.2: a cota é indicada nos vãos acabados prontos para receber as esquadrias.",
        src: "autoral"
      },
      {
        id: "projeto-linhas-cotas-9",
        q: "Sobre cotas de nível, a sigla N.O. significa:",
        options: ["Nível em osso, que não considera a espessura do revestimento", "Nível acabado, que considera o revestimento", "Nível ótimo da obra", "Nível de origem do terreno", "Nível oficial da prefeitura"],
        answer: 0,
        hint: "O oposto do nível acabado.",
        exp: "Itens 3.5 e 3.6: N.A. considera a espessura do revestimento; N.O. (em osso) não considera o revestimento e o seu substrato.",
        src: "autoral"
      },
      {
        id: "projeto-linhas-cotas-10",
        q: "Na marcação de eixos e na designação de elementos, a NBR 6492:2021 prescreve que:",
        options: ["Os eixos transversais usam letras, os longitudinais usam números, e portas e janelas são P1, P2 e J1, J2.", "Os eixos usam apenas números e as esquadrias são designadas por cores.", "Os eixos usam letras nos dois sentidos e as portas são designadas por J.", "Os eixos transversais usam números, os longitudinais usam letras, e portas e janelas são P1, P2 e J1, J2.", "Os eixos são dispensados e as esquadrias não recebem designação."],
        answer: 3,
        hint: "Números 1, 2, 3 de um lado; letras A, B, C do outro.",
        exp: "Itens A.6.1 e A.8.1: números nos eixos transversais, alfabeto nos longitudinais; P para portas e J para janelas.",
        src: "autoral"
      }
    ]
  },
  {
    id: "projeto-compatibilizacao-bim",
    name: "Compatibilização, BIM e CAD",
    topic: "Compatibilização, BIM e AutoCAD",
    resumo: "Compatibilização é a análise integrada dos projetos de várias disciplinas para eliminar interferências antes da obra. Em BIM, a detecção de conflitos (clash detection) cruza modelos; o formato aberto de troca é o IFC (Solibri, Navisworks e outros leem IFC). BIM 3D é o modelo geométrico, 4D inclui tempo e 5D inclui custo. LOD indica o nível de desenvolvimento do elemento. A Lei 14.133/2021, art. 19, §3º, prevê o BIM preferencialmente em obras e serviços de engenharia e arquitetura, quando adequado ao objeto. AutoCAD: Fillet arredonda cantos, Chamfer chanfra, Offset cria paralelas, Recover recupera arquivos danificados.",
    questions: [
      {
        id: "projeto-compatibilizacao-bim-1",
        q: "A compatibilização de projetos tem como objetivo principal:",
        options: ["Substituir o projeto executivo por um modelo único simplificado", "Reduzir o número de pranchas do projeto arquitetônico", "Dispensar a aprovação do projeto na prefeitura", "Apenas conferir o carimbo e a numeração das pranchas", "Identificar e resolver interferências entre os projetos das diversas disciplinas antes da execução"],
        answer: 4,
        hint: "Arquitetura, estrutura e instalações precisam caber no mesmo espaço.",
        exp: "A compatibilização sobrepõe arquitetura, estrutura e instalações para encontrar conflitos ainda no projeto, evitando retrabalho na obra.",
        src: "autoral"
      },
      {
        id: "projeto-compatibilizacao-bim-2",
        q: "Em BIM, a ferramenta que identifica automaticamente o cruzamento geométrico entre elementos de modelos de diferentes disciplinas é a:",
        options: ["Renderização fotorrealista", "Detecção de interferências (clash detection)", "Nuvem de pontos", "Planta-chave", "Escala gráfica"],
        answer: 1,
        hint: "Clash significa colisão.",
        exp: "A detecção de interferências cruza os modelos para apontar colisões, como um duto atravessando uma viga.",
        src: "autoral"
      },
      {
        id: "projeto-compatibilizacao-bim-3",
        q: "Na compatibilização com Revit, softwares como Solibri e Interference Check trabalham, na exportação, com qual extensão de arquivo?",
        options: [".RVT", ".RFA", ".RTE", ".IFC", ".RFT"],
        answer: 3,
        hint: "É o formato aberto de intercâmbio de modelos BIM.",
        exp: "IFC (Industry Foundation Classes) é o formato aberto de interoperabilidade BIM; os demais são formatos nativos do Revit (projeto, família, template).",
        src: "FURB 2023, questão 14 (gabarito oficial D, adaptada)"
      },
      {
        id: "projeto-compatibilizacao-bim-4",
        q: "Analise as assertivas sobre BIM: I. É o conjunto de tecnologias e processos que permite criar, utilizar e atualizar modelos digitais da construção de forma colaborativa. II. O modelo pode fornecer informações sobre quantidades de materiais, custos e prazos. III. Seu uso tende a elevar a confiabilidade dos projetos e do planejamento de obras. É correto o que se afirma em:",
        options: ["I, apenas.", "I, II e III.", "II, apenas.", "I e III, apenas.", "II e III, apenas."],
        answer: 1,
        hint: "BIM vai além do desenho 3D.",
        exp: "Todas as assertivas descrevem corretamente o BIM como processo colaborativo, rico em informação e que aumenta a confiabilidade de projetos e obras.",
        src: "FURB Bombinhas 2024, questão 33 (gabarito oficial E, adaptada)"
      },
      {
        id: "projeto-compatibilizacao-bim-5",
        q: "Na terminologia BIM, as dimensões 4D e 5D correspondem, respectivamente, a:",
        options: ["Custos e tempo", "Estrutura e instalações", "Acessibilidade e conforto", "Renderização e animação", "Tempo (planejamento) e custos"],
        answer: 4,
        hint: "O 3D é a geometria; as próximas camadas acrescentam informação.",
        exp: "BIM 4D associa o modelo ao cronograma (tempo) e BIM 5D associa quantitativos e custos.",
        src: "autoral"
      },
      {
        id: "projeto-compatibilizacao-bim-6",
        q: "A sigla LOD, no contexto BIM, refere-se ao:",
        options: ["Nível de desenvolvimento dos elementos do modelo", "Limite de ocupação do terreno", "Largura de linha de desenho", "Lista de ordem de documentos", "Local de origem dos dados"],
        answer: 0,
        hint: "Indica o quão detalhado e confiável é cada elemento.",
        exp: "LOD (Level of Development) define o grau de detalhamento e de confiabilidade das informações dos elementos do modelo.",
        src: "autoral"
      },
      {
        id: "projeto-compatibilizacao-bim-7",
        q: "A Lei n.º 14.133/2021 prevê, nas licitações de obras e serviços de engenharia e arquitetura, a adoção:",
        options: ["Obrigatória e em qualquer hipótese do BIM", "Proibida do BIM, por falta de previsão normativa", "Exclusiva de projetos em papel", "Preferencial do BIM, sempre que adequada ao objeto da licitação", "Facultativa apenas para obras acima de R$ 1 bilhão"],
        answer: 3,
        hint: "A lei usa a palavra preferencialmente.",
        exp: "O art. 19, §3º, da Lei 14.133/2021 determina que, sempre que adequada ao objeto, será preferencialmente adotada a Modelagem da Informação da Construção (BIM).",
        src: "autoral"
      },
      {
        id: "projeto-compatibilizacao-bim-8",
        q: "No AutoCAD, para arredondar os vértices de dois segmentos retos com um arco de raio definido, usa-se o comando:",
        options: ["Trim", "Chamfer", "Fillet", "Align", "Array"],
        answer: 2,
        hint: "Em português, concordância ou arredondamento.",
        exp: "Fillet cria arco de concordância entre dois objetos; Chamfer cria chanfro reto; Trim apara; Align alinha; Array replica.",
        src: "autoral (tema de edital 001/2026)"
      },
      {
        id: "projeto-compatibilizacao-bim-9",
        q: "O comando do AutoCAD utilizado para recuperar arquivos danificados é o:",
        options: ["Audit", "List", "Recover", "Purge", "Restore"],
        answer: 2,
        hint: "O nome indica a ação em inglês.",
        exp: "Recover abre e tenta reparar desenhos com erros; Audit verifica e corrige erros no desenho aberto; Purge remove definições não usadas.",
        src: "FURB 2023, questão 9 (gabarito oficial D, adaptada)"
      },
      {
        id: "projeto-compatibilizacao-bim-10",
        q: "No AutoCAD, para criar uma linha paralela a outra, a uma distância definida, como a espessura de uma parede, usa-se:",
        options: ["Offset", "Mirror", "Scale", "Explode", "Extend"],
        answer: 0,
        hint: "Em português, deslocamento paralelo.",
        exp: "Offset cria objetos paralelos ou concêntricos a uma distância; Mirror espelha; Scale altera tamanho; Explode decompõe; Extend prolonga.",
        src: "autoral"
      }
    ]
  },
  {
    id: "projeto-ergonomia",
    name: "Ergonomia, antropometria e layout",
    topic: "Ergonomia e distribuição do mobiliário",
    resumo: "Antropometria estuda as medidas do corpo humano; pode ser estática (corpo parado) ou dinâmica (alcances em movimento). Ergonomia adapta o trabalho, o espaço e os objetos ao ser humano. Dimensionamento por percentis: para alcances usa-se o menor usuário (percentil 5), pois quem alcança o menor, alcança os demais; para folgas, passagens e alturas livres usa-se o maior usuário (percentil 95). Cozinha: triângulo de trabalho entre geladeira, pia e fogão, com a pia ao centro. Programa residencial costuma ser setorizado em social, íntimo e serviço. Em layout, considera-se o giro das folhas de porta e a circulação.",
    questions: [
      {
        id: "projeto-ergonomia-1",
        q: "A antropometria é o ramo do conhecimento que estuda:",
        options: ["As cores e suas combinações no espaço", "As medidas do corpo humano", "A resistência dos materiais de construção", "A trajetória solar nos ambientes", "A hierarquia das etapas de projeto"],
        answer: 1,
        hint: "Antropo vem de humano.",
        exp: "A antropometria fornece as dimensões do corpo humano, base para dimensionar mobiliário e espaços.",
        src: "autoral"
      },
      {
        id: "projeto-ergonomia-2",
        q: "A ergonomia, aplicada ao projeto, busca principalmente:",
        options: ["Adaptar o ser humano ao mobiliário padronizado", "Reduzir o custo da obra, mesmo com perda de conforto", "Padronizar as cores dos ambientes", "Uniformizar o pé-direito de todos os pavimentos", "Adaptar espaços, mobiliário e tarefas às características do ser humano"],
        answer: 4,
        hint: "O projeto se ajusta à pessoa, não o contrário.",
        exp: "Ergonomia é a adaptação do trabalho e do ambiente às características psicofisiológicas das pessoas, para conforto, segurança e desempenho.",
        src: "autoral"
      },
      {
        id: "projeto-ergonomia-3",
        q: "Para definir a altura máxima de uma prateleira que deve ser alcançada pela maioria dos usuários, o projetista deve se basear no percentil:",
        options: ["5, referente aos usuários de menor alcance", "95, referente aos usuários de maior estatura", "50, desconsiderando os extremos", "100, referente ao maior usuário possível", "0, referente ao usuário mais leve"],
        answer: 0,
        hint: "Se o menor alcança, os maiores também alcançam.",
        exp: "Dimensões de alcance usam o limite inferior (percentil 5); folgas e alturas livres usam o limite superior (percentil 95).",
        src: "autoral"
      },
      {
        id: "projeto-ergonomia-4",
        q: "Para dimensionar a altura livre de uma passagem, de modo que a maioria dos usuários passe sem bater a cabeça, deve-se utilizar:",
        options: ["O percentil 5, relativo aos usuários mais baixos", "A média da população, sem margem", "A altura de uma criança", "O percentil 95, relativo aos usuários mais altos", "Somente a altura do projetista"],
        answer: 3,
        hint: "Se o mais alto passa, os demais também passam.",
        exp: "Para folgas e alturas livres, o dimensionamento acompanha o maior usuário (percentil 95).",
        src: "autoral"
      },
      {
        id: "projeto-ergonomia-5",
        q: "Na antropometria dinâmica, as medidas consideradas são:",
        options: ["As obtidas com o corpo em repouso, sem alcance", "As obtidas apenas em crianças", "As obtidas com o corpo em movimento, como alcances", "As obtidas somente com roupas de proteção", "As estimadas apenas por computação"],
        answer: 2,
        hint: "Pense na pessoa esticando o braço ao trabalhar.",
        exp: "A antropometria estática mede o corpo parado; a dinâmica mede alcances e movimentos associados às tarefas.",
        src: "autoral"
      },
      {
        id: "projeto-ergonomia-6",
        q: "Na setorização de uma residência, os ambientes costumam ser agrupados em setores:",
        options: ["Estrutural, hidráulico e elétrico", "Público, privado e urbano", "Social, íntimo e de serviço", "Frio, quente e morno", "Térreo, superior e cobertura"],
        answer: 2,
        hint: "Sala, dormitórios e cozinha pertencem a grupos diferentes.",
        exp: "A setorização funcional residencial organiza o programa em social (sala), íntimo (dormitórios) e serviço (cozinha, lavanderia).",
        src: "autoral"
      },
      {
        id: "projeto-ergonomia-7",
        q: "Os três elementos que formam o triângulo de trabalho de uma cozinha são:",
        options: ["Geladeira, pia e fogão", "Fogão, mesa e porta", "Pia, janela e despensa", "Geladeira, mesa e lava-louças", "Fogão, exaustor e armário"],
        answer: 0,
        hint: "Armazenar, lavar e cozinhar.",
        exp: "O triângulo de trabalho liga as áreas de armazenamento (geladeira), preparo e lavagem (pia) e cocção (fogão).",
        src: "autoral"
      },
      {
        id: "projeto-ergonomia-8",
        q: "Na sequência ergonômica de uma cozinha, a pia deve ficar:",
        options: ["Fora do triângulo de trabalho", "Isolada em outro ambiente", "Sempre ao lado da porta de entrada", "Em frente à geladeira, sem bancada", "Entre a geladeira e o fogão"],
        answer: 4,
        hint: "O fluxo é guardar, lavar e cozinhar.",
        exp: "A pia ao centro permite o fluxo armazenar, lavar e preparar, e cozinhar, com bancadas de apoio de cada lado.",
        src: "autoral"
      },
      {
        id: "projeto-ergonomia-9",
        q: "Ao distribuir o mobiliário em uma planta, o projetista deve verificar, em relação às portas de abrir:",
        options: ["Somente a cor da folha", "O espaço de giro da folha, para que não interfira em móveis nem em circulações", "Apenas a largura da parede", "Nada, pois o mobiliário é independente das esquadrias", "Somente a marca das ferragens"],
        answer: 1,
        hint: "A folha ocupa área ao abrir.",
        exp: "O raio de abertura da porta ocupa espaço no ambiente e deve ser considerado no layout para garantir uso e circulação.",
        src: "autoral"
      },
      {
        id: "projeto-ergonomia-10",
        q: "Em tarefas de trabalho de pé, a altura da superfície de trabalho deve considerar a natureza da atividade. Para trabalho que exige esforço pesado, a superfície deve ficar:",
        options: ["Acima da altura dos olhos", "Na altura do ombro", "À altura dos joelhos", "Abaixo da altura do cotovelo", "Em qualquer altura, pois não influi"],
        answer: 3,
        hint: "Facilita usar o peso do corpo.",
        exp: "Segundo a ergonomia clássica (Grandjean), trabalho pesado em pé pede superfície abaixo da altura do cotovelo; trabalho de precisão, ligeiramente acima.",
        src: "autoral"
      }
    ]
  },
  {
    id: "projeto-interiores",
    name: "Arquitetura de interiores",
    topic: "Cor e iluminação em interiores",
    resumo: "Cores-pigmento primárias (subtrativas): ciano, magenta e amarelo; cores-luz primárias (aditivas): vermelho, verde e azul (RGB). Cores complementares ficam opostas no círculo cromático. Cores claras ampliam visualmente o ambiente; cores escuras o reduzem. Iluminação de tarefa é focada na atividade (leitura, bancada). Temperatura de cor em Kelvin: valores baixos dão luz quente (amarelada) e valores altos, luz fria (azulada).",
    questions: [
      {
        id: "projeto-interiores-1",
        q: "As cores primárias do sistema subtrativo (pigmentos), usado em tintas e impressão, são:",
        options: ["Vermelho, verde e azul", "Vermelho, amarelo e verde", "Preto, branco e cinza", "Ciano, magenta e amarelo", "Laranja, violeta e verde"],
        answer: 3,
        hint: "O sistema RGB é o das telas, não o das tintas.",
        exp: "No sistema subtrativo (CMY), as primárias são ciano, magenta e amarelo; RGB é o sistema aditivo, da luz.",
        src: "autoral"
      },
      {
        id: "projeto-interiores-2",
        q: "Para ampliar visualmente um ambiente pequeno, a estratégia mais indicada para o uso de cores é:",
        options: ["Empregar cores escuras em todas as superfícies", "Empregar apenas cores saturadas e quentes", "Empregar cores claras nas paredes e no teto", "Pintar o teto de preto", "Evitar qualquer contraste"],
        answer: 2,
        hint: "Cores claras refletem mais luz.",
        exp: "Cores claras refletem mais luz e dão sensação de amplitude; cores escuras tendem a reduzir visualmente o espaço.",
        src: "autoral"
      },
      {
        id: "projeto-interiores-3",
        q: "A iluminação de tarefa (task lighting) é aquela que:",
        options: ["Ilumina toda a sala de modo homogêneo e suave", "Destaca apenas obras de arte e objetos decorativos", "Ilumina com foco uma atividade específica, como leitura ou trabalho em bancada", "É usada apenas na área externa", "Substitui a iluminação natural durante o dia"],
        answer: 2,
        hint: "A palavra tarefa indica a atividade.",
        exp: "Iluminação de tarefa concentra luz onde a atividade acontece; a geral cria o fundo e a de destaque valoriza objetos.",
        src: "autoral"
      },
      {
        id: "projeto-interiores-4",
        q: "No círculo cromático, duas cores complementares são aquelas que:",
        options: ["Estão em posições opostas, como azul e laranja", "Estão lado a lado", "São sempre tons do mesmo matiz", "São apenas o preto e o branco", "Têm a mesma saturação e brilho"],
        answer: 0,
        hint: "Geram o maior contraste entre matizes.",
        exp: "Cores complementares ocupam posições opostas no círculo e produzem forte contraste; as análogas ficam lado a lado.",
        src: "autoral"
      },
      {
        id: "projeto-interiores-5",
        q: "Na especificação de lâmpadas, a temperatura de cor de 2700 K indica luz:",
        options: ["Fria, de aspecto azulado", "Neutra, de aspecto branco puro", "Ultravioleta", "Sem coloração", "Quente, de aspecto amarelado"],
        answer: 4,
        hint: "Quanto menor o valor em Kelvin, mais quente a luz.",
        exp: "Temperaturas baixas (em torno de 2700 K) dão luz quente; valores altos (6500 K) dão luz fria e azulada.",
        src: "autoral"
      }
    ]
  },
  {
    id: "projeto-programacao-visual",
    name: "Programação visual e sinalização",
    topic: "Comunicação visual",
    resumo: "Gestalt: proximidade agrupa elementos próximos; semelhança agrupa elementos parecidos; figura-fundo separa o objeto do plano de fundo. Tipografia sem serifa é indicada para leitura à distância em sinalização. Pictograma é o símbolo gráfico simplificado que comunica por imagem. O contraste entre texto e fundo garante legibilidade. Manual de identidade visual define o uso da marca. CMYK é para impressão e RGB para telas. Imagem vetorial amplia sem perder qualidade; raster (bitmap) depende de pixels. Sinalização direcional orienta percursos, como setas.",
    questions: [
      {
        id: "projeto-programacao-visual-1",
        q: "Pela lei da proximidade da Gestalt, elementos visuais:",
        options: ["Próximos entre si tendem a ser percebidos como um grupo", "Iguais entre si são percebidos como separados", "Distantes tendem a se agrupar", "Coloridos desaparecem do campo visual", "Sempre formam uma linha reta"],
        answer: 0,
        hint: "Perto significa junto.",
        exp: "A lei da proximidade diz que elementos próximos são percebidos como um conjunto, o que é usado para organizar informação em placas e layouts.",
        src: "autoral"
      },
      {
        id: "projeto-programacao-visual-2",
        q: "Pela lei da semelhança da Gestalt, elementos de mesma cor, forma ou tamanho:",
        options: ["São sempre percebidos isoladamente", "Perdem a sua identidade visual", "Devem ser evitados em sinalização", "Formam obrigatoriamente um círculo", "Tendem a ser percebidos como pertencentes ao mesmo grupo"],
        answer: 4,
        hint: "Parecidos agrupam.",
        exp: "A semelhança agrupa elementos com atributos visuais comuns, como cor e forma.",
        src: "autoral"
      },
      {
        id: "projeto-programacao-visual-3",
        q: "A relação figura-fundo, em comunicação visual, refere-se à:",
        options: ["Troca de uma fonte por outra", "Distinção do elemento principal do plano de fundo", "Impressão em papel de gramatura alta", "Medida do carimbo de uma prancha", "Escolha do formato de arquivo da imagem"],
        answer: 1,
        hint: "Ver o que se destaca e o que serve de pano de fundo.",
        exp: "Figura é o elemento percebido em primeiro plano e fundo é o restante; o contraste entre ambos garante a leitura.",
        src: "autoral"
      },
      {
        id: "projeto-programacao-visual-4",
        q: "Para sinalização de leitura à distância, em geral recomenda-se uma tipografia:",
        options: ["Ornamentada e manuscrita, de traço fino", "Gótica decorativa", "Condensada em tamanho muito pequeno", "Sem serifa, legível e com bom espaçamento", "De caracteres sobrepostos"],
        answer: 3,
        hint: "Simplicidade favorece a leitura rápida.",
        exp: "Fontes sem serifa, de traço uniforme e espaçamento adequado melhoram a legibilidade em placas e sinalização.",
        src: "autoral"
      },
      {
        id: "projeto-programacao-visual-5",
        q: "O pictograma é:",
        options: ["Um mapa de topografia detalhado", "Um símbolo gráfico simplificado que comunica uma informação por imagem", "Um texto com mais de cem palavras", "Um tipo de fonte com serifa", "Uma planilha de áreas"],
        answer: 1,
        hint: "É o desenho do banheiro ou da escada na placa.",
        exp: "Pictogramas transmitem mensagens de forma universal e rápida, sem depender de idioma.",
        src: "autoral"
      },
      {
        id: "projeto-programacao-visual-6",
        q: "Para garantir a legibilidade de um texto em placa de sinalização, deve-se priorizar:",
        options: ["Cores próximas entre texto e fundo", "Fundo com texturas intensas", "Letras muito finas", "Textos longos em caixa-alta", "Contraste adequado entre texto e fundo"],
        answer: 4,
        hint: "A cor do texto precisa se destacar do fundo.",
        exp: "O contraste de luminosidade entre texto e fundo é essencial para a leitura, inclusive à distância ou com pouca luz.",
        src: "autoral"
      },
      {
        id: "projeto-programacao-visual-7",
        q: "O documento que define a aplicação correta da marca, com cores, tipografia e proporções, é o:",
        options: ["Manual de identidade visual", "Memorial descritivo da obra", "Quadro de acabamentos", "Programa de necessidades", "Alvará de funcionamento"],
        answer: 0,
        hint: "Garante a consistência da marca.",
        exp: "O manual de identidade visual padroniza o uso do logotipo, das cores e da tipografia da marca.",
        src: "autoral"
      },
      {
        id: "projeto-programacao-visual-8",
        q: "Para peças gráficas impressas e para telas, os modos de cor normalmente adotados são, respectivamente:",
        options: ["RGB e CMYK", "CMYK e CMYK", "RGB e RGB", "CMYK e RGB", "Pantone e preto e branco"],
        answer: 3,
        hint: "Tinta e luz usam sistemas diferentes.",
        exp: "A impressão utiliza CMYK (subtrativo) e telas utilizam RGB (aditivo).",
        src: "autoral"
      },
      {
        id: "projeto-programacao-visual-9",
        q: "Uma imagem vetorial, como um logotipo em SVG, tem a vantagem de:",
        options: ["Ser formada por pixels fixos", "Perder nitidez ao ser ampliada", "Poder ser ampliada sem perda de qualidade", "Ser indicada apenas para fotografias", "Ser sempre maior em tamanho de arquivo"],
        answer: 2,
        hint: "É baseada em curvas matemáticas.",
        exp: "Arquivos vetoriais descrevem formas por equações e escalam sem perda; imagens raster dependem de pixels.",
        src: "autoral"
      },
      {
        id: "projeto-programacao-visual-10",
        q: "As placas com setas que orientam o percurso das pessoas em um edifício integram a sinalização:",
        options: ["De emergência apenas", "De identificação de pessoas", "Direcional", "Regulamentar tributária", "Estrutural"],
        answer: 2,
        hint: "Indica a direção a seguir.",
        exp: "A sinalização direcional orienta deslocamentos com setas e informações de destino; a de identificação nomeia espaços.",
        src: "autoral"
      }
    ]
  },
  {
    id: "projeto-teoria-historia",
    name: "Teoria e história da arquitetura",
    topic: "Teoria, estilos e arquitetos",
    resumo: "Vitrúvio: firmeza (firmitas), utilidade (utilitas) e beleza (venustas). Ordens gregas: dórica, jônica e coríntia. Gótico: arco ogival, arcobotante e vitrais. Renascimento: Brunelleschi e a cúpula de Santa Maria del Fiore. Escola de Chicago: Sullivan, a forma segue a função. Bauhaus, fundada por Gropius em 1919. Le Corbusier: pilotis, planta livre, fachada livre, janela em fita e terraço-jardim. Mies van der Rohe: menos é mais. Brasil: Lúcio Costa (Plano Piloto de Brasília), Niemeyer, Burle Marx e Lina Bo Bardi (MASP).",
    questions: [
      {
        id: "projeto-teoria-historia-1",
        q: "A tríade vitruviana da arquitetura é formada por:",
        options: ["Forma, função e estrutura", "Luz, sombra e volume", "Simetria, escala e ritmo", "Firmeza, utilidade e beleza", "Economia, rapidez e conforto"],
        answer: 3,
        hint: "Firmitas, utilitas, venustas.",
        exp: "No tratado De Architectura, Vitrúvio define que a boa arquitetura une firmitas (firmeza), utilitas (utilidade) e venustas (beleza).",
        src: "autoral"
      },
      {
        id: "projeto-teoria-historia-2",
        q: "Entre as ordens clássicas gregas, a que se caracteriza pelo capitel decorado com folhas de acanto é a:",
        options: ["Dórica", "Coríntia", "Jônica", "Toscana", "Gótica"],
        answer: 1,
        hint: "É a mais ornamentada das três gregas.",
        exp: "A coríntia tem capitel com folhas de acanto; a dórica é simples; a jônica tem volutas.",
        src: "autoral"
      },
      {
        id: "projeto-teoria-historia-3",
        q: "Arco ogival, arcobotante e vitrais são elementos característicos da arquitetura:",
        options: ["Românica", "Barroca", "Neoclássica", "Moderna", "Gótica"],
        answer: 4,
        hint: "As catedrais de Notre-Dame e de Chartres.",
        exp: "O gótico utiliza arco ogival, abóbada de nervuras, arcobotantes e grandes vitrais para vencer vãos e elevar a luz.",
        src: "autoral"
      },
      {
        id: "projeto-teoria-historia-4",
        q: "A cúpula da catedral de Santa Maria del Fiore, em Florença, é obra do arquiteto:",
        options: ["Filippo Brunelleschi", "Andrea Palladio", "Francesco Borromini", "Antoni Gaudí", "Frank Lloyd Wright"],
        answer: 0,
        hint: "É um marco do Renascimento italiano.",
        exp: "Brunelleschi projetou a cúpula de Florença, concluída no século XV, símbolo do Renascimento.",
        src: "autoral"
      },
      {
        id: "projeto-teoria-historia-5",
        q: "A máxima \"a forma segue a função\" é associada ao arquiteto:",
        options: ["Antoni Gaudí, do modernismo catalão", "Andrea Palladio, do Renascimento", "Aldo Rossi, do racionalismo italiano", "Louis Sullivan, da Escola de Chicago", "Zaha Hadid, do desconstrutivismo"],
        answer: 3,
        hint: "Foi pioneiro dos arranha-céus de aço.",
        exp: "Louis Sullivan, da Escola de Chicago, formulou que a forma deve decorrer da função do edifício.",
        src: "autoral"
      },
      {
        id: "projeto-teoria-historia-6",
        q: "A escola Bauhaus foi fundada em 1919, em Weimar, por:",
        options: ["Le Corbusier", "Oscar Niemeyer", "Walter Gropius", "Frank Lloyd Wright", "Lúcio Costa"],
        answer: 2,
        hint: "Escola alemã que uniu arte, artesanato e indústria.",
        exp: "Walter Gropius fundou a Bauhaus em 1919, com ensino que integrava arte, ofício e produção industrial.",
        src: "autoral"
      },
      {
        id: "projeto-teoria-historia-7",
        q: "Os cinco pontos da nova arquitetura, propostos por Le Corbusier, incluem todos os itens a seguir, EXCETO:",
        options: ["Pilotis", "Planta livre", "Ornamentação clássica das fachadas", "Janela em fita", "Terraço-jardim"],
        answer: 2,
        hint: "O modernismo rejeitava o ornamento.",
        exp: "Os cinco pontos são pilotis, planta livre, fachada livre, janela em fita e terraço-jardim; ornamentação clássica não faz parte.",
        src: "autoral"
      },
      {
        id: "projeto-teoria-historia-8",
        q: "A frase \"menos é mais\" é associada ao arquiteto:",
        options: ["Ludwig Mies van der Rohe", "Robert Venturi", "Frank Gehry", "Antoni Gaudí", "Alvar Aalto"],
        answer: 0,
        hint: "Autor do Pavilhão de Barcelona.",
        exp: "Mies van der Rohe, mestre do modernismo de vidro e aço, popularizou o lema menos é mais.",
        src: "autoral"
      },
      {
        id: "projeto-teoria-historia-9",
        q: "O Plano Piloto de Brasília, de 1957, é de autoria de:",
        options: ["Oscar Niemeyer", "Roberto Burle Marx", "João Vilanova Artigas", "Paulo Mendes da Rocha", "Lúcio Costa"],
        answer: 4,
        hint: "Niemeyer projetou os edifícios, mas outro nome fez o plano urbanístico.",
        exp: "Lúcio Costa venceu o concurso do Plano Piloto; Niemeyer projetou os principais edifícios e Burle Marx, parte do paisagismo.",
        src: "autoral"
      },
      {
        id: "projeto-teoria-historia-10",
        q: "O Museu de Arte de São Paulo (MASP), na avenida Paulista, é obra da arquiteta:",
        options: ["Carmen Portinho", "Lina Bo Bardi", "Zaha Hadid", "Eileen Gray", "Lota de Macedo Soares"],
        answer: 1,
        hint: "Também projetou o SESC Pompeia.",
        exp: "O MASP foi projetado por Lina Bo Bardi e inaugurado na avenida Paulista em 1968; ela também projetou o SESC Pompeia.",
        src: "autoral"
      }
    ]
  },
  {
    id: "projeto-provas-furb",
    name: "Provas reais da FURB",
    topic: "Questões de provas anteriores",
    resumo: "Questões reais de projeto das provas FURB de 2026, Bombinhas 2024 e Blumenau 2021. A banca cobra as fases e etapas da NBR 16636-2, a representação gráfica da NBR 6492 (tipos de linha) e comandos básicos do AutoCAD.",
    questions: [
      {
        id: "projeto-provas-furb-1",
        q: "De acordo com a ABNT NBR 16636-2:2017, associe as etapas do projeto arquitetônico às fases do processo de projeto: 1 - Fase de preparação; 2 - Fase de elaboração e desenvolvimento de projetos técnicos. Etapas, na ordem: (a) levantamento de dados para arquitetura; (b) programa geral de necessidades; (c) estudo preliminar arquitetônico; (d) estudo de viabilidade do empreendimento. Assinale a sequência correta (a, b, c, d):",
        options: [
          "1 − 1 − 1 − 2.",
          "2 − 1 − 2 − 1.",
          "2 − 1 − 1 − 2.",
          "1 − 2 − 2 − 1.",
          "2 − 2 − 2 − 1."
        ],
        answer: 1,
        hint: "Programa de necessidades e viabilidade vêm antes de qualquer desenho de projeto.",
        exp: "Gabarito da banca: o programa geral de necessidades e o estudo de viabilidade pertencem à fase de preparação (1); o levantamento de dados para arquitetura e o estudo preliminar pertencem à fase de elaboração e desenvolvimento de projetos técnicos (2). Sequência: 2 − 1 − 2 − 1.",
        src: "FURB Edital 001/2026 (31/05/2026), questão 35 (resposta marcada na prova)"
      },
      {
        id: "projeto-provas-furb-2",
        q: "Ao revisar no AutoCAD um estudo preliminar de praça pública recebido em formato .dwg, o arquiteto quer arredondar os vértices dos canteiros e dos caminhos, substituindo encontros retos por transições em arco. Qual comando deve utilizar?",
        options: [
          "Trim.",
          "Chamfer.",
          "Align.",
          "Fillet.",
          "Array."
        ],
        answer: 3,
        hint: "Concordância com raio entre duas linhas.",
        exp: "O comando Fillet cria a concordância (arredondamento) por arco entre dois objetos. Chamfer faz chanfro reto, Trim apara, Align alinha e Array multiplica objetos.",
        src: "FURB Edital 001/2026 (31/05/2026), questão 41 (resposta marcada na prova)"
      },
      {
        id: "projeto-provas-furb-3",
        q: "Sobre as ferramentas de desenho no AutoCAD, qual alternativa corresponde à ferramenta que é uma versão avançada da ferramenta linha, permitindo criar segmentos de linha conectados e curvas em uma única entidade, o que facilita a edição de formas complexas?",
        options: [
          "Hachura (Hatch).",
          "Shline.",
          "Polilinha (Polyline).",
          "Arco (Arc).",
          "Círculo (Circle)."
        ],
        answer: 2,
        hint: "Vários segmentos formam um único objeto.",
        exp: "A polilinha (Polyline) une segmentos retos e curvos em uma única entidade, facilitando a edição de formas complexas.",
        src: "FURB Bombinhas 2024, questão 38 (gabarito oficial)"
      },
      {
        id: "projeto-provas-furb-4",
        q: "Assinale a alternativa que apresenta uma aplicação geral, em um projeto arquitetônico, da linha do tipo TRAÇO E PONTO EXTRALARGA:",
        options: [
          "Diagonais para indicações de furos, aberturas e rebaixos.",
          "Linhas de extremidades e na mudança de direção na marcação dos planos de corte.",
          "Contornos visíveis de elementos em corte e seções, quando são utilizadas hachuras.",
          "Linhas de cotas e dimensões de elementos estruturais.",
          "Detalhes situados antes do plano de corte."
        ],
        answer: 1,
        hint: "É a linha usada para indicar por onde passa o plano de corte.",
        exp: "Gabarito da banca: a linha traço e ponto extralarga é aplicada nas extremidades e nas mudanças de direção dos planos de corte.",
        src: "FURB Blumenau 2021, questão 26 (gabarito oficial)"
      }
    ]
  }
]);
