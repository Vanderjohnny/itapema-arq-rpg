RPG.add("portugues", [
  {
    id: "portugues-interpretacao",
    name: "Interpretação e pressupostos",
    topic: "Compreensão e interpretação de textos; pressupostos e subentendidos",
    resumo: "Compreender é captar o que o texto diz; interpretar é concluir o que ele permite inferir. Ideia central (tese) é o que o autor defende; as demais ideias a sustentam. Pressuposto é a informação implícita marcada por elementos da própria frase (deixar de, ainda, já, voltar a, até) e que continua valendo mesmo se a frase for negada. Subentendido é uma inferência do ouvinte; o falante pode negar que o disse. Cuidado com extrapolação (dizer mais que o texto), redução (dizer menos) e contradição do texto.",
    questions: [
      {
        id: "portugues-interpretacao-1",
        q: "“Pedro deixou de fumar.” Qual informação está pressuposta nessa frase?",
        options: ["Pedro nunca fumou.", "Pedro fumava antes.", "Pedro fuma menos agora.", "Pedro voltará a fumar.", "Pedro foi proibido de fumar."],
        answer: 1,
        hint: "Veja o verbo “deixar de”: ele marca o que acontecia antes.",
        exp: "“Deixar de” é marcador de pressuposto: só se deixa de fazer o que se fazia. A informação de que Pedro fumava antes permanece mesmo se a frase for negada.",
        src: "autoral"
      },
      {
        id: "portugues-interpretacao-2",
        q: "“Ainda moro em Itapema.” Qual é o pressuposto dessa frase?",
        options: ["Pretendo me mudar de Itapema.", "Itapema é a maior cidade da região.", "Nunca morei em outro lugar.", "Eu já morava em Itapema antes do momento da fala.", "Ninguém mais mora em Itapema."],
        answer: 3,
        hint: "Pense no que a palavra “ainda” indica sobre o passado.",
        exp: "“Ainda” pressupõe que a situação já existia antes e continua. A intenção de se mudar, se existisse, seria subentendida, não pressuposta.",
        src: "autoral"
      },
      {
        id: "portugues-interpretacao-3",
        q: "Sobre pressuposto e subentendido, assinale a alternativa correta:",
        options: ["O subentendido vem marcado por palavras da frase e o falante não pode negá-lo.", "O pressuposto depende apenas da opinião do leitor.", "O pressuposto é marcado por elementos linguísticos da frase; o subentendido é inferência do ouvinte e o falante pode negar tê-lo dito.", "Pressuposto e subentendido são sempre idênticos.", "O subentendido é a informação explícita no texto."],
        answer: 2,
        hint: "Um tem marca na frase; o outro nasce da cabeça de quem ouve.",
        exp: "O pressuposto é verificável na própria frase (ex.: “deixou de”). O subentendido é inferência do ouvinte, de responsabilidade dele, e o falante pode se defender dizendo que não afirmou aquilo.",
        src: "autoral"
      },
      {
        id: "portugues-interpretacao-4",
        q: "Alguém diz, ao lado de uma janela fechada: “Está abafado aqui, não?”. O subentendido mais provável é:",
        options: ["Uma informação sobre o clima da cidade.", "Uma dúvida sobre as horas.", "Uma crítica ao dono da casa.", "Uma ordem para desligar a luz.", "Um pedido sutil para abrir a janela."],
        answer: 4,
        hint: "O que se faz, na prática, para diminuir o abafamento?",
        exp: "A frase parece só um comentário, mas, no contexto, o ouvinte infere um pedido para abrir a janela. Isso é subentendido: não está dito, é deduzido.",
        src: "autoral"
      },
      {
        id: "portugues-interpretacao-5",
        q: "“A prefeitura adiou, pela terceira vez, a entrega da obra, prevista inicialmente para março.” Pode-se concluir do trecho que:",
        options: ["houve dois adiamentos anteriores da obra.", "a obra já foi entregue em março.", "a obra foi cancelada.", "a prefeitura nunca divulgou prazo algum.", "a entrega estava prevista para depois de março."],
        answer: 0,
        hint: "“Pela terceira vez” diz quantos adiamentos já houve.",
        exp: "“Pela terceira vez” indica o terceiro adiamento, logo houve dois antes. O prazo inicial era março; nada indica entrega ou cancelamento.",
        src: "autoral"
      },
      {
        id: "portugues-interpretacao-6",
        q: "Texto: “As cidades litorâneas crescem de forma acelerada no verão, o que sobrecarrega o saneamento e a mobilidade. Planejar a infraestrutura para a população flutuante, e não só para os moradores fixos, é condição para evitar o colapso dos serviços.” Analise: I. O texto defende que o planejamento considere também a população sazonal. II. O texto afirma que as cidades litorâneas jamais planejam o saneamento. III. O texto associa o crescimento de verão à sobrecarga de serviços. IV. O texto sugere que planejar só para os moradores fixos é suficiente. É correto o que se afirma em:",
        options: ["II, apenas.", "I, II e IV, apenas.", "III e IV, apenas.", "I, II, III e IV.", "I e III, apenas."],
        answer: 4,
        hint: "Desconfie de “jamais” e de afirmações que o texto contradiz.",
        exp: "I e III estão no texto. II extrapola (“jamais” não aparece) e IV contradiz o trecho, que diz que planejar só para os fixos não basta.",
        src: "autoral"
      },
      {
        id: "portugues-interpretacao-7",
        q: "Texto: “Calçadas com piso permeável reduzem alagamentos, favorecem a recarga do solo e amenizam o calor urbano. Por isso, as cidades deveriam adotá-las em suas obras novas.” A ideia central (tese) do trecho é:",
        options: ["O calor urbano é causado pelas calçadas.", "As cidades deveriam adotar calçadas permeáveis em obras novas.", "Os pisos permeáveis custam mais que os comuns.", "O solo urbano não consegue ser recarregado.", "Alagamentos ocorrem somente em calçadas."],
        answer: 1,
        hint: "A tese costuma vir depois de “por isso”: é a conclusão que o autor defende.",
        exp: "Os benefícios são argumentos; a tese é a recomendação final: adotar o piso permeável em obras novas. Custo não é mencionado.",
        src: "autoral"
      },
      {
        id: "portugues-interpretacao-8",
        q: "Ao interpretar um texto, comete-se extrapolação quando o leitor:",
        options: ["atribui ao texto ideias que ele não traz nem permite inferir.", "retoma informações escritas de forma explícita.", "identifica a tese defendida pelo autor.", "reconhece o tom irônico do trecho.", "relaciona o título ao conteúdo do texto."],
        answer: 0,
        hint: "Extrapolar é ir além do que está escrito.",
        exp: "Extrapolação é inventar informação sem apoio no texto. As demais alternativas descrevem procedimentos legítimos de compreensão.",
        src: "autoral"
      },
      {
        id: "portugues-interpretacao-9",
        q: "Texto “Gases nobres”: a Grécia Antiga admitia 4 elementos fundamentais; hoje se reconhecem 118 tipos de átomos. Cada elemento responde de modo particular à energia que absorve e a emite como luz, formando linhas espectrais (a “impressão digital” do elemento). Analise: I. A lista de elementos, antes de quatro, hoje passa de cem. II. Os quatro elementos gregos constituem tudo o que vemos e tocamos. III. Os gases nobres têm esse nome por serem superiores aos demais, como as famílias nobres. IV. As linhas espectrais são a forma como os elementos reagem à luz. V. Cada elemento reage de forma específica à energia que absorve. É correto o que se afirma em:",
        options: ["I, II, III, IV e V.", "I, II, III e V, apenas.", "IV, apenas.", "I e V, apenas.", "II, III e IV, apenas."],
        answer: 3,
        hint: "Confira se o texto realmente diz o que cada afirmativa atribui a ele.",
        exp: "I e V estão no texto. II inverte a ideia (tudo é combinação dos 118 elementos atuais), III inventa a razão do nome e IV erra: as linhas são a luz emitida, não a reação à luz.",
        src: "FURB Bombinhas 2024, questão 2 (adaptada)"
      },
      {
        id: "portugues-interpretacao-10",
        q: "“Ótimo, mais uma reunião que poderia ter sido um e-mail.” O sentido pretendido pelo falante é:",
        options: ["Elogio sincero à reunião.", "Convite para uma nova reunião.", "Crítica irônica à reunião, que seria dispensável.", "Agradecimento pelo envio do e-mail.", "Pedido de adiamento da reunião."],
        answer: 2,
        hint: "O “ótimo” combina com o resto da frase?",
        exp: "O elogio aparente (“ótimo”) contradiz a crítica final (“poderia ter sido um e-mail”). O sentido real é o oposto do literal: ironia.",
        src: "autoral"
      }
    ]
  },
  {
    id: "portugues-generos-linguagem",
    name: "Gêneros, tipos e funções",
    topic: "Gêneros e tipos textuais, função social, funções da linguagem, variação linguística",
    resumo: "Tipos textuais são estruturas: narrativo (ações no tempo), descritivo (características), dissertativo (expositivo informa; argumentativo defende tese), injuntivo (instrui, ordena). Gêneros são formas concretas ligadas a uma função social: notícia, artigo de opinião, edital, crônica, receita, carta. Funções da linguagem: referencial (informar, 3ª pessoa), emotiva (emoção do emissor), conativa (apelo ao receptor, imperativo), fática (testar o canal), metalinguística (o código explicando o código) e poética (cuidado com a forma). Variação pode ser histórica, geográfica, social e situacional (registro); adequação é escolher a variante certa para o contexto, sem preconceito linguístico.",
    questions: [
      {
        id: "portugues-generos-linguagem-1",
        q: "Associe a segunda coluna à primeira. Funções: (1) Emotiva; (2) Conativa; (3) Fática; (4) Metalinguística. Frases: (__) “Alô? Você está me ouvindo bem?”; (__) “Que saudade eu sinto de você!”; (__) “Compre hoje e ganhe desconto!”; (__) “‘Casa’ é um substantivo feminino.” A sequência correta é:",
        options: ["1 - 2 - 3 - 4.", "2 - 1 - 4 - 3.", "3 - 1 - 2 - 4.", "4 - 3 - 2 - 1.", "3 - 2 - 1 - 4."],
        answer: 2,
        hint: "Canal, emoção, apelo ao leitor e o código falando do código.",
        exp: "Testar a comunicação é função fática; expressar sentimento, emotiva; convencer o receptor, conativa; falar da própria língua, metalinguística.",
        src: "autoral"
      },
      {
        id: "portugues-generos-linguagem-2",
        q: "“Misture a farinha ao leite, leve ao fogo baixo e mexa até engrossar.” O tipo textual predominante é:",
        options: ["Injuntivo (instrucional).", "Narrativo.", "Descritivo.", "Dissertativo-argumentativo.", "Expositivo."],
        answer: 0,
        hint: "Os verbos estão no imperativo, dando instruções.",
        exp: "Textos que orientam o leitor a executar passos (receitas, manuais) são injuntivos, marcados pelo imperativo.",
        src: "autoral"
      },
      {
        id: "portugues-generos-linguagem-3",
        q: "Texto assinado por especialista, em primeira pessoa, que defende uma posição sobre tema polêmico com argumentos, publicado em jornal. O gênero é:",
        options: ["Notícia.", "Edital.", "Crônica.", "Verbete de dicionário.", "Artigo de opinião."],
        answer: 4,
        hint: "Quem defende ponto de vista com argumentos escreve que gênero?",
        exp: "O artigo de opinião é assinado, subjetivo e argumentativo. A notícia informa de forma impessoal; a crônica parte do cotidiano de modo literário.",
        src: "autoral"
      },
      {
        id: "portugues-generos-linguagem-4",
        q: "Qual gênero tem como função social principal comunicar oficialmente normas, prazos e condições de um concurso público?",
        options: ["Crônica.", "Edital.", "Receita.", "Charge.", "Carta pessoal."],
        answer: 1,
        hint: "É o documento que rege o concurso.",
        exp: "O edital é o gênero oficial que torna públicas as regras do certame. Cada gênero nasce de uma função social específica.",
        src: "autoral"
      },
      {
        id: "portugues-generos-linguagem-5",
        q: "“Mandioca”, “aipim” e “macaxeira” designam a mesma raiz. Esse fenômeno exemplifica variação linguística:",
        options: ["histórica.", "social.", "situacional.", "geográfica (regional).", "estilística individual."],
        answer: 3,
        hint: "A mudança de palavra acompanha a região do país.",
        exp: "Nomes diferentes para o mesmo referente conforme a região caracterizam variação geográfica (diatópica).",
        src: "autoral"
      },
      {
        id: "portugues-generos-linguagem-6",
        q: "É INCORRETO afirmar sobre variação linguística e adequação:",
        options: ["A escolha da variante depende do contexto, do interlocutor e da finalidade.", "A variante informal é errada em qualquer situação de comunicação.", "Em documentos oficiais, espera-se o uso da norma-padrão.", "Gírias são comuns entre jovens e fazem parte da variação.", "A variação histórica ocorre porque a língua muda com o tempo."],
        answer: 1,
        hint: "Procure a afirmação absoluta (“em qualquer situação”).",
        exp: "Não existe variante “errada” em si: existe variante inadequada ao contexto. A informal é adequada em conversas entre amigos, por exemplo.",
        src: "autoral"
      },
      {
        id: "portugues-generos-linguagem-7",
        q: "A função da linguagem em que a atenção recai sobre a própria forma da mensagem (sons, ritmo, imagens, escolha de palavras) é a:",
        options: ["Referencial.", "Fática.", "Emotiva.", "Poética.", "Conativa."],
        answer: 3,
        hint: "Pense em poesia, letras de música e slogans bem trabalhados.",
        exp: "Na função poética o foco é a construção da mensagem. A referencial foca o assunto; a emotiva, o emissor; a conativa, o receptor; a fática, o canal.",
        src: "autoral"
      },
      {
        id: "portugues-generos-linguagem-8",
        q: "O texto que apresenta uma tese, desenvolve argumentos para sustentá-la e termina com uma conclusão pertence ao tipo:",
        options: ["Dissertativo-argumentativo.", "Narrativo.", "Descritivo.", "Injuntivo.", "Dialogal."],
        answer: 0,
        hint: "Tese + argumentos + conclusão é a estrutura clássica de qual tipo?",
        exp: "A estrutura tese, argumentação e conclusão é própria da dissertação argumentativa, tipo exigido, por exemplo, em redações de concurso.",
        src: "autoral"
      },
      {
        id: "portugues-generos-linguagem-9",
        q: "Considere o texto de divulgação científica “Gases nobres: a química oculta dos elementos inertes”, que explica propriedades dos gases nobres, seus usos no cotidiano e o espectro luminoso. O tipo textual e a função da linguagem predominantes são, respectiva e corretamente:",
        options: ["Descritivo - Poética.", "Injuntivo - Metalinguística.", "Narrativo - Expressiva.", "Expositivo - Fática.", "Dissertativo - Denotativa."],
        answer: 4,
        hint: "O texto explica um assunto com objetividade, sem emoção.",
        exp: "Texto que expõe informações e explicações é dissertativo (expositivo); a linguagem objetiva, voltada ao assunto, é denotativa (referencial).",
        src: "FURB Bombinhas 2024, questão 5 (adaptada)"
      },
      {
        id: "portugues-generos-linguagem-10",
        q: "“A casa tinha paredes amarelas, janelas altas e um telhado de barro coberto de musgo.” O tipo textual predominante é:",
        options: ["Narrativo.", "Injuntivo.", "Descritivo.", "Argumentativo.", "Epistolar."],
        answer: 2,
        hint: "O trecho lista características, não ações.",
        exp: "Quando o texto apresenta características de um ser ou objeto, sem sequência de ações, o tipo é descritivo.",
        src: "autoral"
      }
    ]
  },
  {
    id: "portugues-semantica-figuras",
    name: "Sentido das palavras e figuras",
    topic: "Denotação e conotação, relações semânticas, polissemia, ambiguidade, figuras de linguagem",
    resumo: "Denotação é o sentido literal, de dicionário; conotação é o sentido figurado, dependente do contexto. Sinônimos têm sentido próximo; antônimos, oposto; hiperônimo é o termo mais amplo (móvel) e hipônimo o mais específico (cadeira). Polissemia é uma palavra com vários sentidos relacionados; ambiguidade é frase com dois sentidos possíveis. Figuras: metáfora, comparação, metonímia (parte pelo todo, autor pela obra), antítese (ideias opostas), hipérbole (exagero), eufemismo (suavização), ironia (dizer o contrário), prosopopeia (humanizar o não humano), perífrase (expressão que designa algo, como “Cidade Luz”).",
    questions: [
      {
        id: "portugues-semantica-figuras-1",
        q: "Assinale a alternativa em que a palavra “raposa” ou a ideia expressa está em sentido denotativo:",
        options: ["Meu chefe é uma raposa.", "Ela tem um coração de pedra.", "O tempo voa quando estamos felizes.", "Aquele aluno é uma lâmpada.", "A raposa atravessou a estrada ao amanhecer."],
        answer: 4,
        hint: "Denotação é o sentido literal.",
        exp: "Só na última frase o animal é mencionado literalmente. Nas demais há sentido figurado (esperteza, frieza, rapidez, inteligência).",
        src: "autoral"
      },
      {
        id: "portugues-semantica-figuras-2",
        q: "Na relação entre “móvel” e os termos “cadeira”, “mesa” e “armário”, a palavra “móvel” é:",
        options: ["hipônimo.", "antônimo.", "hiperônimo.", "homônimo.", "parônimo."],
        answer: 2,
        hint: "Hiper = mais amplo; hipo = mais específico.",
        exp: "“Móvel” é o termo geral que abrange os demais; portanto, é hiperônimo. Cadeira, mesa e armário são seus hipônimos.",
        src: "autoral"
      },
      {
        id: "portugues-semantica-figuras-3",
        q: "Assinale o antônimo de “efêmero”:",
        options: ["Perene.", "Passageiro.", "Breve.", "Fugaz.", "Momentâneo."],
        answer: 0,
        hint: "Efêmero dura pouco; o antônimo dura muito.",
        exp: "“Efêmero” significa passageiro, de curta duração. Seu oposto é “perene” (duradouro). As demais são sinônimos de “efêmero”.",
        src: "autoral"
      },
      {
        id: "portugues-semantica-figuras-4",
        q: "“Pé da mesa”, “pé de alface” e “pé do morro” exemplificam o fenômeno semântico da:",
        options: ["sinonímia.", "paronímia.", "homonímia perfeita.", "polissemia.", "antonímia."],
        answer: 3,
        hint: "Uma só palavra, vários sentidos relacionados.",
        exp: "A palavra “pé” se estende a significados diferentes por semelhança com a parte do corpo: é polissemia.",
        src: "autoral"
      },
      {
        id: "portugues-semantica-figuras-5",
        q: "“Maria disse a Ana que seu irmão chegou.” A ambiguidade dessa frase decorre:",
        options: ["do uso incorreto da crase.", "do pronome possessivo “seu”, que pode se referir a Maria ou a Ana.", "da falta de acento gráfico.", "do tempo verbal no passado.", "de erro de concordância verbal."],
        answer: 1,
        hint: "De quem é o irmão?",
        exp: "O possessivo “seu” não deixa claro se o irmão é de Maria ou de Ana. Reescrever (“o irmão de Ana”) resolve a ambiguidade.",
        src: "autoral"
      },
      {
        id: "portugues-semantica-figuras-6",
        q: "Associe as figuras às frases. Figuras: (1) Metonímia; (2) Antítese; (3) Hipérbole; (4) Eufemismo. Frases: (__) “Estou morrendo de fome.”; (__) “Li Machado de Assis nas férias.”; (__) “Ela partiu dessa para melhor.”; (__) “Quando um ri, outro chora.” A sequência correta é:",
        options: ["1 - 2 - 3 - 4.", "3 - 4 - 1 - 2.", "2 - 1 - 4 - 3.", "3 - 1 - 4 - 2.", "4 - 3 - 2 - 1."],
        answer: 3,
        hint: "Exagero, autor pela obra, suavização da morte e oposição de ideias.",
        exp: "“Morrendo de fome” é exagero (hipérbole); “Machado” no lugar da obra é metonímia; “partiu dessa para melhor” suaviza a morte (eufemismo); rir x chorar são ideias opostas (antítese).",
        src: "autoral"
      },
      {
        id: "portugues-semantica-figuras-7",
        q: "“O vento sussurrava segredos às árvores.” A figura de linguagem predominante é:",
        options: ["Prosopopeia (personificação).", "Antítese.", "Hipérbole.", "Onomatopeia.", "Metonímia."],
        answer: 0,
        hint: "O vento age como uma pessoa.",
        exp: "Atribuir ações humanas (sussurrar, contar segredos) a elementos da natureza é prosopopeia, também chamada de personificação.",
        src: "autoral"
      },
      {
        id: "portugues-semantica-figuras-8",
        q: "“Mais um dia de trânsito parado: que maravilha!” A figura de linguagem presente é:",
        options: ["Eufemismo.", "Gradação.", "Ironia.", "Catacrese.", "Perífrase."],
        answer: 2,
        hint: "O falante diz o contrário do que pensa.",
        exp: "O elogio (“que maravilha”) é usado para criticar a situação. Dizer o oposto do que se pensa, com intenção crítica, é ironia.",
        src: "autoral"
      },
      {
        id: "portugues-semantica-figuras-9",
        q: "Leia o trecho: “Devido à sua relutância em reagir com outros elementos químicos, ganharam fama de ‘inertes’.” (referindo-se aos gases nobres). Podemos afirmar que há, no trecho, a figura de linguagem conhecida como:",
        options: ["Gradação.", "Antítese.", "Litote.", "Apóstrofe.", "Prosopopeia."],
        answer: 4,
        hint: "Quem costuma ter “relutância” e “fama”?",
        exp: "Atribuir a elementos químicos atitudes humanas (relutância) e reputação (fama) é prosopopeia, segundo o gabarito oficial.",
        src: "FURB Bombinhas 2024, questão 3 (adaptada)"
      },
      {
        id: "portugues-semantica-figuras-10",
        q: "Ao chamar Paris de “a Cidade Luz”, emprega-se a figura de linguagem denominada:",
        options: ["Pleonasmo.", "Perífrase (antonomásia).", "Silepse.", "Elipse.", "Anáfora."],
        answer: 1,
        hint: "Uma expressão no lugar do nome próprio.",
        exp: "Perífrase (ou antonomásia) é a expressão que substitui o nome de um ser ou lugar, destacando uma característica dele.",
        src: "autoral"
      }
    ]
  },
  {
    id: "portugues-coesao-argumentacao",
    name: "Coesão, coerência e conectivos",
    topic: "Coesão e coerência, referenciação, substituição, conectivos e operadores argumentativos, progressão textual",
    resumo: "Coesão é a ligação formal entre as partes do texto: referencial (pronomes, sinônimos, expressões nominais que retomam termos) e sequencial (conectivos). Anáfora retoma o que já foi dito; catáfora antecipa o que virá. Coerência é a lógica de sentido: um texto pode ter conectivos e ser incoerente. Progressão textual exige acrescentar informações novas, não só repetir. Conectivos: mas, porém, contudo (oposição); embora, ainda que (concessão); logo, portanto (conclusão); pois (explicação ou conclusão); porque, como (causa); se, caso (condição); ou seja (explicação); primeiro, em seguida, por fim (ordem).",
    questions: [
      {
        id: "portugues-coesao-argumentacao-1",
        q: "“O arquiteto entregou o projeto, e o cliente o aprovou.” O pronome “o” (depois de “cliente”) retoma “projeto”. Esse é um recurso de coesão:",
        options: ["referencial anafórica.", "referencial catafórica.", "sequencial por conectivo.", "lexical por sinonímia.", "por elipse."],
        answer: 0,
        hint: "O pronome aponta para algo já mencionado.",
        exp: "Quando um termo retoma outro que veio antes, há anáfora. O pronome oblíquo “o” substitui “o projeto” e evita repetição.",
        src: "autoral"
      },
      {
        id: "portugues-coesao-argumentacao-2",
        q: "Em “Imperceptíveis, mas onipresentes, os gases nobres permeiam nosso cotidiano”, a conjunção “mas” expressa ideia de:",
        options: ["Causa.", "Concessão.", "Conclusão.", "Oposição (adversidade).", "Condição."],
        answer: 3,
        hint: "Pode ser trocada por “porém” ou “contudo”.",
        exp: "“Mas” é conjunção coordenativa adversativa: contrapõe “imperceptíveis” a “onipresentes”. Concessão seria introduzida por “embora” ou “ainda que”.",
        src: "autoral (trecho de texto da FURB Bombinhas 2024)"
      },
      {
        id: "portugues-coesao-argumentacao-3",
        q: "“Embora estudasse muito, não foi aprovado.” O conectivo “embora” indica:",
        options: ["causa.", "concessão.", "finalidade.", "conclusão.", "proporção."],
        answer: 1,
        hint: "Há um fato que contraria a expectativa, sem impedi-la de ser dita.",
        exp: "“Embora” introduz concessão: estudar muito levaria à aprovação, mas o resultado foi o contrário.",
        src: "autoral"
      },
      {
        id: "portugues-coesao-argumentacao-4",
        q: "No texto “Circo passa a ser reconhecido por lei como cultura popular brasileira”, o 1º parágrafo traz “A atividade circense passou a ser reconhecida... A medida foi sancionada...” e o 2º traz “o setor passa a contar com maior respaldo...”. Sobre as expressões nominais como recurso de coesão, analise: I. “A atividade circense” e “o setor” retomam “Circo”, evitam repetição e permitem acrescentar informações, favorecendo a progressão. II. “A medida” retoma “lei” (do título), e seu uso foi um equívoco. III. Retomar um termo por outra expressão sempre prejudica a coesão. É correto o que se afirma em:",
        options: ["I, II e III.", "II e III, apenas.", "II, apenas.", "III, apenas.", "I, apenas."],
        answer: 4,
        hint: "Expressões nominais ajudam o texto; não são erros.",
        exp: "Expressões nominais retomam termos e acrescentam informação nova, o que favorece a coesão e a progressão. “A medida” é uma retomada adequada; II e III são falsas.",
        src: "FURB Edital 001/2026, questão 1 (adaptada; resposta conferida)"
      },
      {
        id: "portugues-coesao-argumentacao-5",
        q: "Assinale a alternativa em que o conectivo expressa relação lógica INADEQUADA:",
        options: ["Estudou muito, portanto foi aprovado.", "Embora estivesse cansado, concluiu o relatório.", "Fui aprovado, embora tenha estudado muito.", "Não compareceu à reunião porque estava doente.", "O prazo é curto; contudo, a equipe entregará no dia marcado."],
        answer: 2,
        hint: "“Embora” só faz sentido quando há contraste com a expectativa.",
        exp: "Estudar muito não contraria a aprovação, então a concessão (“embora”) é ilógica. Nas demais há relação coerente de conclusão, concessão, causa e oposição.",
        src: "autoral"
      },
      {
        id: "portugues-coesao-argumentacao-6",
        q: "“Primeiro, medimos o terreno; em seguida, desenhamos a planta; por fim, protocolamos o projeto.” As expressões destacadas organizam o texto por:",
        options: ["oposição.", "causa e consequência.", "ordenação temporal (sequência de etapas).", "concessão.", "comparação."],
        answer: 2,
        hint: "Elas numeram as etapas no tempo.",
        exp: "Primeiro, em seguida e por fim são marcadores de sequência: constroem a progressão do texto ordenando as ações.",
        src: "autoral"
      },
      {
        id: "portugues-coesao-argumentacao-7",
        q: "Associe a segunda coluna à primeira, que relaciona sentenças do texto “Transição demográfica” a efeitos de sentido: (1) Adição; (2) Conclusão; (3) Condição; (4) Explicação. Sentenças: (__) “Por conseguinte, a transição demográfica é o fenômeno de mudança de comportamento mais importante...”; (__) “Ou seja, em cerca de 200 anos a expectativa de vida foi multiplicada por 3 vezes.”; (__) “Por outro lado, a conquista da autodeterminação reprodutiva é essencial...”; (__) “Se a vida é o principal direito..., a extensão do tempo de vida é uma conquista fundamental.” A sequência correta é:",
        options: ["4 - 2 - 3 - 1.", "3 - 1 - 4 - 2.", "2 - 3 - 4 - 1.", "1 - 3 - 2 - 4.", "2 - 4 - 1 - 3."],
        answer: 4,
        hint: "Por conseguinte conclui; ou seja explica; se condiciona.",
        exp: "“Por conseguinte” = conclusão; “ou seja” = explicação; “por outro lado” acrescenta outro argumento (adição, conforme o gabarito); “se” = condição.",
        src: "FURB Edital 005/2023, questão 1 (adaptada)"
      },
      {
        id: "portugues-coesao-argumentacao-8",
        q: "Complete: “O prazo é curto; ______, a equipe entregará o projeto.”",
        options: ["logo", "contudo", "pois", "porque", "portanto"],
        answer: 1,
        hint: "A segunda parte contraria a expectativa criada pela primeira.",
        exp: "Prazo curto sugere atraso, mas a equipe entregará: há oposição, expressa por “contudo” (adversativa). “Logo” e “portanto” concluem; “porque” indica causa.",
        src: "autoral"
      },
      {
        id: "portugues-coesao-argumentacao-9",
        q: "“Só lhe digo isto: não desista.” O pronome demonstrativo “isto” é:",
        options: ["anafórico, pois retoma algo já dito.", "dêitico de tempo.", "relativo.", "catafórico, pois antecipa o que será dito.", "reflexivo."],
        answer: 3,
        hint: "O que “isto” aponta vem depois dos dois-pontos.",
        exp: "Catáfora é o recurso que antecipa um termo ou ideia que virá depois. Aqui, “isto” antecipa “não desista”.",
        src: "autoral"
      },
      {
        id: "portugues-coesao-argumentacao-10",
        q: "Sobre coesão e coerência, é correto afirmar que:",
        options: ["um texto pode ter coesão formal e, mesmo assim, ser incoerente.", "coesão e coerência são sinônimos.", "a coerência depende exclusivamente dos conectivos.", "sem pronomes, não há coesão em nenhum texto.", "a coesão é exigida apenas em textos poéticos."],
        answer: 0,
        hint: "Pense em “O sol é uma estrela, portanto os peixes respiram na água”.",
        exp: "Conectivos podem ligar ideias sem lógica entre si. A coesão é formal; a coerência é de sentido e depende de lógica e de conhecimento de mundo.",
        src: "autoral"
      }
    ]
  },
  {
    id: "portugues-ortografia-acentuacao",
    name: "Ortografia, acentos e porquês",
    topic: "Ortografia, acentuação gráfica, hífen e uso dos porquês",
    resumo: "Acentuam-se: proparoxítonas sempre; oxítonas em a, e, o (seguidas ou não de s) e em, ens; paroxítonas fora dessas terminações regulares (l, n, r, x, i, is, us, um, ão, ei, ps); hiatos com i ou u tônicos sozinhos na sílaba (saída, baú, país). Pelo Acordo, perderam o acento ideia, jiboia, voo, leem, veem e o trema. Porquês: por que (pergunta ou preposição + que), porque (resposta, causa), por quê (final de frase), porquê (substantivo, com artigo: o porquê). Hífen: prefixo terminado em vogal + palavra iniciada pela mesma vogal ou por h usa hífen (micro-ondas, anti-higiênico); com r ou s, dobra-se (antirracismo, ultrassom); com outra consoante, junta-se (semicírculo).",
    questions: [
      {
        id: "portugues-ortografia-acentuacao-1",
        q: "O vocábulo “concluída” é acentuado pela regra dos hiatos tônicos (i/u). Assinale a alternativa cujas palavras deveriam ser todas acentuadas pela mesma regra (acentos omitidos de propósito):",
        options: ["poetico - boemio - bau - paraiso", "juiz - raiz - juizes - raizes", "ruim - cafeina - ruido - saida", "egoismo - ciume - faisca - ruina", "proibição - destruição - reunião - sanduiche"],
        answer: 3,
        hint: "Procure i ou u tônicos, em hiato, sozinhos na sílaba.",
        exp: "Egoísmo, ciúme, faísca e ruína levam acento por hiato. Em “juiz” e “raiz” não há acento (i final seguido de z), nem em “ruim” (seguido de m).",
        src: "autoral"
      },
      {
        id: "portugues-ortografia-acentuacao-2",
        q: "Assim como “enxaimel”, assinale a alternativa em que todos os vocábulos devem ser escritos com X:",
        options: ["en___ada - en___ame - en___er", "en___ergar - en___oval - en___ugar", "en___aqueca - en___urrada - preen___imento", "en___ofre - en___uto - preen___er", "en___ente - en___aguar - en___arcar"],
        answer: 1,
        hint: "Palavras derivadas de “encher” usam CH.",
        exp: "Enxergar, enxoval e enxugar levam X. Nas demais há “encher” (preencher, preenchimento, enchente) ou “encharcar”, que se escrevem com CH.",
        src: "FURB Blumenau 2021, questão 10 (adaptada)"
      },
      {
        id: "portugues-ortografia-acentuacao-3",
        q: "Cada trecho usa uma forma dos porquês. Analise: I. “...o que eles ofereceram. Por que sim, a vida passa rápido.” II. “...eu quase não percebi porquê estava ocupado demais.” III. “É curioso pensar nisso, porque a pressa nos acostuma a acreditar que só os grandes momentos têm valor.” IV. “Talvez por que uma das descobertas mais desconcertantes seja esta: o tempo ganha velocidade.” Está correto o uso em:",
        options: ["I e IV, apenas.", "II e III, apenas.", "I, II, III e IV.", "I, II e IV, apenas.", "III, apenas."],
        answer: 4,
        hint: "Conjunção que indica causa ou explicação: tudo junto e sem acento.",
        exp: "Em I, II e IV o correto seria “porque” (resposta ou causa). Apenas em III o “porque” explicativo está bem empregado.",
        src: "FURB Edital 001/2026, questão 10 (adaptada; resposta conferida)"
      },
      {
        id: "portugues-ortografia-acentuacao-4",
        q: "Em qual alternativa TODAS as palavras, quando escritas corretamente, recebem acento gráfico? (os acentos foram omitidos)",
        options: ["heroi - papeis - tambem - saida", "ideia - voo - leem - enjoo", "ruim - juiz - rainha - paraiso", "para (verbo) - pelo - polo - pera", "agua - historia - mesmo - fosforo"],
        answer: 0,
        hint: "Pelo Acordo, ideia, voo e leem perderam o acento.",
        exp: "Herói, papéis, também e saída são acentuadas. Na segunda alternativa nenhuma tem acento; na terceira só “paraíso”; na quarta nenhuma; na quinta “mesmo” não leva.",
        src: "autoral"
      },
      {
        id: "portugues-ortografia-acentuacao-5",
        q: "Após o Acordo Ortográfico, qual das palavras abaixo NÃO recebe acento gráfico?",
        options: ["herói", "saúde", "ideia", "tênis", "cafeína"],
        answer: 2,
        hint: "Paroxítona com ditongo aberto “ei” perdeu o acento.",
        exp: "“Ideia” perdeu o acento (ditongo aberto em paroxítona). “Herói” é oxítona com ditongo aberto; “saúde” e “cafeína” têm hiato; “tênis” é paroxítona terminada em s.",
        src: "autoral"
      },
      {
        id: "portugues-ortografia-acentuacao-6",
        q: "Complete: “___ você não veio? Não sei o ___ da recusa. Ele saiu cedo ___ estava doente. Você saiu cedo ___?”",
        options: ["Por que - porquê - porque - por quê", "Porque - porquê - porque - por que", "Por que - por quê - por que - porquê", "Porquê - por que - por quê - porque", "Por quê - porque - porquê - por que"],
        answer: 0,
        hint: "Pergunta, substantivo, causa e pergunta no fim da frase.",
        exp: "“Por que” abre a pergunta; “o porquê” é substantivo; “porque” explica; “por quê” fecha a frase interrogativa.",
        src: "autoral"
      },
      {
        id: "portugues-ortografia-acentuacao-7",
        q: "Complete: “Daqui ___ dois meses a obra termina, e ela começou ___ três meses.”",
        options: ["há - há", "a - a", "a - há", "há - a", "à - há"],
        answer: 2,
        hint: "Futuro usa “a”; passado usa “há” (= faz).",
        exp: "Para tempo futuro, emprega-se a preposição “a” (daqui a dois meses); para tempo passado, o verbo “haver” (começou há três meses).",
        src: "autoral"
      },
      {
        id: "portugues-ortografia-acentuacao-8",
        q: "Complete: “Ele passou ___ durante o exame, mas não é um ___ aluno.”",
        options: ["mau - mal", "mau - mau", "mal - mal", "mais - mau", "mal - mau"],
        answer: 4,
        hint: "Mal se opõe a bem; mau se opõe a bom.",
        exp: "“Passou mal” (oposto de “bem”, advérbio) e “mau aluno” (oposto de “bom aluno”, adjetivo).",
        src: "autoral"
      },
      {
        id: "portugues-ortografia-acentuacao-9",
        q: "Assinale a alternativa em que o emprego do hífen está CORRETO:",
        options: ["anti-social", "micro-ondas", "ultra-som", "semi-círculo", "auto-escola"],
        answer: 1,
        hint: "Vogal final do prefixo igual à vogal inicial da palavra pede hífen.",
        exp: "Micro-ondas (o + o) leva hífen. As corretas das outras seriam antissocial, ultrassom, semicírculo e autoescola.",
        src: "autoral"
      },
      {
        id: "portugues-ortografia-acentuacao-10",
        q: "Complete as lacunas, na ordem: “Autora de livros ____, publicou crônicas para debater o ____, uma obra de ____ e um estudo sobre a ____ das escritoras negras.”",
        options: ["Infanto-juvenis − anti-racismo − não-ficção − sub-alternização", "Infanto juvenis − anti racismo − não ficção − subalternização", "Infantojuvenis − anti-racismo − não ficção − su-balternização", "Infantojuvenis − antirracismo − não ficção − subalternização", "Infanto-juvenis − antirracismo − não-ficção − subalternização"],
        answer: 3,
        hint: "Prefixo terminado em vogal + r dobra o r, sem hífen.",
        exp: "Infantojuvenis e subalternização se escrevem juntas; “anti” + r forma antirracismo; “não ficção” é grafado separado, conforme o gabarito.",
        src: "FURB Edital 001/2026, questão 7 (adaptada; resposta conferida)"
      }
    ]
  },
  {
    id: "portugues-formacao-palavras",
    name: "Formação de palavras",
    topic: "Estrutura e formação de palavras: derivação e composição",
    resumo: "Derivação cria palavras a partir de outra: prefixal (desleal), sufixal (lealdade), parassintética (prefixo e sufixo ao mesmo tempo, sem existir a forma só com um deles: entardecer), regressiva (reduz o verbo: ajuda, compra) e imprópria (muda de classe sem alterar a forma: o sim, o jantar). Composição junta radicais: justaposição (guarda-chuva, girassol) ou aglutinação (planalto, aguardente, vinagre), com perda de sons. Hibridismo une radicais de línguas diferentes (sociologia). Há ainda abreviação (foto, pneu), sigla e onomatopeia.",
    questions: [
      {
        id: "portugues-formacao-palavras-1",
        q: "Assinale a alternativa que contém uma palavra formada por derivação parassintética:",
        options: ["infelizmente", "entardecer", "desleal", "lealdade", "pontapé"],
        answer: 1,
        hint: "Prefixo e sufixo entram ao mesmo tempo; não existe “entarde” nem “tardecer”.",
        exp: "Em-tard-ecer: o prefixo en- e o sufixo -ecer foram acrescentados simultaneamente a “tarde”. Desleal é prefixal; lealdade, sufixal; pontapé, composição.",
        src: "autoral"
      },
      {
        id: "portugues-formacao-palavras-2",
        q: "Assinale a alternativa em que todas as palavras foram formadas por aglutinação:",
        options: ["guarda-chuva - couve-flor - beija-flor - passatempo", "girassol - pontapé - paraquedas - guarda-roupa", "planalto - guarda-chuva - vinagre - fidalgo", "planalto - aguardente - vinagre - fidalgo", "aguardente - girassol - couve-flor - passatempo"],
        answer: 3,
        hint: "Na aglutinação os radicais se fundem e perdem algum som.",
        exp: "Plano+alto, água+ardente, vinho+acre e filho+de+algo perderam fonemas na fusão. Girassol, guarda-chuva, couve-flor e similares são justaposição.",
        src: "autoral"
      },
      {
        id: "portugues-formacao-palavras-3",
        q: "Assinale a alternativa que contém apenas substantivos formados por derivação regressiva (deverbais):",
        options: ["ajuda - compra - choro - debate", "felicidade - bondade - maldade - lealdade", "impossível - infeliz - desfazer - reler", "guarda-chuva - girassol - planalto - vinagre", "pneu - foto - moto - quilo"],
        answer: 0,
        hint: "O substantivo nasce do verbo por redução: ajudar, ajuda.",
        exp: "Ajudar-ajuda, comprar-compra, chorar-choro e debater-debate: o verbo perde a terminação. As demais alternativas mostram sufixação, prefixação, composição e abreviação.",
        src: "autoral"
      },
      {
        id: "portugues-formacao-palavras-4",
        q: "Hibridismo é a formação de palavras com radicais de línguas diferentes. Assinale a alternativa que contém um hibridismo:",
        options: ["hipopótamo", "biblioteca", "filosofia", "geografia", "sociologia"],
        answer: 4,
        hint: "Um radical latino e outro grego.",
        exp: "Sociologia = socio (latim) + logia (grego). Hipopótamo, biblioteca, filosofia e geografia têm só radicais gregos.",
        src: "autoral"
      },
      {
        id: "portugues-formacao-palavras-5",
        q: "“O sim e o não também decidem uma vida.” Em “sim” e “não”, o processo de formação é:",
        options: ["derivação parassintética.", "composição por aglutinação.", "derivação imprópria (mudança de classe sem alterar a forma).", "derivação regressiva.", "hibridismo."],
        answer: 2,
        hint: "Advérbios que passaram a funcionar como substantivos.",
        exp: "Os advérbios “sim” e “não” foram substantivados pelo artigo, sem mudança na forma: derivação imprópria (conversão).",
        src: "autoral"
      }
    ]
  },
  {
    id: "portugues-classes-verbos",
    name: "Classes, verbos e pronomes",
    topic: "Classes gramaticais, tempos verbais e colocação pronominal",
    resumo: "As dez classes: substantivo, adjetivo, artigo, numeral, pronome, verbo, advérbio, preposição, conjunção e interjeição. A mesma palavra muda de classe conforme o contexto (“que” pode ser pronome relativo, conjunção ou advérbio). Formas nominais do verbo: infinitivo, gerúndio, particípio. Presente do indicativo pode indicar futuro certo, fato habitual ou condição; futuro do pretérito atenua pedidos (polidez). Subjuntivo: se eu vir, quando vier, se vissem. Colocação: próclise com palavras atrativas (não, que, quem, advérbio); ênclise no início da oração e com verbo no imperativo afirmativo; mesóclise só com futuro do presente ou do pretérito sem atrativo.",
    questions: [
      {
        id: "portugues-classes-verbos-1",
        q: "No texto sobre o enxaimel foram usados “rebocar”, “traduzindo” e “feita”. Respectiva e corretamente, são formas nominais:",
        options: ["Indicativo - Subjuntivo - Imperativo.", "Infinitivo pessoal - Gerundismo - Particípio passado irregular.", "Presente - Pretérito - Futuro.", "Primeira conjugação - Segunda conjugação - Terceira conjugação.", "Infinitivo - Gerúndio - Particípio passado."],
        answer: 4,
        hint: "Terminações -ar, -ndo e -ido/-ada.",
        exp: "Rebocar é infinitivo; traduzindo, gerúndio; feita, particípio passado. As três são formas nominais do verbo.",
        src: "FURB Blumenau 2021, questão 6 (adaptada)"
      },
      {
        id: "portugues-classes-verbos-2",
        q: "Considere os verbos do texto sobre Blumenau: “existia”, “teve”, “tinham”, “adotavam”, “eram”. Qual deles está no pretérito perfeito do indicativo?",
        options: ["Existia", "Tinham", "Teve", "Adotavam", "Eram"],
        answer: 2,
        hint: "O pretérito perfeito indica ação concluída; o imperfeito, ação em andamento no passado.",
        exp: "“Teve” indica fato concluído (pretérito perfeito). Existia, tinham, adotavam e eram terminam em -ia/-am/-vam e estão no pretérito imperfeito.",
        src: "FURB Blumenau 2021, questão 9 (adaptada)"
      },
      {
        id: "portugues-classes-verbos-3",
        q: "Associe os usos do presente do indicativo aos sentidos. Frases: 1. “A Terra realiza um movimento em torno de seu eixo, de cerca de 24 horas.” 2. “No dia 21 de junho, entramos no inverno.” 3. “Se você quer uma vida longa e ativa, precisa mudar seus hábitos.” 4. “Se, durante a viagem, eu me levanto às 5h para correr, minha irmã se aborreceria.” Sentidos: (__) futuro certo; (__) condição futura possível, mas incerta; (__) fato habitual ou atemporal; (__) condição de ação possível no passado. A sequência correta é:",
        options: ["2 − 1 − 3 − 4.", "2 − 3 − 1 − 4.", "4 − 1 − 2 − 3.", "3 − 2 − 4 − 1.", "1 − 2 − 3 − 4."],
        answer: 1,
        hint: "Verifique qual frase fala de uma data futura e qual fala de uma lei natural.",
        exp: "A frase 2 trata de data futura certa; a 3 traz condição incerta; a 1 é verdade atemporal; a 4 usa o presente para condição possível no passado.",
        src: "FURB Edital 001/2026, questão 3 (adaptada; resposta conferida)"
      },
      {
        id: "portugues-classes-verbos-4",
        q: "Assinale a alternativa em que a palavra “que” é pronome relativo:",
        options: ["O prédio que visitamos é antigo.", "Disse que viria.", "Está tão cansado que adormeceu.", "Que bela vista!", "Estude, que a prova é difícil."],
        answer: 0,
        hint: "O pronome relativo pode ser trocado por “o qual” e retoma um termo anterior.",
        exp: "“Que visitamos” = “o qual visitamos”, retomando “prédio”. Nas outras, “que” é conjunção integrante, consecutiva, intensificador e conjunção explicativa.",
        src: "autoral"
      },
      {
        id: "portugues-classes-verbos-5",
        q: "“Gostaria de falar com o diretor.” O futuro do pretérito, nessa frase, expressa:",
        options: ["fato já concluído.", "ordem direta.", "hábito no passado.", "polidez, atenuando um pedido.", "certeza absoluta no futuro."],
        answer: 3,
        hint: "Compare com “Quero falar com o diretor”.",
        exp: "O futuro do pretérito pode suavizar pedidos e opiniões. “Gostaria” soa mais educado que “quero”.",
        src: "autoral"
      },
      {
        id: "portugues-classes-verbos-6",
        q: "“...o relógio cujo mostrador é visto de longe.” A palavra “cujo” é:",
        options: ["pronome interrogativo.", "conjunção causal.", "pronome demonstrativo.", "pronome relativo possessivo, que concorda com o termo seguinte (mostrador).", "preposição."],
        answer: 3,
        hint: "Equivale a “do qual”: o mostrador do relógio.",
        exp: "“Cujo” é relativo e indica posse; concorda em gênero e número com o substantivo que vem depois (mostrador), não com o antecedente.",
        src: "autoral (trecho de texto da FURB Blumenau 2021)"
      },
      {
        id: "portugues-classes-verbos-7",
        q: "Complete: “Se eles ___ o erro, corrigiriam o laudo; quando você ___ o projeto, avise-me.”",
        options: ["viessem - ver", "vissem - vir", "vissem - ver", "vêssem - vir", "viessem - vir"],
        answer: 1,
        hint: "Verbo “ver”: imperfeito do subjuntivo e futuro do subjuntivo.",
        exp: "“Se eles vissem” (imperfeito do subjuntivo) e “quando você vir” (futuro do subjuntivo) são as formas corretas de “ver”.",
        src: "autoral"
      },
      {
        id: "portugues-classes-verbos-8",
        q: "Assinale a alternativa em que a colocação pronominal está INCORRETA segundo a norma-padrão:",
        options: ["Não se esqueça do prazo.", "Quem lhe disse isso?", "Disse-me que viria.", "Ele se arrependeu do erro.", "Me entregue o relatório."],
        answer: 4,
        hint: "A norma-padrão não inicia a frase com pronome oblíquo átono.",
        exp: "O correto seria “Entregue-me o relatório” (ênclise no imperativo afirmativo). As demais seguem as regras: palavra negativa, pronome interrogativo e ênclise.",
        src: "autoral"
      },
      {
        id: "portugues-classes-verbos-9",
        q: "Assinale a alternativa em que a mesóclise está empregada de forma correta:",
        options: ["Não contar-lhe-ei a verdade.", "Lhe contarei a verdade amanhã.", "Contar-lhe-ei a verdade amanhã.", "Contarei-lhe a verdade amanhã.", "Contando-lhe-ei a verdade amanhã."],
        answer: 2,
        hint: "Futuro do presente, no início da oração e sem palavra atrativa.",
        exp: "A mesóclise ocorre com futuro do presente ou do pretérito quando não há atrativo antes. Com “não”, usa-se próclise; ênclise em futuro não é permitida.",
        src: "autoral"
      },
      {
        id: "portugues-classes-verbos-10",
        q: "Em “Elas estão meio cansadas”, a palavra “meio” é:",
        options: ["advérbio, por isso invariável.", "adjetivo, por isso deveria concordar: “meias cansadas”.", "numeral fracionário.", "substantivo.", "pronome indefinido."],
        answer: 0,
        hint: "Ela modifica o adjetivo “cansadas”, com sentido de “um pouco”.",
        exp: "“Meio” = “um pouco”, advérbio que modifica o adjetivo e não varia. Só varia quando é numeral (meia hora, meia laranja).",
        src: "autoral"
      }
    ]
  },
  {
    id: "portugues-pontuacao",
    name: "Pontuação",
    topic: "Pontuação: vírgula, dois-pontos, aspas e outros sinais",
    resumo: "A vírgula isola aposto, vocativo, adjunto adverbial deslocado, oração adjetiva explicativa e orações coordenadas (exceto as ligadas por “e” com o mesmo sujeito), além de separar elementos de enumeração. Não se separa sujeito do verbo nem verbo do complemento. Oração adjetiva restritiva não leva vírgula; a explicativa leva. Dois-pontos anunciam enumeração, explicação ou citação, mas não podem separar o verbo do seu complemento. Aspas marcam citação, estrangeirismo, ironia e termos usados em outro sentido. Travessões duplos podem isolar aposto ou expressão intercalada.",
    questions: [
      {
        id: "portugues-pontuacao-1",
        q: "Associe a função da pontuação ao exemplo. Funções: (1) isolamento de adjunto; (2) isolamento de aposto; (3) enumeração. Exemplos: (__) “No cotidiano, a emissão luminosa intensa dos gases nobres é observada nos letreiros.”; (__) “Tudo o que vemos, tocamos e experimentamos é resultado da combinação desses 118 elementos.”; (__) “Essa estrutura organizacional − indiscutivelmente, uma das maiores conquistas da humanidade − fornece um mapa valioso.” A sequência correta é:",
        options: ["2 - 3 - 1.", "3 - 2 - 1.", "1 - 3 - 2.", "1 - 2 - 3.", "2 - 1 - 3."],
        answer: 2,
        hint: "Adjunto deslocado no início, verbos em série e termo explicativo entre travessões.",
        exp: "“No cotidiano,” é adjunto adverbial deslocado; “vemos, tocamos e experimentamos” é enumeração; o trecho entre travessões é aposto/intercalação explicativa.",
        src: "FURB Bombinhas 2024, questão 4 (adaptada)"
      },
      {
        id: "portugues-pontuacao-2",
        q: "Em qual alternativa a vírgula está empregada de forma INCORRETA?",
        options: ["O prefeito, anunciou novas obras.", "Itapema, cidade litorânea, atrai turistas.", "Em dezembro, a cidade recebe milhares de visitantes.", "Meus amigos, vamos começar.", "Estudou muito, mas não passou."],
        answer: 0,
        hint: "Não se separa o sujeito do verbo com vírgula isolada.",
        exp: "Na primeira, a vírgula separa o sujeito (“O prefeito”) do verbo. Nas demais, isolam aposto, adjunto deslocado, vocativo e conjunção adversativa.",
        src: "autoral"
      },
      {
        id: "portugues-pontuacao-3",
        q: "“Os arquitetos, que conhecem a norma, evitam erros.” As vírgulas indicam que a oração adjetiva é:",
        options: ["restritiva, e só alguns arquitetos conhecem a norma.", "coordenada aditiva.", "substantiva subjetiva.", "adverbial causal.", "explicativa, e todos os arquitetos conhecem a norma."],
        answer: 4,
        hint: "Sem as vírgulas, a ideia seria restringir a um grupo de arquitetos.",
        exp: "A oração adjetiva explicativa vem entre vírgulas e se refere a todo o grupo. A restritiva, sem vírgulas, limitaria o sentido a apenas alguns arquitetos.",
        src: "autoral"
      },
      {
        id: "portugues-pontuacao-4",
        q: "Em qual alternativa o uso dos dois-pontos está INCORRETO?",
        options: ["O projeto exige três documentos: planta, memorial e ART.", "O projeto exige: planta, memorial e ART.", "Ele disse: “A obra termina em maio.”", "Só desejo uma coisa: paz.", "Eis o resultado: aprovado."],
        answer: 1,
        hint: "Os dois-pontos não podem separar o verbo do seu complemento.",
        exp: "Em “exige: planta...” o sinal separa o verbo de seu objeto direto. Na alternativa correta há termo anunciador (“três documentos”) antes dos dois-pontos.",
        src: "autoral"
      },
      {
        id: "portugues-pontuacao-5",
        q: "“Meu ‘amigo’ nem apareceu na inauguração.” As aspas em “amigo” indicam:",
        options: ["citação textual de outro autor.", "palavra estrangeira.", "título de obra.", "ironia (sentido diferente do habitual).", "fala de personagem."],
        answer: 3,
        hint: "Quem não aparece dificilmente é um bom amigo.",
        exp: "As aspas sinalizam que a palavra foi usada em sentido irônico, diferente do que ela comumente denota.",
        src: "autoral"
      }
    ]
  },
  {
    id: "portugues-sintaxe-simples",
    name: "Termos da oração",
    topic: "Análise sintática do período simples: termos da oração",
    resumo: "Termos essenciais: sujeito (simples, composto, oculto, indeterminado ou inexistente) e predicado (verbal, nominal ou verbo-nominal). Sujeito inexistente: verbos de fenômeno da natureza, haver no sentido de existir e fazer indicando tempo. Indeterminado: verbo na 3ª pessoa do plural sem referente ou verbo + se (VTI, VI ou VL). Integrantes: objeto direto (sem preposição), objeto indireto (com preposição), complemento nominal (completa substantivo, adjetivo ou advérbio) e agente da passiva. Acessórios: adjunto adnominal, adjunto adverbial e aposto. Vocativo é termo à parte, de chamamento.",
    questions: [
      {
        id: "portugues-sintaxe-simples-1",
        q: "Assinale a alternativa que contém uma oração sem sujeito:",
        options: ["Venderam a casa ontem.", "Há muitas obras paradas na cidade.", "Alguém bateu à porta.", "Os alunos saíram cedo.", "Precisa-se de arquitetos."],
        answer: 1,
        hint: "O verbo “haver” no sentido de existir não tem sujeito.",
        exp: "“Há” = existem: verbo impessoal, oração sem sujeito. “Venderam” e “Precisa-se” têm sujeito indeterminado; as outras têm sujeito claro.",
        src: "autoral"
      },
      {
        id: "portugues-sintaxe-simples-2",
        q: "Em “Precisa-se de arquitetos.”, o sujeito é:",
        options: ["simples.", "composto.", "oculto.", "inexistente.", "indeterminado."],
        answer: 4,
        hint: "Verbo transitivo indireto + se, na 3ª pessoa do singular.",
        exp: "Com verbo transitivo indireto acompanhado de “se”, o verbo fica no singular e o sujeito é indeterminado (“de arquitetos” é objeto indireto).",
        src: "autoral"
      },
      {
        id: "portugues-sintaxe-simples-3",
        q: "“O diretor saiu irritado da reunião.” O predicado dessa oração é:",
        options: ["nominal.", "verbal.", "verbo-nominal.", "inexistente.", "passivo."],
        answer: 2,
        hint: "Há verbo de ação e um predicativo do sujeito.",
        exp: "“Saiu” é verbo significativo e “irritado” é predicativo do sujeito: o predicado tem dois núcleos, sendo verbo-nominal.",
        src: "autoral"
      },
      {
        id: "portugues-sintaxe-simples-4",
        q: "Em qual alternativa o termo entre colchetes é objeto indireto?",
        options: ["Os moradores confiam [na prefeitura].", "A banca elaborou [as questões].", "O engenheiro chegou [cedo].", "[O projeto] foi aprovado.", "Ela está [feliz]."],
        answer: 0,
        hint: "Procure o complemento do verbo que vem com preposição.",
        exp: "“Confiar em” é transitivo indireto, e “na prefeitura” é objeto indireto. “As questões” é objeto direto; “cedo”, adjunto adverbial; “O projeto”, sujeito; “feliz”, predicativo.",
        src: "autoral"
      },
      {
        id: "portugues-sintaxe-simples-5",
        q: "“O respeito às normas é fundamental.” O termo “às normas” exerce a função de:",
        options: ["objeto direto.", "objeto indireto.", "adjunto adnominal.", "complemento nominal.", "agente da passiva."],
        answer: 3,
        hint: "Ele completa o substantivo abstrato “respeito”.",
        exp: "O complemento nominal completa o sentido de substantivo, adjetivo ou advérbio e é introduzido por preposição. “Respeito” (quem respeita? às normas) pede esse complemento.",
        src: "autoral"
      },
      {
        id: "portugues-sintaxe-simples-6",
        q: "Sobre “O projeto da igreja foi feito por Gottfried Boehm.”, analise: I. A oração está na voz passiva, usada quando a ação ou o objeto (sujeito paciente) importa mais que o agente. II. A oração está na voz ativa, pois o sujeito pratica a ação. III. Na voz ativa, ficaria: “O projeto da igreja tinha sido feito por Gottfried Boehm.” É correto o que se afirma em:",
        options: ["III, apenas.", "II, apenas.", "I e III, apenas.", "I e II, apenas.", "I, apenas."],
        answer: 4,
        hint: "Quem pratica a ação aparece como agente da passiva (“por ...”).",
        exp: "“Foi feito por” é voz passiva analítica e o sujeito é paciente. A voz ativa seria “Gottfried Boehm fez o projeto da igreja”.",
        src: "autoral"
      },
      {
        id: "portugues-sintaxe-simples-7",
        q: "“Itapema, cidade litorânea de Santa Catarina, cresce a cada verão.” A expressão “cidade litorânea de Santa Catarina” é:",
        options: ["vocativo.", "adjunto adverbial.", "aposto explicativo.", "predicativo do sujeito.", "objeto direto."],
        answer: 2,
        hint: "Ela explica o termo anterior e vem entre vírgulas.",
        exp: "O aposto explica ou especifica um substantivo e aparece isolado por vírgulas. Vocativo seria um chamamento (“Itapema, venha!”).",
        src: "autoral"
      },
      {
        id: "portugues-sintaxe-simples-8",
        q: "“A banca considerou a questão difícil.” O termo “difícil” exerce a função de:",
        options: ["predicativo do objeto.", "predicativo do sujeito.", "adjunto adnominal.", "complemento nominal.", "adjunto adverbial."],
        answer: 0,
        hint: "A qualidade é atribuída à questão, que é objeto direto.",
        exp: "“Difícil” caracteriza “a questão”, objeto direto do verbo “considerar”: predicativo do objeto.",
        src: "autoral"
      },
      {
        id: "portugues-sintaxe-simples-9",
        q: "“Os técnicos vistoriaram o prédio com cuidado ontem.” Os termos “com cuidado” e “ontem” são adjuntos adverbiais de, respectivamente:",
        options: ["lugar e modo.", "causa e tempo.", "finalidade e lugar.", "modo e tempo.", "companhia e modo."],
        answer: 3,
        hint: "Como vistoriaram? Quando vistoriaram?",
        exp: "“Com cuidado” indica o modo; “ontem”, o tempo. Adjuntos adverbiais expressam circunstâncias da ação verbal.",
        src: "autoral"
      },
      {
        id: "portugues-sintaxe-simples-10",
        q: "“Chegaram ao local os fiscais e o engenheiro.” O sujeito da oração é:",
        options: ["simples e anteposto.", "composto e posposto.", "oculto.", "indeterminado.", "inexistente."],
        answer: 1,
        hint: "Quem chegou? E em que posição ele aparece em relação ao verbo?",
        exp: "Há dois núcleos (“fiscais” e “engenheiro”), portanto o sujeito é composto; ele vem depois do verbo, logo é posposto.",
        src: "autoral"
      }
    ]
  },
  {
    id: "portugues-periodo-composto",
    name: "Período composto",
    topic: "Orações coordenadas e subordinadas e seus valores semânticos",
    resumo: "Coordenadas são independentes: assindéticas (sem conectivo) ou sindéticas aditivas (e, nem), adversativas (mas, porém, contudo), alternativas (ou, ora), conclusivas (logo, portanto, pois depois do verbo) e explicativas (pois antes do verbo, porque). Subordinadas substantivas funcionam como substantivo (subjetiva, objetiva direta e indireta, completiva nominal, predicativa, apositiva). Adjetivas: restritiva (sem vírgula) e explicativa (com vírgula). Adverbiais: causal, consecutiva, concessiva, condicional, final, temporal, conformativa, comparativa e proporcional. Reduzidas têm verbo no infinitivo, gerúndio ou particípio.",
    questions: [
      {
        id: "portugues-periodo-composto-1",
        q: "Em qual alternativa a conjunção “pois” tem valor conclusivo?",
        options: ["Vamos embora, pois está tarde.", "Não saí, pois chovia muito.", "O prazo acabou, pois o sistema fechou.", "Está tarde; vamos, pois, embora.", "Estude, pois a prova é difícil."],
        answer: 3,
        hint: "“Pois” conclusivo vem depois do verbo, entre vírgulas.",
        exp: "Posposto ao verbo e isolado por vírgulas, “pois” equivale a “portanto”. Antes do verbo, tem valor explicativo.",
        src: "autoral"
      },
      {
        id: "portugues-periodo-composto-2",
        q: "“É necessário que todos cheguem cedo.” A oração “que todos cheguem cedo” é subordinada substantiva:",
        options: ["objetiva direta.", "subjetiva.", "completiva nominal.", "predicativa.", "apositiva."],
        answer: 1,
        hint: "Ela exerce a função de sujeito de “é necessário”.",
        exp: "“Que todos cheguem cedo” é o sujeito de “é necessário” (o que é necessário? isso). Verbo de ligação + adjetivo + que é típico de subjetiva.",
        src: "autoral"
      },
      {
        id: "portugues-periodo-composto-3",
        q: "“O engenheiro disse que a obra atrasaria.” A oração “que a obra atrasaria” é:",
        options: ["substantiva objetiva direta.", "adjetiva restritiva.", "adverbial causal.", "substantiva subjetiva.", "coordenada adversativa."],
        answer: 0,
        hint: "Ela completa o verbo “dizer”, sem preposição.",
        exp: "O que o engenheiro disse? Que a obra atrasaria: funciona como objeto direto, logo é substantiva objetiva direta.",
        src: "autoral"
      },
      {
        id: "portugues-periodo-composto-4",
        q: "Associe as orações adverbiais aos exemplos. Valores: (1) causal; (2) concessiva; (3) condicional; (4) final. Exemplos: (__) “Estude para que você seja aprovado.”; (__) “Como estava cansado, dormiu cedo.”; (__) “Se chover, ficaremos em casa.”; (__) “Ainda que chova, iremos ao evento.” A sequência correta é:",
        options: ["1 - 2 - 3 - 4.", "2 - 3 - 4 - 1.", "4 - 1 - 3 - 2.", "3 - 4 - 2 - 1.", "4 - 3 - 1 - 2."],
        answer: 2,
        hint: "Finalidade, causa, condição e contraste.",
        exp: "“Para que” indica finalidade; “como” (início), causa; “se”, condição; “ainda que”, concessão.",
        src: "autoral"
      },
      {
        id: "portugues-periodo-composto-5",
        q: "“Os projetos que foram entregues no prazo serão analisados.” A oração “que foram entregues no prazo” é:",
        options: ["adjetiva explicativa, pois se refere a todos os projetos.", "adverbial temporal.", "substantiva objetiva direta.", "coordenada sindética explicativa.", "adjetiva restritiva, pois limita quais projetos serão analisados."],
        answer: 4,
        hint: "Não há vírgulas, e a oração restringe o grupo.",
        exp: "Só os projetos entregues no prazo serão analisados: a oração delimita o antecedente, sem vírgulas. Essa é a adjetiva restritiva.",
        src: "autoral"
      },
      {
        id: "portugues-periodo-composto-6",
        q: "“À medida que o prédio subia, o custo aumentava.” A oração subordinada é adverbial:",
        options: ["proporcional.", "conformativa.", "comparativa.", "consecutiva.", "final."],
        answer: 0,
        hint: "Duas ações que crescem juntas, em proporção.",
        exp: "“À medida que”, “à proporção que” e “quanto mais... mais” introduzem oração proporcional, que indica ações simultâneas e graduais.",
        src: "autoral"
      },
      {
        id: "portugues-periodo-composto-7",
        q: "“Terminado o serviço, os operários saíram.” A oração destacada é:",
        options: ["desenvolvida causal.", "coordenada assindética.", "reduzida de particípio, de valor temporal.", "reduzida de gerúndio, de valor final.", "reduzida de infinitivo, de valor condicional."],
        answer: 2,
        hint: "Transforme em “Quando o serviço terminou”.",
        exp: "O verbo está no particípio (terminado) e equivale a “Quando o serviço foi terminado”: oração subordinada adverbial temporal reduzida de particípio.",
        src: "autoral"
      },
      {
        id: "portugues-periodo-composto-8",
        q: "“Estava tão cansado que adormeceu no ônibus.” A oração “que adormeceu no ônibus” é adverbial:",
        options: ["causal.", "concessiva.", "final.", "comparativa.", "consecutiva."],
        answer: 4,
        hint: "Expressa a consequência de uma intensidade (tão...que).",
        exp: "A estrutura “tão/tanto/tal... que” introduz consequência: oração subordinada adverbial consecutiva.",
        src: "autoral"
      },
      {
        id: "portugues-periodo-composto-9",
        q: "Leia: “Imperceptíveis, mas onipresentes, os gases nobres permeiam silenciosamente nosso cotidiano.” Marque V ou F: (__) O trecho é um período composto por subordinação. (__) “Imperceptíveis” desempenha o papel de sujeito. (__) Há um conectivo que estabelece a ideia de concessão. (__) “Imperceptíveis” e “onipresentes” são características atribuídas aos gases nobres. A sequência correta é:",
        options: ["V - F - V - F.", "F - F - F - V.", "F - F - V - V.", "V - V - F - F.", "F - V - V - F."],
        answer: 1,
        hint: "Conte os verbos e note que “mas” não é concessivo.",
        exp: "Só há um verbo (“permeiam”): período simples. O sujeito é “os gases nobres”; “mas” é adversativo. “Imperceptíveis” e “onipresentes” caracterizam os gases.",
        src: "FURB Bombinhas 2024, questão 1 (adaptada)"
      },
      {
        id: "portugues-periodo-composto-10",
        q: "Assinale o período composto por subordinação:",
        options: ["Cheguei, vi e venci.", "Estudei, mas não passei.", "Ou você fica, ou você sai.", "Disse que viria.", "Choveu; portanto, cancelamos o jogo."],
        answer: 3,
        hint: "Procure a oração que depende de outra para ter sentido completo.",
        exp: "“Que viria” é oração substantiva objetiva direta de “disse”. As outras alternativas ligam orações independentes (coordenação).",
        src: "autoral"
      }
    ]
  },
  {
    id: "portugues-concordancia-regencia-crase",
    name: "Concordância, regência e crase",
    topic: "Concordância nominal e verbal, regência nominal e verbal, crase",
    resumo: "Concordância verbal: o verbo concorda com o sujeito; haver (existir) e fazer (tempo) são impessoais e ficam no singular (Há problemas; Faz dois anos). Existir concorda com o sujeito (Existem problemas). Concordância nominal: adjetivo concorda com o substantivo; “é proibido, é necessário” ficam invariáveis quando o sujeito não tem artigo (É proibida a entrada). Regência: assistir (ver) e aspirar (almejar) pedem “a”; preferir se constrói com “a”; obedecer pede “a”. Regência nominal: alheio a, fiel a, aversão a, diferente de. Crase: preposição “a” + artigo “a(s)” ou pronomes aquele/aquela; obrigatória em horas (às 8h) e locuções femininas (à direita, às vezes); proibida antes de masculino, verbo e pronome pessoal.",
    questions: [
      {
        id: "portugues-concordancia-regencia-crase-1",
        q: "Complete com a(s) ou à(s): (1) Durante ___ Copa América de 2024, um árbitro desmaiou. (2) A partida começou ___ 17 horas. (3) Kansas City estará entre ___ dezesseis cidades-sede. (4) O Canadá venceu por 1 ___ 0. (5) O episódio chama ___ atenção. (6) Os jogos vão de 11 de junho ___ 19 de julho. A sequência correta é:",
        options: ["a − às − às − à − a − à.", "à − às − às − à − a − a.", "a − às − as − a − a − a.", "a − as − as − à − à − à.", "à − as − as − a − à − a."],
        answer: 2,
        hint: "Crase exige preposição + artigo; “durante” e “entre” não pedem preposição “a”.",
        exp: "Horas pedem “às”. Em “entre as” só há artigo. Em “1 a 0”, “chama a atenção” e “de ... a ...”, só há preposição, antes de número ou substantivo masculino, ou sem artigo.",
        src: "FURB Edital 001/2026, questão 9 (adaptada; resposta conferida)"
      },
      {
        id: "portugues-concordancia-regencia-crase-2",
        q: "Propositadamente, o acento indicativo de crase foi retirado das frases. Assinale o trecho em que deve ser empregada a crase:",
        options: ["O lançamento da pedra fundamental para a construção da igreja", "foi dada por concluída a construção em estilo moderno", "durante a tradicional festa do Espírito Santo", "A torre com 45 metros de altura", "sendo iluminado a noite"],
        answer: 4,
        hint: "Locuções adverbiais femininas de tempo pedem crase.",
        exp: "“À noite” é locução adverbial feminina e exige crase. Nos demais, há apenas artigo (“para a”, “durante a”, “A torre”) ou preposição “por”.",
        src: "autoral"
      },
      {
        id: "portugues-concordancia-regencia-crase-3",
        q: "Assinale a frase correta quanto à concordância verbal:",
        options: ["Fazem dois anos que moro aqui.", "Existem problemas no projeto.", "Houveram vários problemas.", "Haviam muitas pessoas na sala.", "Devem haver soluções."],
        answer: 1,
        hint: "Só “haver” (existir) e “fazer” (tempo) são impessoais.",
        exp: "“Existir” é pessoal e concorda com “problemas”. Já “faz”, “houve”, “havia” e “deve haver” ficam no singular, por serem impessoais.",
        src: "autoral"
      },
      {
        id: "portugues-concordancia-regencia-crase-4",
        q: "“A atividade circense passou a ser reconhecida como manifestação da cultura e da arte popular brasileira.” Analise: (__) Seria possível “brasileiras”, no plural feminino, pois o adjetivo se refere a dois substantivos femininos. (__) Em “O cinema e a música brasileiros são manifestações...”, o adjetivo está no masculino plural; poderia ficar no feminino singular, concordando com o mais próximo. (__) Em “O circo, o cinema e a música brasileira...”, o autor obrigatoriamente deveria usar o masculino plural para se referir aos três. A sequência correta é:",
        options: ["F − V − F.", "V − V − V.", "F − F − F.", "V − V − F.", "V − F − V."],
        answer: 3,
        hint: "A concordância com o substantivo mais próximo é permitida, sem ser obrigatória.",
        exp: "As duas primeiras são possibilidades válidas. A terceira é falsa: o adjetivo no feminino singular, concordando com o termo mais próximo, também pode se referir a todos os substantivos.",
        src: "FURB Edital 001/2026, questão 2 (adaptada; resposta conferida)"
      },
      {
        id: "portugues-concordancia-regencia-crase-5",
        q: "Assinale a frase correta quanto à concordância nominal:",
        options: ["É proibida a entrada de pessoas não autorizadas.", "É proibido a entrada de pessoas não autorizadas.", "Seguem anexo as plantas do projeto.", "Ela mesmo fez o trabalho.", "As crianças estão meias cansadas."],
        answer: 0,
        hint: "Com artigo antes do substantivo, “proibido” concorda com ele.",
        exp: "“A entrada” leva artigo, por isso “proibida”. Os corretos seriam “seguem anexas as plantas”, “ela mesma” e “meio cansadas” (advérbio, invariável).",
        src: "autoral"
      },
      {
        id: "portugues-concordancia-regencia-crase-6",
        q: "Assinale a alternativa correta quanto à regência do verbo “preferir”:",
        options: ["Prefiro mais teatro do que cinema.", "Prefiro teatro a cinema.", "Prefiro teatro do que cinema.", "Prefiro mais teatro que cinema.", "Prefiro teatro que cinema."],
        answer: 1,
        hint: "“Preferir” já traz a ideia de “mais”; liga-se por “a”.",
        exp: "Pela norma-padrão, preferir algo a outra coisa. Não se usa “mais”, “do que” nem “que” com esse verbo.",
        src: "autoral"
      },
      {
        id: "portugues-concordancia-regencia-crase-7",
        q: "Assinale a alternativa em que a regência está de acordo com a norma-padrão:",
        options: ["Assistimos o jogo pela televisão.", "Os candidatos aspiram o cargo de arquiteto.", "O fiscal obedeceu as normas.", "Os candidatos aspiram ao cargo de arquiteto.", "Prefiro cinema do que teatro."],
        answer: 3,
        hint: "Aspirar no sentido de almejar pede preposição “a”.",
        exp: "“Aspirar ao cargo” (almejar) é transitivo indireto. O correto das outras seria “assistimos ao jogo”, “obedeceu às normas” e “prefiro cinema a teatro”.",
        src: "autoral"
      },
      {
        id: "portugues-concordancia-regencia-crase-8",
        q: "Assinale a alternativa com a regência nominal correta:",
        options: ["Ele é alheio aos problemas da obra.", "Tenho aversão com barulho.", "Ela é fiel com os amigos.", "Este projeto é diferente que o anterior.", "Estou ansioso de ver o resultado."],
        answer: 0,
        hint: "Alheio pede “a”; diferente pede “de”.",
        exp: "As formas corretas das demais seriam “aversão a/por barulho”, “fiel aos amigos”, “diferente do anterior” e “ansioso por/para ver”.",
        src: "autoral"
      },
      {
        id: "portugues-concordancia-regencia-crase-9",
        q: "Em qual alternativa o acento indicativo de crase é obrigatório (acento omitido: preencher mentalmente)?",
        options: ["Fui a pé até o escritório.", "Começamos a estudar cedo.", "Entreguei o documento a diretora.", "Isso não interessa a nenhum candidato.", "Referiu-se a ela com respeito."],
        answer: 2,
        hint: "Procure preposição “a” (entregar a alguém) + artigo “a” (a diretora).",
        exp: "“Entreguei ... à diretora”: preposição exigida por “entregar” + artigo feminino. Não há crase antes de verbo, pronome indefinido ou pronome pessoal, nem em “a pé”.",
        src: "autoral"
      },
      {
        id: "portugues-concordancia-regencia-crase-10",
        q: "Assinale a alternativa em que o emprego da crase está INCORRETO:",
        options: ["Cheguei às oito horas.", "Referiu-se à secretária.", "Voltamos à cidade ao anoitecer.", "Ficou à direita do prédio.", "Pagou a compra à prazo."],
        answer: 4,
        hint: "Antes de palavra masculina não há artigo feminino.",
        exp: "“A prazo” não leva crase, pois “prazo” é masculino. Nas outras há preposição + artigo feminino ou locução adverbial feminina (“às oito horas”, “à direita”).",
        src: "autoral"
      }
    ]
  },
  {
    id: "portugues-provas-furb",
    name: "Provas reais da FURB",
    topic: "Questões de provas anteriores",
    resumo: "Questões reais de Língua Portuguesa das provas FURB de 2026 (Edital 001/2026), Blumenau 2021 e Edital 005/2023. A banca cobra concordância, ortografia e hífen, crase e classificação de tipo e gênero textual, quase sempre com excertos curtos e afirmativas para julgar.",
    questions: [
      {
        id: "portugues-provas-furb-1",
        q: "Analise as sentenças quanto à concordância dos verbos destacados: I. Tanto o malabarismo quanto a palhaçaria SÃO práticas da arte circense. II. FAZ parte da cultura brasileira não só o cinema como o circo. III. O circo, com seus artistas, LUTOU para que a arte fosse reconhecida como manifestação da cultura brasileira. IV. Nem o circo nem o grafite DEVERIAM ser excluídos do reconhecimento como arte popular no Brasil. Está correta a concordância dos verbos destacados em:",
        options: [
          "I e II, apenas.",
          "IV, apenas.",
          "I, II e III, apenas.",
          "I, II, III e IV.",
          "III e IV, apenas."
        ],
        answer: 3,
        hint: "Verifique cada sujeito: composto, correlação e sujeito simples.",
        exp: "Gabarito da banca: as quatro concordâncias estão corretas. Em I, a correlação \"tanto... quanto\" forma sujeito composto (plural). Em II, o verbo, anteposto ao sujeito composto, pode concordar com o termo mais próximo. Em III, o sujeito é \"O circo\" (singular). Em IV, \"nem... nem\" com sujeito anteposto admite o plural.",
        src: "FURB Edital 001/2026 (31/05/2026), questão 5 (resposta marcada na prova)"
      },
      {
        id: "portugues-provas-furb-2",
        q: "Complete as lacunas com a grafia correta quanto à ortografia e ao uso do hífen: \"Autora de obras diversas em gênero, em forma, que vão da crônica ao ensaio, passando pela dramaturgia e por livros ______ [...]. Entre as publicações recentes, destacam-se Vamos falar de relações raciais?: Crônicas para debater o ______ [...] e a autora acaba de lançar a ______ Quando borboletas furiosas se tornam mulheres negras: Nós e os livros [...] situações frequentes de exploração e ______ das escritoras negras.\" Assinale a alternativa que completa, correta e respectivamente, as lacunas:",
        options: [
          "Infanto-juvenis − anti-racismo − não-ficção − sub-alternização.",
          "Infanto juvenis − anti racismo − não ficção − subalternização.",
          "Infantojuvenis − anti-racismo − não ficção − su-balternização.",
          "Infantojuvenis − antirracismo − não ficção − subalternização.",
          "Infanto-juvenis − antirracismo − não-ficção − subalternização."
        ],
        answer: 3,
        hint: "Prefixo terminado em vogal diante de r: não há hífen e o r dobra.",
        exp: "Infantojuvenil e subalternização se escrevem sem hífen; antirracismo (anti + r) junta e dobra o r; \"não ficção\" é escrito sem hífen. Logo: infantojuvenis, antirracismo, não ficção, subalternização.",
        src: "FURB Edital 001/2026 (31/05/2026), questão 8 (resposta marcada na prova)"
      },
      {
        id: "portugues-provas-furb-3",
        q: "Analise as afirmações sobre o trecho: \"Nas primeiras décadas da Colônia Blumenau, as construções tinham características comuns às encontradas em determinadas regiões da atual Alemanha.\" I. A vírgula após \"Nas primeiras décadas da Colônia Blumenau\" marca a antecipação de um adjunto adverbial de lugar. II. A palavra \"décadas\" pode ter como sinônimo \"decênios\". III. É obrigatório o uso do sinal indicativo de crase em \"às encontradas\". É correto o que se afirma em:",
        options: [
          "III, apenas.",
          "I, apenas.",
          "I e II, apenas.",
          "II e III, apenas.",
          "I e III, apenas."
        ],
        answer: 3,
        hint: "\"Nas primeiras décadas\" indica quando, e não onde.",
        exp: "I é falsa: \"Nas primeiras décadas...\" é adjunto adverbial de tempo. II é verdadeira: década e decênio equivalem a dez anos. III é verdadeira: \"comuns\" rege a preposição a, que se funde com o artigo de \"as encontradas\" (às [aquelas] encontradas).",
        src: "FURB Blumenau 2021, questão 8 (gabarito oficial)"
      },
      {
        id: "portugues-provas-furb-4",
        q: "O texto \"Transição demográfica\" explica, com dados e argumentos, como a redução das taxas de mortalidade e de fecundidade ampliou a expectativa de vida e mudou o comportamento das populações. Considerando essas características, analise as asserções e a relação proposta entre elas: I. O texto pertence ao gênero notícia, pois tem a função de informar sobre um fato relevante acontecido na sociedade. PORQUE II. O tipo textual predominante no texto é o descritivo, pois há uma forte descrição do fenômeno da transição demográfica. Assinale a opção correta:",
        options: [
          "A asserção I é uma proposição verdadeira e a II é uma proposição falsa.",
          "As asserções I e II são proposições verdadeiras, mas a II não é uma justificativa correta da I.",
          "A asserção I é uma proposição falsa e a II é uma proposição verdadeira.",
          "As asserções I e II são proposições verdadeiras e a II é uma justificativa correta da I.",
          "As asserções I e II são proposições falsas."
        ],
        answer: 4,
        hint: "Pense no que o texto faz: expõe e defende uma ideia com argumentos.",
        exp: "Gabarito da banca: as duas asserções são falsas. O texto é um artigo de divulgação que expõe e argumenta (predomínio expositivo-argumentativo), e não uma notícia nem um texto predominantemente descritivo.",
        src: "FURB Edital 005/2023, questão 2 (gabarito oficial)"
      }
    ]
  }
]);
