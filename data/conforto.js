RPG.add("conforto", [
  {
    id: "conforto-termico-fundamentos",
    name: "Fundamentos do conforto térmico",
    topic: "NBR 15220-2 e trocas de calor",
    resumo: "O calor flui por condução (contato), convecção (fluidos) e radiação (ondas, sem meio material). Resistência de uma camada: R = e/λ; transmitância U = 1/RT, em W/(m²·K): quanto menor, melhor o isolamento. Inércia térmica é a capacidade de armazenar calor e atenuar e retardar as oscilações; o atraso térmico é medido em horas. Fator solar de opacos: FSo = 4·U·α, proporcional à absortância.",
    questions: [
      {
        id: "conforto-termico-fundamentos-1",
        q: "A troca de calor que ocorre sem necessidade de meio material, como a do Sol com a Terra, é a:",
        options: ["condução", "convecção", "radiação", "evaporação", "advecção"],
        answer: 2,
        hint: "Acontece até no vácuo.",
        exp: "A radiação transmite energia por ondas eletromagnéticas e não precisa de meio material. Condução exige contato e convecção exige fluido.",
        src: "autoral"
      },
      {
        id: "conforto-termico-fundamentos-2",
        q: "A transmitância térmica (U) de um componente construtivo corresponde:",
        options: ["ao inverso da resistência térmica total, em W/(m²·K)", "à resistência térmica total, em m²·K/W", "à capacidade de armazenar calor, em kJ/(m²·K)", "ao tempo de defasagem da onda de calor, em horas", "à razão entre a absortância e a emissividade"],
        answer: 0,
        hint: "U e RT são inversos.",
        exp: "U = 1/RT, expressa em W/(m²·K). Quanto menor a transmitância, maior o isolamento do componente.",
        src: "autoral"
      },
      {
        id: "conforto-termico-fundamentos-3",
        q: "Uma parede com resistência térmica total de 0,50 m²·K/W tem transmitância térmica, em W/(m²·K), igual a:",
        options: ["0,5", "1,0", "2,5", "2,0", "5,0"],
        answer: 3,
        hint: "U é o inverso de RT.",
        exp: "U = 1/RT = 1/0,50 = 2,0 W/(m²·K).",
        src: "autoral"
      },
      {
        id: "conforto-termico-fundamentos-4",
        q: "A resistência térmica de uma camada homogênea de tijolo com espessura de 0,10 m e condutividade térmica de 0,50 W/(m·K) é, em m²·K/W:",
        options: ["0,20", "0,05", "0,50", "5,00", "0,10"],
        answer: 0,
        hint: "R = e/λ.",
        exp: "R = e/λ = 0,10/0,50 = 0,20 m²·K/W.",
        src: "autoral"
      },
      {
        id: "conforto-termico-fundamentos-5",
        q: "Sobre inércia térmica, é correto afirmar que:",
        options: ["é maior em materiais leves e de baixa densidade", "independe da capacidade térmica do material", "aumenta as oscilações da temperatura interna", "dispensa qualquer análise do clima local", "paredes de grande massa atenuam e retardam as variações da temperatura externa"],
        answer: 4,
        hint: "Pense em massa e capacidade de armazenar calor.",
        exp: "Componentes de alta capacidade térmica armazenam calor e amortecem e retardam a variação da temperatura interna em relação à externa.",
        src: "autoral"
      },
      {
        id: "conforto-termico-fundamentos-6",
        q: "O atraso térmico de um componente construtivo é:",
        options: ["a quantidade de calor armazenada por unidade de área", "o tempo entre a variação térmica em uma face e sua manifestação na face oposta", "a fração da radiação solar incidente que é transmitida ao interior", "a razão entre a radiação refletida e a incidente", "a diferença entre as temperaturas máxima e mínima do dia"],
        answer: 1,
        hint: "É medido em horas.",
        exp: "Atraso térmico é o intervalo de tempo entre a variação térmica em um meio e sua manifestação na superfície oposta do componente, em regime periódico. Depende da capacidade térmica e da resistência.",
        src: "autoral"
      },
      {
        id: "conforto-termico-fundamentos-7",
        q: "Para reduzir o fator solar de uma cobertura opaca, a medida mais eficaz entre as listadas é:",
        options: ["adotar telha escura para aquecer o ambiente", "retirar o forro e a camada isolante", "aumentar a emissividade da face interna", "reduzir a absortância, usando cor clara na face externa", "aumentar a transmitância térmica"],
        answer: 3,
        hint: "FSo = 4·U·α.",
        exp: "O fator solar de opacos é proporcional à transmitância e à absortância. Cores claras reduzem a absortância e, assim, o fator solar.",
        src: "autoral"
      },
      {
        id: "conforto-termico-fundamentos-8",
        q: "É INCORRETO afirmar que:",
        options: ["a condução depende do gradiente de temperatura e da condutividade do material", "a convecção envolve movimento de fluidos como o ar", "quanto menor a transmitância térmica, pior o isolamento do componente", "a radiação depende de propriedades da superfície, como a absortância", "a evaporação retira calor do corpo e contribui para a sensação de frescor"],
        answer: 2,
        hint: "Relacione U e isolamento.",
        exp: "Menor transmitância significa maior resistência à passagem de calor, ou seja, melhor isolamento. A alternativa é, portanto, a incorreta.",
        src: "autoral"
      },
      {
        id: "conforto-termico-fundamentos-9",
        q: "Entre os materiais a seguir, o de menor condutividade térmica, e portanto o melhor isolante, é:",
        options: ["aço", "concreto", "tijolo maciço", "granito", "poliestireno expandido (EPS)"],
        answer: 4,
        hint: "Materiais leves e com ar aprisionado isolam melhor.",
        exp: "O EPS tem condutividade em torno de 0,04 W/(m·K), muito inferior à do concreto, do aço e das pedras.",
        src: "autoral"
      },
      {
        id: "conforto-termico-fundamentos-10",
        q: "Analise as afirmativas: I. Cores claras reduzem a absorção da radiação solar. II. Em clima com grande amplitude térmica diária, paredes de grande massa atenuam as oscilações internas. III. Em qualquer clima, a inércia térmica elevada é sempre a melhor estratégia. É correto o que se afirma em:",
        options: ["I, apenas", "II, apenas", "III, apenas", "I e II, apenas", "I, II e III"],
        answer: 3,
        hint: "Desconfie de \"sempre\".",
        exp: "I e II são corretas. A III é falsa: em clima quente e úmido com pouca amplitude, massa elevada pode reter calor, e a estratégia depende do clima.",
        src: "autoral"
      }
    ]
  },
  {
    id: "conforto-bioclimatico",
    name: "Zoneamento bioclimático brasileiro",
    topic: "NBR 15220-3 e clima do litoral catarinense",
    resumo: "A NBR 15220 tem cinco partes; a parte 3 traz o zoneamento bioclimático brasileiro (8 zonas) e diretrizes construtivas para habitações unifamiliares de interesse social, com base em carta bioclimática adaptada de Givoni. Aberturas médias equivalem a 15% a 25% da área de piso. Para o litoral catarinense (ex.: Florianópolis, zona 3), as estratégias são ventilação cruzada no verão e aquecimento solar no inverno, com cobertura leve e isolada. Conforto depende de temperatura do ar, temperatura radiante, umidade, velocidade do ar, metabolismo e vestimenta.",
    questions: [
      {
        id: "conforto-bioclimatico-1",
        q: "A parte 3 da NBR 15220 trata de:",
        options: ["métodos de cálculo da transmitância e do atraso térmico", "zoneamento bioclimático brasileiro e diretrizes construtivas para habitações unifamiliares de interesse social", "medição da condutividade térmica pelo método fluxométrico", "desempenho acústico de fachadas e coberturas", "eficiência energética de edifícios comerciais"],
        answer: 1,
        hint: "Pense em \"zoneamento\".",
        exp: "A NBR 15220-3 traz o zoneamento bioclimático brasileiro e as diretrizes construtivas para habitações unifamiliares de interesse social. Os cálculos ficam na parte 2.",
        src: "autoral"
      },
      {
        id: "conforto-bioclimatico-2",
        q: "O território brasileiro é dividido, pela NBR 15220-3, em quantas zonas bioclimáticas?",
        options: ["6", "7", "8", "9", "10"],
        answer: 2,
        hint: "O número é par e não passa de dez.",
        exp: "A norma define 8 zonas bioclimáticas, da zona 1 (mais fria) à zona 8 (quente e úmida).",
        src: "autoral"
      },
      {
        id: "conforto-bioclimatico-3",
        q: "O zoneamento bioclimático brasileiro foi elaborado a partir:",
        options: ["apenas da latitude de cada município", "de índices de precipitação e altitude, sem uso de temperatura", "de dados de radiação, sem considerar a umidade", "da carta bioclimática adaptada de Givoni, com dados de temperatura e umidade", "do mapa de ventos predominantes do país"],
        answer: 3,
        hint: "Carta e diagrama psicrométrico.",
        exp: "A classificação usou uma adaptação da carta bioclimática de Givoni, relacionando temperatura e umidade de cada localidade.",
        src: "autoral"
      },
      {
        id: "conforto-bioclimatico-4",
        q: "A zona bioclimática 8 (quente e úmida) tem como diretriz a:",
        options: ["ventilação cruzada permanente, com sombreamento e vedações leves e refletoras", "vedações pesadas para armazenar calor no inverno", "aberturas pequenas para conservar o calor interno", "ausência de ventilação para evitar a entrada de umidade", "vedações pesadas e sem isolamento na cobertura"],
        answer: 0,
        hint: "Calor e umidade o ano todo.",
        exp: "Na zona 8 recomenda-se ventilação cruzada permanente, aberturas grandes, sombreamento e vedações leves e refletoras.",
        src: "autoral"
      },
      {
        id: "conforto-bioclimatico-5",
        q: "Para a zona bioclimática 3, na qual se insere Florianópolis, as estratégias gerais de condicionamento térmico passivo são:",
        options: ["ventilação seletiva no verão e resfriamento evaporativo no inverno", "inércia térmica e umidificação do ar o ano todo", "ventilação cruzada no verão e aquecimento solar da edificação no inverno", "apenas aquecimento artificial no inverno, sem estratégia passiva", "desumidificação e ventilação permanente o ano todo"],
        answer: 2,
        hint: "Verão quente e úmido, inverno ameno com frentes frias.",
        exp: "Na zona 3 a norma indica ventilação cruzada no verão e aquecimento solar da edificação (com vedações internas pesadas) no inverno.",
        src: "autoral"
      },
      {
        id: "conforto-bioclimatico-6",
        q: "Para o clima do litoral catarinense, é INCORRETO adotar como estratégia:",
        options: ["ventilação cruzada nos ambientes de permanência prolongada", "cobertura leve de telha metálica sem forro nem isolamento", "captação da radiação solar no inverno pela fachada norte", "vedações externas leves e refletoras", "cobertura com isolamento térmico"],
        answer: 1,
        hint: "A cobertura é a maior fonte de ganho de calor no verão.",
        exp: "Cobertura sem forro ou isolamento transmite muito calor no verão. A diretriz é cobertura leve isolada.",
        src: "autoral"
      },
      {
        id: "conforto-bioclimatico-7",
        q: "Na NBR 15220-3, aberturas para ventilação classificadas como \"médias\" correspondem a que fração da área de piso do ambiente?",
        options: ["de 5% a 10%", "de 10% a 15%", "de 25% a 40%", "de 15% a 25%", "acima de 40%"],
        answer: 3,
        hint: "A faixa fica entre as pequenas e as grandes.",
        exp: "Pela norma: pequenas, de 10% a 15%; médias, de 15% a 25%; grandes, acima de 40% da área de piso.",
        src: "autoral"
      },
      {
        id: "conforto-bioclimatico-8",
        q: "Uma vedação do tipo \"leve refletora\" caracteriza-se por:",
        options: ["baixa capacidade térmica e baixa absortância à radiação solar", "alta capacidade térmica e cor escura", "alta transmitância e alta absortância", "grande espessura e cor escura", "ausência de qualquer tratamento da superfície externa"],
        answer: 0,
        hint: "Leve e clara.",
        exp: "Vedação leve refletora tem pouca massa e cor clara (baixa absortância), reduzindo ganhos e armazenamento de calor em climas quentes.",
        src: "autoral"
      },
      {
        id: "conforto-bioclimatico-9",
        q: "Entre as variáveis que determinam o conforto térmico, é uma variável ambiental:",
        options: ["o metabolismo", "a vestimenta", "a idade da pessoa", "o nível de atividade física", "a velocidade do ar"],
        answer: 4,
        hint: "Variáveis pessoais versus ambientais.",
        exp: "As variáveis ambientais são temperatura do ar, temperatura radiante média, umidade relativa e velocidade do ar. Metabolismo e vestimenta são pessoais.",
        src: "autoral"
      },
      {
        id: "conforto-bioclimatico-10",
        q: "O índice PMV (voto médio estimado), de Fanger, expressa a sensação térmica numa escala que vai de:",
        options: ["0 a 10, sendo 10 o maior conforto", "-3 (muito frio) a +3 (muito quente), com 0 neutro", "-1 a +1, sendo +1 o conforto", "0 a 100, em percentual de satisfeitos", "-5 a +5, sendo 0 muito quente"],
        answer: 1,
        hint: "Zero é neutralidade térmica.",
        exp: "O PMV usa escala de -3 (frio) a +3 (calor), com 0 como neutralidade térmica.",
        src: "autoral"
      }
    ]
  },
  {
    id: "conforto-insolacao",
    name: "Insolação, carta solar e brises",
    topic: "Geometria solar e proteção solar",
    resumo: "A carta solar representa a trajetória aparente do Sol (azimute e altura) para uma latitude. No hemisfério sul a fachada norte recebe sol o dia todo, mais alto no verão (solstício em 21 ou 22 de dezembro) e mais baixo no inverno (21 de junho). Brise horizontal serve à fachada norte; leste e oeste, com sol baixo, pedem proteção vertical ou combinada. Máscaras de sombra são obtidas com o transferidor de ângulos sobre a carta solar. Proteção externa é mais eficaz que a interna.",
    questions: [
      {
        id: "conforto-insolacao-1",
        q: "A carta solar é um diagrama que representa:",
        options: ["a trajetória aparente do Sol ao longo do ano para uma latitude, em azimute e altura solar", "o regime de ventos predominantes de uma cidade", "a distribuição da luz natural no interior de um ambiente", "os níveis de ruído em uma região", "a umidade relativa média mensal"],
        answer: 0,
        hint: "Mostra por onde passa o Sol no céu.",
        exp: "A carta solar, em projeção estereográfica, mostra azimute e altura do Sol em cada data e hora para uma latitude específica.",
        src: "autoral"
      },
      {
        id: "conforto-insolacao-2",
        q: "No hemisfério sul, a fachada que recebe insolação durante todo o dia, principalmente no inverno, é a:",
        options: ["sul", "leste", "oeste", "norte", "sudeste"],
        answer: 3,
        hint: "O Sol percorre o céu pelo lado do equador.",
        exp: "No hemisfério sul o Sol cruza o céu ao norte, e por isso a fachada norte recebe sol o dia todo, mais baixo no inverno.",
        src: "autoral"
      },
      {
        id: "conforto-insolacao-3",
        q: "Para proteger uma janela voltada a norte, no hemisfério sul, o dispositivo mais adequado é o brise:",
        options: ["vertical de lâminas fixas", "horizontal", "inexistente, pois a fachada norte dispensa proteção", "vertical móvel apenas", "do tipo cortina interna"],
        answer: 1,
        hint: "O Sol está alto na fachada norte.",
        exp: "Com o Sol alto ao norte, o brise horizontal bloqueia o sol de verão e permite a entrada do sol de inverno, mais baixo.",
        src: "autoral"
      },
      {
        id: "conforto-insolacao-4",
        q: "Nas fachadas leste e oeste, em que o Sol incide com baixa altura, a proteção mais eficaz tende a ser:",
        options: ["o beiral horizontal curto", "o vidro incolor sem proteção", "o brise vertical ou combinado (colmeia)", "nenhuma, pois a insolação é baixa", "apenas pintura clara interna"],
        answer: 2,
        hint: "Sol baixo vem de lado e entra rasante.",
        exp: "O sol baixo de manhã e à tarde é barrado por elementos verticais ou combinados, já que a proteção horizontal é pouco eficiente nesses ângulos.",
        src: "autoral"
      },
      {
        id: "conforto-insolacao-5",
        q: "Para estudar a máscara de sombra de um brise sobre a carta solar, utiliza-se o:",
        options: ["psicrômetro", "luxímetro", "anemômetro", "decibelímetro", "transferidor de ângulos de sombra"],
        answer: 4,
        hint: "Mede ângulos verticais e horizontais de sombra.",
        exp: "O transferidor de ângulos de sombra, sobreposto à carta solar, mostra os períodos em que a abertura fica sombreada.",
        src: "autoral"
      },
      {
        id: "conforto-insolacao-6",
        q: "Em uma latitude de 27° S, a altura solar ao meio-dia solar no solstício de verão (declinação de cerca de -23,45°) é aproximadamente:",
        options: ["40°", "27°", "63°", "50°", "86°"],
        answer: 4,
        hint: "h = 90° - |latitude - declinação|.",
        exp: "h = 90° - |-27° - (-23,45°)| = 90° - 3,55° = cerca de 86°. O Sol fica quase a pino.",
        src: "autoral"
      },
      {
        id: "conforto-insolacao-7",
        q: "Para a mesma latitude de 27° S, a altura solar ao meio-dia solar no solstício de inverno (declinação de cerca de +23,45°) é aproximadamente:",
        options: ["86°", "40°", "63°", "27°", "50°"],
        answer: 1,
        hint: "h = 90° - |latitude - declinação|.",
        exp: "h = 90° - |-27° - 23,45°| = 90° - 50,45° = cerca de 40°. Por isso o sol de inverno penetra mais fundo pelas janelas ao norte.",
        src: "autoral"
      },
      {
        id: "conforto-insolacao-8",
        q: "Uma árvore caducifólia plantada ao lado de uma fachada muito insolada oferece a vantagem de:",
        options: ["sombrear no verão e permitir a passagem do sol no inverno, quando perde as folhas", "sombrear apenas no inverno", "impedir toda e qualquer ventilação", "manter sombra constante o ano todo", "aumentar a temperatura interna no verão"],
        answer: 0,
        hint: "Perde as folhas em uma estação.",
        exp: "A vegetação caducifólia protege no verão e deixa o sol entrar no inverno, funcionando como um brise sazonal natural.",
        src: "autoral"
      },
      {
        id: "conforto-insolacao-9",
        q: "Em relação à proteção solar de aberturas envidraçadas, é correto afirmar que:",
        options: ["a proteção interna é mais eficaz que a externa", "a proteção externa é mais eficaz, pois barra a radiação antes de atravessar o vidro", "o vidro comum bloqueia totalmente a radiação solar", "cortina interna elimina todo o ganho de calor", "proteção solar é desnecessária em qualquer fachada"],
        answer: 1,
        hint: "Onde o calor fica retido?",
        exp: "Com proteção interna, a radiação já atravessou o vidro e o calor permanece no ambiente. A proteção externa impede esse ganho.",
        src: "autoral"
      },
      {
        id: "conforto-insolacao-10",
        q: "Analise as afirmativas: I. Nos equinócios, a declinação solar é nula. II. O solstício de verão no hemisfério sul ocorre em dezembro. III. A fachada sul, no hemisfério sul, é a mais insolada no inverno. É correto o que se afirma em:",
        options: ["I e III, apenas", "II, apenas", "I e II, apenas", "III, apenas", "I, II e III"],
        answer: 2,
        hint: "A fachada sul recebe pouco sol direto.",
        exp: "I e II são corretas. A III é falsa: a fachada norte é a mais insolada no inverno no hemisfério sul.",
        src: "autoral"
      }
    ]
  },
  {
    id: "conforto-ventilacao",
    name: "Ventilação natural",
    topic: "Ventilação cruzada e efeito chaminé",
    resumo: "A ventilação natural é causada por diferenças de pressão do vento (barlavento com sobrepressão, sotavento com sucção) ou por diferenças de densidade do ar (efeito chaminé). Ventilação cruzada exige aberturas em lados com pressões diferentes. Efeito chaminé: ar quente sobe e sai por aberturas altas, e quanto maior a diferença de altura e de temperatura, maior a vazão. No litoral há brisa marítima de dia e terrestre à noite.",
    questions: [
      {
        id: "conforto-ventilacao-1",
        q: "A ventilação cruzada em um ambiente é obtida quando há:",
        options: ["abertura única em uma só parede", "aberturas em paredes opostas ou adjacentes, sujeitas a pressões diferentes", "apenas janelas fechadas", "exaustor mecânico instalado na cobertura", "aberturas apenas na cobertura"],
        answer: 1,
        hint: "Entrada e saída de ar em pontos de pressão diferente.",
        exp: "O ar atravessa o ambiente da região de sobrepressão para a de sucção, e para isso são necessárias aberturas em fachadas com pressões distintas.",
        src: "autoral"
      },
      {
        id: "conforto-ventilacao-2",
        q: "O efeito chaminé, ou efeito termossifão, baseia-se:",
        options: ["na pressão do vento sobre a fachada", "na umidade relativa do ar", "na diferença de densidade do ar quente e do frio, com entrada em nível baixo e saída em nível alto", "na radiação solar direta sobre o vidro", "no ruído do ar nas aberturas"],
        answer: 2,
        hint: "O ar quente sobe.",
        exp: "O ar aquecido, menos denso, sobe e sai por aberturas altas, sendo reposto por ar mais frio por aberturas baixas. A vazão cresce com a altura entre aberturas e com a diferença de temperatura.",
        src: "autoral"
      },
      {
        id: "conforto-ventilacao-3",
        q: "Na fachada voltada para o vento predominante (barlavento) ocorre:",
        options: ["sucção, ou pressão negativa", "pressão nula", "ausência de qualquer pressão", "sobrepressão, ou pressão positiva", "inversão do sentido do vento"],
        answer: 3,
        hint: "O vento \"bate\" nessa fachada.",
        exp: "A fachada de barlavento sofre sobrepressão e a de sotavento sofre sucção, e essa diferença impulsiona a ventilação cruzada.",
        src: "autoral"
      },
      {
        id: "conforto-ventilacao-4",
        q: "Para aumentar a velocidade do ar no interior de um ambiente com ventilação cruzada, uma estratégia adequada é:",
        options: ["abertura de entrada menor que a de saída", "abertura de saída bloqueada por móveis", "entrada e saída fechadas durante o dia", "aberturas muito pequenas na saída", "abertura de entrada maior que a de saída"],
        answer: 0,
        hint: "Pense num bocal estreito na entrada.",
        exp: "Com entrada menor que a saída, o ar acelera ao passar pela abertura de entrada e a velocidade interna aumenta.",
        src: "autoral"
      },
      {
        id: "conforto-ventilacao-5",
        q: "No litoral, durante o dia, o vento local predominante resulta da brisa:",
        options: ["terrestre, soprando da terra para o mar", "de montanha, descendo o vale", "sempre de sul, sem relação com a temperatura", "inexistente, pois não há variação diária", "marítima, soprando do mar para a terra"],
        answer: 4,
        hint: "A terra aquece mais rápido de dia.",
        exp: "De dia a terra se aquece mais que o mar e o ar frio do mar sopra para o continente (brisa marítima). À noite o sentido se inverte (brisa terrestre).",
        src: "autoral"
      }
    ]
  },
  {
    id: "conforto-iluminacao",
    name: "Iluminação natural e artificial",
    topic: "Fotometria e NBR ISO/CIE 8995-1",
    resumo: "Grandezas: fluxo luminoso (lúmen, lm), intensidade luminosa (candela, cd), iluminância (lux = lm/m²), luminância (cd/m²), eficácia luminosa (lm/W). IRC mede a fidelidade das cores (0 a 100) e a temperatura de cor é dada em kelvin. A iluminância cai com o quadrado da distância (E = I/d²). Fator de luz diurna: FLD = Ei/Ee × 100. A NBR ISO/CIE 8995-1 trata da iluminação de ambientes de trabalho internos; escritório com leitura e escrita: 500 lux.",
    questions: [
      {
        id: "conforto-iluminacao-1",
        q: "A unidade do fluxo luminoso, que mede a quantidade total de luz emitida por uma fonte, é o:",
        options: ["lux", "candela", "lúmen", "watt", "kelvin"],
        answer: 2,
        hint: "Símbolo lm.",
        exp: "Fluxo luminoso é medido em lúmen (lm). Lux mede iluminância, candela mede intensidade e kelvin mede temperatura de cor.",
        src: "autoral"
      },
      {
        id: "conforto-iluminacao-2",
        q: "A iluminância, medida em lux, corresponde a:",
        options: ["lúmen por watt", "lúmen por metro quadrado incidente na superfície", "candela por metro quadrado", "candela por lúmen", "watt por lúmen"],
        answer: 1,
        hint: "É a luz que chega à superfície de trabalho.",
        exp: "Iluminância é o fluxo luminoso incidente por unidade de área: 1 lux = 1 lm/m².",
        src: "autoral"
      },
      {
        id: "conforto-iluminacao-3",
        q: "A grandeza medida em candela por metro quadrado (cd/m²), relacionada ao brilho de uma superfície e ao ofuscamento, é a:",
        options: ["iluminância", "eficácia luminosa", "intensidade luminosa", "luminância", "temperatura de cor"],
        answer: 3,
        hint: "É o \"brilho\" percebido pelo olho.",
        exp: "Luminância é a intensidade luminosa por unidade de área aparente da superfície, em cd/m².",
        src: "autoral"
      },
      {
        id: "conforto-iluminacao-4",
        q: "A eficácia luminosa de uma lâmpada, em lm/W, indica:",
        options: ["quanto fluxo luminoso é produzido por unidade de potência elétrica consumida", "a fidelidade das cores dos objetos iluminados", "a tonalidade da luz emitida", "a vida útil em horas", "a luz incidente sobre o plano de trabalho"],
        answer: 0,
        hint: "Relaciona luz e consumo.",
        exp: "Eficácia luminosa é a razão entre o fluxo emitido (lm) e a potência consumida (W), e é o principal indicador de eficiência da fonte.",
        src: "autoral"
      },
      {
        id: "conforto-iluminacao-5",
        q: "O Índice de Reprodução de Cores (IRC) de uma lâmpada:",
        options: ["mede a temperatura da cor em kelvin", "varia de 0 a 100, sendo 100 a reprodução mais fiel das cores", "indica a potência elétrica da lâmpada", "mede o fluxo luminoso emitido", "varia de 0 a 10, sendo 0 o ideal"],
        answer: 1,
        hint: "Quanto maior, mais fiéis as cores.",
        exp: "O IRC vai de 0 a 100 e compara a fidelidade das cores sob a lâmpada com a de uma fonte de referência.",
        src: "autoral"
      },
      {
        id: "conforto-iluminacao-6",
        q: "Sobre a temperatura de cor das lâmpadas, é correto afirmar que:",
        options: ["valores baixos, como 2700 K, produzem luz branca fria e azulada", "é medida em lux", "é medida em kelvin, e valores baixos, como 2700 K, indicam luz quente", "não influencia a percepção do ambiente", "é sempre igual ao IRC"],
        answer: 2,
        hint: "Quente é amarelada, fria é azulada.",
        exp: "A temperatura de cor é expressa em kelvin. Em torno de 2700 K a luz é quente (amarelada) e acima de 5000 K é fria (azulada).",
        src: "autoral"
      },
      {
        id: "conforto-iluminacao-7",
        q: "Uma fonte pontual produz 400 lux em um ponto a 1 m de distância. Em um ponto a 2 m, na mesma direção, a iluminância será de:",
        options: ["200 lux", "800 lux", "50 lux", "100 lux", "400 lux"],
        answer: 3,
        hint: "A iluminância varia com o inverso do quadrado da distância.",
        exp: "E = I/d². Dobrando a distância, a iluminância cai a um quarto: 400/4 = 100 lux.",
        src: "autoral"
      },
      {
        id: "conforto-iluminacao-8",
        q: "A NBR ISO/CIE 8995-1 estabelece requisitos para:",
        options: ["o ruído em ambientes internos", "o desempenho térmico de habitações", "iluminação de emergência em rotas de fuga", "etiquetagem energética de edifícios", "a iluminação de ambientes de trabalho internos"],
        answer: 4,
        hint: "Ela fixa iluminâncias por tipo de tarefa.",
        exp: "A NBR ISO/CIE 8995-1 trata da iluminação de ambientes de trabalho (parte 1: interior), com iluminância, ofuscamento e reprodução de cor por tipo de atividade.",
        src: "autoral"
      },
      {
        id: "conforto-iluminacao-9",
        q: "O Fator de Luz Diurna (FLD) é definido como a razão entre:",
        options: ["a iluminância em um ponto interno e a iluminância externa simultânea em plano horizontal sem obstruções, em percentual", "a potência instalada e a área do ambiente", "o fluxo luminoso e a potência da lâmpada", "a luminância da janela e a do teto", "a área de janela e a área de piso"],
        answer: 0,
        hint: "Compara o dentro e o fora.",
        exp: "FLD = (Ei/Ee) × 100, em que Ei é a iluminância interna e Ee é a iluminância externa em céu aberto. Mede o aproveitamento da luz natural.",
        src: "autoral"
      },
      {
        id: "conforto-iluminacao-10",
        q: "Analise as afirmativas: I. A prateleira de luz ajuda a levar a luz natural mais para o fundo do ambiente. II. Janelas laterais iluminam melhor a região junto a elas do que o fundo da sala. III. O ofuscamento depende apenas da iluminância média do ambiente. É correto o que se afirma em:",
        options: ["I, apenas", "III, apenas", "II e III, apenas", "I e II, apenas", "I, II e III"],
        answer: 3,
        hint: "O ofuscamento envolve contraste de luminâncias.",
        exp: "I e II estão corretas. A III é falsa: o ofuscamento resulta de contrastes e valores elevados de luminância no campo de visão, não só da iluminância média.",
        src: "autoral"
      }
    ]
  },
  {
    id: "conforto-acustica",
    name: "Conforto acústico",
    topic: "NBR 10151, NBR 10152 e lei da massa",
    resumo: "O decibel é escala logarítmica: duas fontes iguais somam apenas 3 dB. Isolamento sonoro depende de massa, estanqueidade e desacoplamento; absorção depende de materiais porosos e reduz a reverberação, sem isolar. Lei da massa: dobrar a massa superficial aumenta o isolamento em cerca de 6 dB. Tempo de reverberação (Sabine): T = 0,161·V/A. NBR 10151:2019 trata do ruído em áreas habitadas (avaliação externa); NBR 10152:2017 trata dos níveis de pressão sonora em ambientes internos.",
    questions: [
      {
        id: "conforto-acustica-1",
        q: "Duas fontes sonoras iguais, de 60 dB cada, funcionando simultaneamente, produzem nível total de aproximadamente:",
        options: ["120 dB", "63 dB", "90 dB", "30 dB", "66 dB"],
        answer: 1,
        hint: "A soma é logarítmica.",
        exp: "Dobrar a energia sonora aumenta o nível em cerca de 3 dB: 60 + 3 = 63 dB.",
        src: "autoral"
      },
      {
        id: "conforto-acustica-2",
        q: "Em acústica de edificações, é correto afirmar que:",
        options: ["material poroso leve e fino é um ótimo isolante entre ambientes", "isolar e absorver são sinônimos", "a absorção reduz a energia refletida no ambiente, enquanto o isolamento impede a passagem do som entre ambientes", "o isolamento depende só da cor da parede", "absorver é o mesmo que bloquear o som entre salas"],
        answer: 2,
        hint: "Um atua dentro da sala, o outro entre salas.",
        exp: "Absorção controla reflexões e reverberação dentro do ambiente. Isolamento reduz a transmissão de um ambiente para outro e depende de massa, estanqueidade e desacoplamento.",
        src: "autoral"
      },
      {
        id: "conforto-acustica-3",
        q: "Pela lei da massa, ao dobrar a massa superficial de uma parede simples, o isolamento sonoro aumenta aproximadamente:",
        options: ["1 dB", "3 dB", "12 dB", "6 dB", "20 dB"],
        answer: 3,
        hint: "Também vale para dobrar a frequência.",
        exp: "Pela lei da massa, dobrar a massa superficial (ou a frequência) eleva a perda de transmissão em cerca de 6 dB.",
        src: "autoral"
      },
      {
        id: "conforto-acustica-4",
        q: "O coeficiente de absorção sonora (α) de um material:",
        options: ["varia de 0 (totalmente refletor) a 1 (totalmente absorvente)", "varia de 0 a 100 dB", "é sempre maior que 1", "mede o isolamento em decibéis", "não depende da frequência"],
        answer: 0,
        hint: "É uma razão entre energia absorvida e incidente.",
        exp: "α é a razão entre a energia absorvida e a incidente, variando de 0 a 1, e depende da frequência.",
        src: "autoral"
      },
      {
        id: "conforto-acustica-5",
        q: "Pela fórmula de Sabine (T = 0,161·V/A), uma sala de 200 m³ com 40 m² sabin de absorção total tem tempo de reverberação de cerca de:",
        options: ["0,2 s", "8,0 s", "3,2 s", "1,6 s", "0,8 s"],
        answer: 4,
        hint: "0,161 × 200 ÷ 40.",
        exp: "T = 0,161 × 200 / 40 = 0,805 s, ou seja, cerca de 0,8 s.",
        src: "autoral"
      },
      {
        id: "conforto-acustica-6",
        q: "Para reduzir a transmissão de ruído de impacto (passos) entre pavimentos, uma solução adequada é:",
        options: ["pintar o forro com tinta acústica", "aplicar apenas cortina nas janelas", "aumentar a área das aberturas", "adotar piso flutuante com manta resiliente", "usar vidro simples nas esquadrias"],
        answer: 3,
        hint: "Desacople o piso da laje.",
        exp: "Piso flutuante sobre manta resiliente desacopla o revestimento da estrutura e reduz a transmissão de impactos.",
        src: "autoral"
      },
      {
        id: "conforto-acustica-7",
        q: "A NBR 10151:2019 trata de:",
        options: ["níveis de pressão sonora em ambientes internos de edificações", "isolamento acústico de fachadas habitacionais", "ruído em áreas habitadas, com avaliação em ambiente externo", "vibração em estruturas de concreto", "tempo de reverberação de auditórios"],
        answer: 2,
        hint: "A medição é feita fora da edificação.",
        exp: "A NBR 10151 trata da avaliação do ruído em áreas habitadas, com limites por tipo de área e período diurno e noturno. Os níveis internos estão na NBR 10152.",
        src: "autoral"
      },
      {
        id: "conforto-acustica-8",
        q: "Pela NBR 10151:2019, o limite de ruído em área estritamente residencial urbana é de:",
        options: ["50 dB(A) no período diurno e 45 dB(A) no noturno", "60 dB(A) no diurno e 55 dB(A) no noturno", "70 dB(A) no diurno e 60 dB(A) no noturno", "40 dB(A) no diurno e 35 dB(A) no noturno", "55 dB(A) no diurno e 50 dB(A) no noturno"],
        answer: 0,
        hint: "É um dos limites mais baixos, perto de 50.",
        exp: "Para área estritamente residencial urbana ou de hospitais ou escolas, o limite é de 50 dB(A) de dia e 45 dB(A) à noite.",
        src: "autoral"
      },
      {
        id: "conforto-acustica-9",
        q: "Entre as soluções para aumentar o isolamento sonoro de uma parede, a que costuma ser mais eficiente por unidade de massa é:",
        options: ["uma única camada leve e porosa", "parede dupla com cavidade preenchida com material absorvente (massa-mola-massa)", "abertura de frestas para dissipar o som", "revestimento fino de tinta", "troca por material de menor densidade"],
        answer: 1,
        hint: "Duas lâminas separadas por \"mola\".",
        exp: "O sistema massa-mola-massa, com cavidade e material absorvente, supera a parede simples de mesma massa. Frestas e aberturas reduzem muito o isolamento.",
        src: "autoral"
      },
      {
        id: "conforto-acustica-10",
        q: "Analise as afirmativas: I. Frestas e aberturas reduzem o isolamento sonoro de um fechamento. II. Material absorvente reduz a reverberação do ambiente, mas não garante isolamento entre ambientes. III. Pela lei da massa, paredes leves isolam mais que paredes pesadas. É correto o que se afirma em:",
        options: ["I, apenas", "II, apenas", "III, apenas", "I, II e III", "I e II, apenas"],
        answer: 4,
        hint: "A lei da massa privilegia o que é pesado.",
        exp: "I e II estão corretas. A III é falsa: pela lei da massa, quanto maior a massa superficial, maior o isolamento.",
        src: "autoral"
      }
    ]
  },
  {
    id: "conforto-eficiencia-certificacoes",
    name: "Eficiência energética e certificações",
    topic: "PBE Edifica, Procel, LEED, AQUA-HQE, Casa Azul",
    resumo: "A Lei 10.295/2001 criou a política de conservação de energia. O PBE Edifica (Inmetro, com o Procel Edifica) emite a ENCE, com classes de A (mais eficiente) a E; os antigos RTQ-C e RTQ-R foram substituídos pelas INI-C e INI-R. Priorize estratégias passivas (orientação, proteção solar, ventilação, iluminação natural) antes das ativas. Certificações: LEED (USGBC; Certified, Silver, Gold, Platinum), AQUA-HQE (Fundação Vanzolini) e Selo Casa Azul (Caixa; Bronze, Prata, Ouro).",
    questions: [
      {
        id: "conforto-eficiencia-certificacoes-1",
        q: "O PBE Edifica, que gera a Etiqueta Nacional de Conservação de Energia (ENCE) para edificações, é coordenado pelo:",
        options: ["Inmetro, com apoio do Procel Edifica", "Ministério da Educação, apenas", "IPHAN, com apoio do CREA", "CAU, com apoio do CONFEA", "Corpo de Bombeiros Militar, apenas"],
        answer: 0,
        hint: "É o mesmo órgão da etiqueta dos eletrodomésticos.",
        exp: "O PBE Edifica é coordenado pelo Inmetro, em parceria com o Procel Edifica, programa do governo federal voltado à eficiência energética.",
        src: "autoral"
      },
      {
        id: "conforto-eficiencia-certificacoes-2",
        q: "A ENCE para edificações classifica o nível de eficiência energética em classes que vão de:",
        options: ["I a V, sendo I a melhor", "Ouro a Bronze", "A (mais eficiente) a E (menos eficiente)", "1 a 10, sendo 10 a melhor", "E (mais eficiente) a A (menos eficiente)"],
        answer: 2,
        hint: "Mesma escala dos eletrodomésticos.",
        exp: "A ENCE usa classes de A (mais eficiente) a E (menos eficiente).",
        src: "autoral"
      },
      {
        id: "conforto-eficiencia-certificacoes-3",
        q: "A lei federal que dispõe sobre a Política Nacional de Conservação e Uso Racional de Energia, base para a regulamentação da eficiência em edificações, é a Lei:",
        options: ["nº 8.666/1993", "nº 10.257/2001", "nº 6.766/1979", "nº 10.295/2001", "nº 12.305/2010"],
        answer: 3,
        hint: "É de 2001, mas não é o Estatuto da Cidade.",
        exp: "A Lei 10.295/2001 trata da Política Nacional de Conservação e Uso Racional de Energia. A Lei 10.257/2001 é o Estatuto da Cidade.",
        src: "autoral"
      },
      {
        id: "conforto-eficiencia-certificacoes-4",
        q: "No regulamento para edifícios comerciais (RTQ-C, hoje substituído pela INI-C), os três sistemas avaliados para a etiquetagem eram:",
        options: ["estrutura, fundações e instalações hidráulicas", "paisagismo, mobiliário e acessibilidade", "elevadores, segurança e telecomunicações", "acústica, vibração e ventilação", "envoltória, iluminação e condicionamento de ar"],
        answer: 4,
        hint: "Pele do edifício, luz e climatização.",
        exp: "A avaliação considera a envoltória, o sistema de iluminação e o sistema de condicionamento de ar.",
        src: "autoral"
      },
      {
        id: "conforto-eficiencia-certificacoes-5",
        q: "É exemplo de estratégia passiva de eficiência energética:",
        options: ["instalar ar-condicionado com alto índice de eficiência", "projetar brises e ventilação cruzada conforme a orientação solar", "usar lâmpadas LED em todo o edifício", "instalar sensores de presença na iluminação", "automatizar a climatização por sistema de gestão predial"],
        answer: 1,
        hint: "Passiva é a que não depende de equipamento.",
        exp: "Estratégias passivas usam o projeto e o clima (orientação, sombreamento, ventilação, luz natural). As demais citadas são ativas, pois dependem de equipamentos.",
        src: "autoral"
      },
      {
        id: "conforto-eficiencia-certificacoes-6",
        q: "Na lógica de projeto de edificações eficientes, a ordem de prioridade mais adequada é:",
        options: ["gerar energia renovável primeiro e só depois pensar na envoltória", "instalar equipamentos eficientes e ignorar o clima", "reduzir a demanda com estratégias passivas, depois usar sistemas eficientes e, por fim, gerar energia renovável", "usar apenas climatização artificial", "ignorar a orientação solar do terreno"],
        answer: 2,
        hint: "Primeiro diminuir a demanda.",
        exp: "A sequência recomendada é reduzir a demanda (projeto passivo), atender o restante com sistemas eficientes e suprir o saldo com fontes renováveis.",
        src: "autoral"
      },
      {
        id: "conforto-eficiencia-certificacoes-7",
        q: "O LEED (Leadership in Energy and Environmental Design) é um sistema de certificação criado pelo:",
        options: ["Inmetro", "Instituto Brasileiro de Arquitetos", "Conselho Nacional do Meio Ambiente", "Fundação Vanzolini", "U.S. Green Building Council (USGBC)"],
        answer: 4,
        hint: "A sigla do conselho começa com US.",
        exp: "O LEED foi criado pelo U.S. Green Building Council e é aplicado no Brasil com apoio do Green Building Council Brasil.",
        src: "autoral"
      },
      {
        id: "conforto-eficiencia-certificacoes-8",
        q: "A ordem crescente dos níveis de certificação do LEED é:",
        options: ["Platinum, Gold, Silver, Certified", "Certified, Silver, Gold, Platinum", "Bronze, Prata, Ouro", "Bom, Superior, Excelente", "Silver, Certified, Platinum, Gold"],
        answer: 1,
        hint: "Termina no nível mais alto, Platinum.",
        exp: "Os níveis do LEED são Certified, Silver, Gold e Platinum, conforme a pontuação obtida.",
        src: "autoral"
      },
      {
        id: "conforto-eficiencia-certificacoes-9",
        q: "A certificação AQUA-HQE, aplicada no Brasil, é concedida pela:",
        options: ["Caixa Econômica Federal", "Fundação Vanzolini, a partir do referencial francês HQE", "Eletrobras, por meio do Procel", "Associação Brasileira de Normas Técnicas", "Ministério das Cidades"],
        answer: 1,
        hint: "A fundação é ligada à USP e à engenharia de produção.",
        exp: "O AQUA-HQE é a adaptação brasileira do referencial francês HQE (Haute Qualité Environnementale), concedida pela Fundação Vanzolini.",
        src: "autoral"
      },
      {
        id: "conforto-eficiencia-certificacoes-10",
        q: "O Selo Casa Azul, criado pela Caixa Econômica Federal, classifica os projetos nos níveis:",
        options: ["Certified, Silver, Gold e Platinum", "A a E", "Bom, Superior e Excelente", "Básico, Intermediário e Superior", "Bronze, Prata e Ouro"],
        answer: 4,
        hint: "Nomes de medalhas.",
        exp: "O Selo Casa Azul tem os níveis Bronze, Prata e Ouro, em categorias como qualidade urbana, eficiência energética, gestão da água e práticas sociais.",
        src: "autoral"
      }
    ]
  },
  {
    id: "conforto-nbr15575",
    name: "NBR 15575: desempenho habitacional",
    topic: "NBR 15575 (térmico, acústico e lumínico)",
    resumo: "A NBR 15575 (Edificações habitacionais: desempenho) tem seis partes: 1 requisitos gerais, 2 sistemas estruturais, 3 pisos, 4 vedações verticais, 5 coberturas e 6 sistemas hidrossanitários. Há três níveis: mínimo (M, obrigatório), intermediário (I) e superior (S). Habitabilidade inclui desempenho térmico, acústico e lumínico. O térmico pode ser avaliado por procedimento simplificado, medição ou simulação computacional. Iluminação natural em sala e dormitório: mínimo de 60 lux.",
    questions: [
      {
        id: "conforto-nbr15575-1",
        q: "A NBR 15575 é a norma que estabelece requisitos de desempenho para:",
        options: ["obras viárias e pontes", "edificações habitacionais, organizada em seis partes", "apenas edifícios comerciais", "instalações elétricas de baixa tensão", "somente o sistema estrutural"],
        answer: 1,
        hint: "Habitação.",
        exp: "A NBR 15575 trata do desempenho de edificações habitacionais, em seis partes: requisitos gerais, estruturas, pisos, vedações, coberturas e sistemas hidrossanitários.",
        src: "autoral"
      },
      {
        id: "conforto-nbr15575-2",
        q: "Os níveis de desempenho da NBR 15575 são:",
        options: ["A, B e C, sendo todos obrigatórios", "Bronze, Prata e Ouro", "baixo, médio e alto, todos facultativos", "mínimo (obrigatório), intermediário e superior", "apenas o superior é exigido"],
        answer: 3,
        hint: "M, I e S.",
        exp: "Os níveis são mínimo (M), intermediário (I) e superior (S). O atendimento ao nível mínimo é obrigatório.",
        src: "autoral"
      },
      {
        id: "conforto-nbr15575-3",
        q: "Entre os requisitos de habitabilidade da NBR 15575, estão os desempenhos:",
        options: ["apenas estrutural e de incêndio", "térmico, acústico e lumínico, entre outros", "somente econômico e financeiro", "apenas o de acabamento estético", "somente o de custo de manutenção"],
        answer: 1,
        hint: "Conforto do usuário.",
        exp: "A habitabilidade engloba estanqueidade, desempenho térmico, acústico, lumínico, saúde, higiene, qualidade do ar, funcionalidade e acessibilidade, entre outros.",
        src: "autoral"
      },
      {
        id: "conforto-nbr15575-4",
        q: "Para avaliar o desempenho térmico de uma habitação, a NBR 15575 admite os procedimentos de:",
        options: ["apenas consulta a catálogos de fabricantes", "somente inspeção visual", "apenas avaliação por questionário aos moradores", "avaliação por tabela de preços", "simplificado, medição in loco e simulação computacional"],
        answer: 4,
        hint: "Há uma via simples, uma medida e uma calculada.",
        exp: "A norma admite o procedimento simplificado (normativo), a medição in loco e a simulação computacional.",
        src: "autoral"
      },
      {
        id: "conforto-nbr15575-5",
        q: "O nível mínimo de iluminância natural exigido pela NBR 15575-1 em salas de estar e dormitórios é de:",
        options: ["60 lux", "300 lux", "500 lux", "20 lux", "1000 lux"],
        answer: 0,
        hint: "É bem menor que o exigido em escritórios.",
        exp: "Para sala de estar e dormitório, o nível mínimo é de 60 lux (90 lux no intermediário e 120 lux no superior).",
        src: "autoral"
      }
    ]
  },
  {
    id: "conforto-provas-furb",
    name: "Provas reais da FURB",
    topic: "Questões de provas anteriores",
    resumo: "Questões reais de conforto ambiental das provas FURB de 2026 e Blumenau 2021. A banca cobra iluminação zenital (domos e claraboias), estratégias por zona bioclimática em guias recentes do governo federal e elementos do conforto ambiental urbano.",
    questions: [
      {
        id: "conforto-provas-furb-1",
        q: "O Guia de Referência Unidades de Saúde Resilientes a Eventos Extremos (2025), do Ministério da Saúde, estabelece diretrizes para a construção e a adaptação de estabelecimentos assistenciais de saúde, considerando as Zonas Bioclimáticas Brasileiras. Para a Zona Bioclimática 2M (fria, com inverno moderado), na qual se insere o município de Governador Celso Ramos/SC e cujos riscos predominantes são tornados de menor intensidade, tempestades e variações térmicas, analise as estratégias e registre V, para verdadeira, e F, para falsa: I. Estrutura com detalhamento especial para cargas de vento. II. Ventilação unilateral controlada. III. Coberturas metálicas ancoradas \"antiarrancamento\". IV. Espelhos d'água ou pátios sombreados para microclima. Assinale a sequência correta (I, II, III, IV):",
        options: [
          "V − V − F − V.",
          "F − V − F − V.",
          "F − F − V − F.",
          "V − F − V − F.",
          "V − V − F − F."
        ],
        answer: 3,
        hint: "Pense no risco principal da zona: vento forte e tempestades.",
        exp: "Gabarito da banca: são indicadas as estratégias ligadas ao risco de vento (estrutura detalhada para cargas de vento e coberturas ancoradas contra arrancamento). Ventilação unilateral controlada e espelhos d'água ou pátios sombreados não constam como estratégias indicadas para essa zona.",
        src: "FURB Edital 001/2026 (31/05/2026), questão 30 (resposta marcada na prova)"
      },
      {
        id: "conforto-provas-furb-2",
        q: "Analise as asserções e a relação proposta entre elas: I. Os domos são fontes de iluminação zenital construídas por aberturas envidraçadas no telhado. Um problema comum a todos os domos é a maior incidência de luz e calor no verão e a menor incidência no inverno, em função da geometria solar. Dessa forma, claraboias devem ser utilizadas no lugar de domos sempre que possível. PORQUE II. As claraboias cumprem a mesma função dos domos, porém são mais facilmente sombreadas quando necessário e permitem melhor distribuição da luz ao longo do ano, pois podem ser orientadas de forma a aproveitar melhor a luz no inverno e evitá-la no verão. Assinale a alternativa correta:",
        options: [
          "As asserções I e II são proposições verdadeiras e a II é uma justificativa correta da I.",
          "A asserção I é uma proposição falsa e a II é uma proposição verdadeira.",
          "As asserções I e II são proposições falsas.",
          "As asserções I e II são proposições verdadeiras, mas a II não é uma justificativa correta da I.",
          "A asserção I é uma proposição verdadeira e a II é uma proposição falsa."
        ],
        answer: 0,
        hint: "A segunda asserção explica por que a primeira recomendação faz sentido.",
        exp: "Gabarito da banca: as duas são verdadeiras e a II justifica a I. Domos recebem mais sol no verão e menos no inverno; as claraboias podem ser orientadas e sombreadas, distribuindo melhor a luz ao longo do ano, e por isso são preferíveis.",
        src: "FURB Edital 001/2026 (31/05/2026), questão 36 (resposta marcada na prova)"
      },
      {
        id: "conforto-provas-furb-3",
        q: "Os projetos arquitetônicos têm grande importância para a minimização dos impactos ambientais que podem ser ocasionados por uma edificação. Nesse sentido, assinale a alternativa que apresenta elementos mínimos presentes em um Sistema de Conforto Ambiental Urbano (SCAU):",
        options: [
          "Elementos de infraestrutura verde (resiliência e permeabilidade), elementos vinculados ao desempenho acústico, térmico e visual, entre outros.",
          "Elementos vinculados à preservação do patrimônio cultural arquitetônico e elementos de prevenção em áreas de risco.",
          "Elementos de sinalização e acessibilidade, elementos de apoio ao mobiliário urbano, entre outros.",
          "Elementos vinculados à preservação de áreas de conservação e à preservação do patrimônio cultural arquitetônico.",
          "Elementos de infraestrutura verde (resiliência e permeabilidade) e elementos de prevenção em áreas de risco."
        ],
        answer: 0,
        hint: "O nome do sistema já diz: conforto ambiental (acústico, térmico, visual).",
        exp: "Gabarito da banca: um sistema de conforto ambiental urbano reúne infraestrutura verde (resiliência e permeabilidade) e elementos ligados ao desempenho acústico, térmico e visual.",
        src: "FURB Blumenau 2021, questão 46 (gabarito oficial)"
      }
    ]
  }
]);
