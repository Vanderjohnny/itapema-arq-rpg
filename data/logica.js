RPG.add("logica", [
  {
    id: "logica-numeros-operacoes",
    name: "Números e operações",
    topic: "Inteiros, racionais, potências, MMC e MDC",
    resumo: "Ordem das operações: potências e raízes, depois multiplicação e divisão, depois soma e subtração (parênteses primeiro). Sinais: menos com menos na multiplicação ou divisão dá mais. Potências: a^m · a^n = a^(m+n); a^m ÷ a^n = a^(m−n); (a^m)^n = a^(m·n); a^0 = 1. Fração de um total: multiplique a fração pelo total; o que sobra é 1 menos a fração usada. MMC serve para eventos que se repetem juntos ou para dividir sem sobras; MDC serve para dividir em partes iguais e as maiores possíveis. Dízima periódica (0,444...) é racional: 0,444... = 4/9. Todo inteiro é racional; raiz quadrada de 2 é irracional.",
    questions: [
      {
        id: "logica-numeros-operacoes-1",
        q: "Em um centro de pesquisa, um procedimento técnico é composto por três etapas sucessivas. A primeira etapa dura 50 minutos. A segunda dura três meios (3/2) do tempo da primeira. A terceira dura 20 minutos a menos que a soma das duas primeiras. O tempo total do procedimento é igual a:",
        options: ["4 horas e 25 minutos.", "4 horas e 15 minutos.", "3 horas e 55 minutos.", "3 horas e 50 minutos.", "4 horas e 5 minutos."],
        answer: 3,
        hint: "Calcule cada etapa em minutos e some tudo no final.",
        exp: "1ª = 50 min; 2ª = 3/2 · 50 = 75 min; 3ª = (50 + 75) − 20 = 105 min. Total = 50 + 75 + 105 = 230 min = 3 h 50 min.",
        src: "FURB Edital 001/2026, questão 11 (resolvida pelo autor; sem gabarito oficial)"
      },
      {
        id: "logica-numeros-operacoes-2",
        q: "Uma confeiteira preparou 20 kg de massa. Pela manhã, usou dois quintos (2/5) da massa preparada. À tarde, usou mais 4 kg. A fração da massa preparada que sobrou foi de:",
        options: ["Um meio.", "Três quintos.", "Um quinto.", "Dois quintos.", "Três décimos."],
        answer: 3,
        hint: "Transforme 2/5 de 20 kg em quilos e subtraia do total.",
        exp: "Manhã: 2/5 · 20 = 8 kg. Usou 8 + 4 = 12 kg. Sobraram 20 − 12 = 8 kg, ou seja, 8/20 = 2/5.",
        src: "FURB Edital 001/2026, questão 15 (resolvida pelo autor; sem gabarito oficial)"
      },
      {
        id: "logica-numeros-operacoes-3",
        q: "Duas máquinas produziram um pedido. A mais antiga produziu dois quintos do pedido em 4 horas, e a outra produziu as 348 peças restantes. O total de peças do pedido é de:",
        options: ["560.", "580.", "487.", "556.", "550."],
        answer: 1,
        hint: "Se uma máquina fez 2/5, a outra fez que fração do pedido?",
        exp: "Restante = 1 − 2/5 = 3/5 do pedido = 348 peças. Logo 1/5 = 116 e o total = 5 · 116 = 580 peças.",
        src: "FURB Bombinhas 2024, questão 07 (gabarito oficial)"
      },
      {
        id: "logica-numeros-operacoes-4",
        q: "Serão entregues barras de chocolate a 100 funcionários, de modo que cada um receba a mesma quantidade e não sobrem barras. As barras são compradas em pacotes de uma dúzia. A menor quantidade de pacotes que a empresa deve comprar é:",
        options: ["15.", "30.", "20.", "25.", "10."],
        answer: 3,
        hint: "O total de barras deve ser múltiplo de 12 e de 100 ao mesmo tempo.",
        exp: "Procura-se o MMC(12, 100) = 300 barras. Como cada pacote tem 12 barras, 300 ÷ 12 = 25 pacotes (cada funcionário recebe 3 barras).",
        src: "FURB Bombinhas 2024, questão 08 (gabarito oficial)"
      },
      {
        id: "logica-numeros-operacoes-5",
        q: "Lucas quer trocar uma cédula de 200 reais por cédulas de 5, 20 e 50 reais. Ele quer o máximo possível de cédulas de 20 reais, mas recebendo pelo menos uma de cada uma das demais. O número de cédulas de 20 reais que ele deve receber é:",
        options: ["14.", "8.", "10.", "7.", "6."],
        answer: 3,
        hint: "Reserve primeiro uma nota de 50 e uma de 5; o resto vai para as de 20.",
        exp: "Reservando 1 nota de 50 e 1 de 5, sobram 145 reais. Com 7 notas de 20 (140) sobram 5, que fecham com mais uma nota de 5. Com 8 notas de 20 (160) já passaria de 200. Logo, 7.",
        src: "FURB Bombinhas 2024, questão 09 (gabarito oficial)"
      },
      {
        id: "logica-numeros-operacoes-6",
        q: "O valor da expressão (−3)² − 2 · (−4) + 10 ÷ (−5) é:",
        options: ["3.", "11.", "15.", "19.", "21."],
        answer: 2,
        hint: "Resolva primeiro a potência, depois multiplicações e divisões, respeitando os sinais.",
        exp: "(−3)² = 9; −2 · (−4) = +8; 10 ÷ (−5) = −2. Então 9 + 8 − 2 = 15.",
        src: "autoral"
      },
      {
        id: "logica-numeros-operacoes-7",
        q: "O valor de (2³)² ÷ 2⁴ + 3⁰ é:",
        options: ["5.", "4.", "3.", "9.", "17."],
        answer: 0,
        hint: "Lembre que (a^m)^n = a^(m·n) e que todo número não nulo elevado a zero vale 1.",
        exp: "(2³)² = 2⁶ = 64; 64 ÷ 2⁴ = 64 ÷ 16 = 4; 3⁰ = 1. Resultado: 4 + 1 = 5.",
        src: "autoral"
      },
      {
        id: "logica-numeros-operacoes-8",
        q: "O resultado de 0,5 + 3/4 − 1/3 × 1,5 é:",
        options: ["0,25.", "0,50.", "0,65.", "0,70.", "0,75."],
        answer: 4,
        hint: "Faça a multiplicação antes da soma e da subtração; 1,5 = 3/2.",
        exp: "1/3 × 1,5 = 1/3 × 3/2 = 1/2 = 0,5. Então 0,5 + 0,75 − 0,5 = 0,75.",
        src: "autoral"
      },
      {
        id: "logica-numeros-operacoes-9",
        q: "Um piso retangular de 180 cm por 120 cm será revestido com ladrilhos quadrados inteiros, todos iguais, sem cortes e sem sobras. O maior lado possível para cada ladrilho é:",
        options: ["20 cm.", "60 cm.", "40 cm.", "30 cm.", "90 cm."],
        answer: 1,
        hint: "O lado deve dividir 180 e 120 ao mesmo tempo, e queremos o maior: é o MDC.",
        exp: "MDC(180, 120) = 60 (180 = 3 · 60 e 120 = 2 · 60). O piso comporta 3 × 2 = 6 ladrilhos de 60 cm.",
        src: "autoral"
      },
      {
        id: "logica-numeros-operacoes-10",
        q: "Analise as afirmativas: I. Todo número inteiro é um número racional. II. A dízima periódica 0,444... é igual à fração 4/9. III. A raiz quadrada de 2 é um número racional. É correto o que se afirma em:",
        options: ["I, apenas.", "II, apenas.", "I e II, apenas.", "II e III, apenas.", "I, II e III."],
        answer: 2,
        hint: "Racional é o que pode ser escrito como fração de inteiros; a raiz de 2 não pode.",
        exp: "I é verdadeira (5 = 5/1). II é verdadeira (4/9 = 0,444...). III é falsa: a raiz quadrada de 2 é irracional (decimal infinito e não periódico).",
        src: "autoral"
      }
    ]
  },
  {
    id: "logica-razoes-proporcoes",
    name: "Razão, proporção e regra de três",
    topic: "Razões, divisão proporcional e regra de três",
    resumo: "Razão = a/b. Proporção: a/b = c/d, logo a·d = b·c (multiplicação em cruz). Escala 1:N: distância real = distância no desenho × N; para área, multiplique pelo quadrado de N. Divisão proporcional direta: some as razões, ache o valor da parte (total ÷ soma) e multiplique por cada razão. Divisão inversamente proporcional: use os inversos (1/6 e 1/7 viram 7 e 6). Regra de três: grandezas diretas multiplicam em linha; inversas (mais operários, menos dias) invertem a fração. Regra de três composta: compare cada grandeza com a que se quer descobrir e multiplique as razões. Trabalho em conjunto: some as taxas (1/t1 + 1/t2 = 1/t).",
    questions: [
      {
        id: "logica-razoes-proporcoes-1",
        q: "Uma indústria produziu peças metálicas para distribuir igualmente em 15 caixas. Depois, decidiu distribuir a mesma quantidade em apenas 12 caixas, de modo que cada uma passou a receber 40 peças a mais do que receberia no plano inicial. O número total de peças produzidas foi igual a:",
        options: ["2.600.", "3.000.", "3.200.", "2.800.", "2.400."],
        answer: 4,
        hint: "Escreva T/12 = T/15 + 40 e isole T.",
        exp: "T/12 − T/15 = 40 → T(5 − 4)/60 = 40 → T = 2.400. Conferência: 2.400/15 = 160 e 2.400/12 = 200 (40 a mais).",
        src: "FURB Edital 001/2026, questão 12 (resolvida pelo autor; sem gabarito oficial)"
      },
      {
        id: "logica-razoes-proporcoes-2",
        q: "Em um mapa na escala 1:50.000, a distância entre duas cidades mede 8 cm. A distância real entre elas é de:",
        options: ["0,4 km.", "2 km.", "4 km.", "40 km.", "8 km."],
        answer: 2,
        hint: "Multiplique por 50.000 e converta de centímetros para quilômetros (1 km = 100.000 cm).",
        exp: "8 cm × 50.000 = 400.000 cm. Como 1 km = 100.000 cm, a distância real é 4 km.",
        src: "autoral"
      },
      {
        id: "logica-razoes-proporcoes-3",
        q: "Um prêmio de R$ 6.000,00 será dividido entre A, B e C em partes diretamente proporcionais a 2, 3 e 5. A diferença entre a maior e a menor parte, em reais, é:",
        options: ["1.200.", "1.500.", "1.600.", "1.800.", "3.000."],
        answer: 3,
        hint: "A soma das razões é 10; descubra quanto vale cada unidade.",
        exp: "2 + 3 + 5 = 10, e 6.000 ÷ 10 = 600 por unidade. A = 1.200, B = 1.800, C = 3.000. Diferença: 3.000 − 1.200 = 1.800.",
        src: "autoral"
      },
      {
        id: "logica-razoes-proporcoes-4",
        q: "Dois irmãos, de 6 e 7 anos, dividirão R$ 910,00 em partes inversamente proporcionais às suas idades. O irmão de 6 anos receberá:",
        options: ["R$ 490,00.", "R$ 420,00.", "R$ 455,00.", "R$ 520,00.", "R$ 540,00."],
        answer: 0,
        hint: "Inversamente proporcional a 6 e 7 é o mesmo que diretamente proporcional a 1/6 e 1/7.",
        exp: "1/6 : 1/7 = 7 : 6. Soma = 13 e 910 ÷ 13 = 70. O de 6 anos recebe 7 · 70 = 490 (e o de 7 anos recebe 6 · 70 = 420).",
        src: "autoral"
      },
      {
        id: "logica-razoes-proporcoes-5",
        q: "Seis pedreiros constroem um muro em 15 dias, trabalhando no mesmo ritmo. Com 10 pedreiros no mesmo ritmo, o muro ficará pronto em:",
        options: ["6 dias.", "9 dias.", "10 dias.", "25 dias.", "12 dias."],
        answer: 1,
        hint: "Mais pedreiros, menos dias: grandezas inversamente proporcionais.",
        exp: "6 · 15 = 90 'pedreiros-dia' de trabalho. Com 10 pedreiros: 90 ÷ 10 = 9 dias.",
        src: "autoral"
      },
      {
        id: "logica-razoes-proporcoes-6",
        q: "Oito operários, trabalhando 5 horas por dia durante 6 dias, constroem 120 m de muro. Dez operários, trabalhando 6 horas por dia durante 6 dias, no mesmo ritmo, construirão:",
        options: ["150 m.", "160 m.", "170 m.", "180 m.", "200 m."],
        answer: 3,
        hint: "Multiplique operários × horas × dias para obter o trabalho total em cada caso.",
        exp: "Primeiro caso: 8 · 5 · 6 = 240 → 120 m (0,5 m por unidade). Segundo: 10 · 6 · 6 = 360 → 360 · 0,5 = 180 m. Todas as grandezas são diretamente proporcionais à obra.",
        src: "autoral"
      },
      {
        id: "logica-razoes-proporcoes-7",
        q: "Se 3 canetas iguais custam R$ 4,50, então 7 dessas canetas custam:",
        options: ["R$ 9,00.", "R$ 10,00.", "R$ 11,50.", "R$ 12,00.", "R$ 10,50."],
        answer: 4,
        hint: "Descubra o preço de uma caneta primeiro.",
        exp: "Uma caneta custa 4,50 ÷ 3 = 1,50. Sete canetas: 7 · 1,50 = 10,50. Na proporção: 3/4,50 = 7/x, logo x = 10,50.",
        src: "autoral"
      },
      {
        id: "logica-razoes-proporcoes-8",
        q: "Uma torneira enche um tanque em 6 horas e outra, sozinha, o enche em 12 horas. Abertas ao mesmo tempo, as duas encherão o tanque vazio em:",
        options: ["3 horas.", "3 horas e 30 minutos.", "4 horas.", "4 horas e 30 minutos.", "9 horas."],
        answer: 2,
        hint: "Some a parte do tanque que cada torneira enche em uma hora.",
        exp: "Em 1 hora: 1/6 + 1/12 = 3/12 = 1/4 do tanque. Logo, o tanque enche em 4 horas.",
        src: "autoral"
      },
      {
        id: "logica-razoes-proporcoes-9",
        q: "Analise as afirmativas: I. Se a/b = c/d, então a·d = b·c. II. Em grandezas inversamente proporcionais, o produto entre os valores correspondentes é constante. III. Dividir 90 em partes diretamente proporcionais a 2 e 3 resulta em 30 e 60. É correto o que se afirma em:",
        options: ["I, apenas.", "II, apenas.", "III, apenas.", "I e II, apenas.", "I, II e III."],
        answer: 3,
        hint: "Na III, some as razões (2 + 3) e divida 90 por essa soma.",
        exp: "I e II são verdadeiras (propriedade fundamental das proporções e definição de grandezas inversas). III é falsa: 90 ÷ 5 = 18, logo as partes são 36 e 54.",
        src: "autoral"
      },
      {
        id: "logica-razoes-proporcoes-10",
        q: "A razão entre as idades de um pai e de seu filho é 7:2. Sabendo que a soma das idades é 54 anos, a idade do filho é:",
        options: ["12 anos.", "14 anos.", "15 anos.", "16 anos.", "18 anos."],
        answer: 0,
        hint: "Pai = 7k e filho = 2k; some e ache k.",
        exp: "7k + 2k = 54 → k = 6. Filho = 2 · 6 = 12 anos e pai = 42 anos (42/12 = 7/2).",
        src: "autoral"
      }
    ]
  },
  {
    id: "logica-porcentagem-medias",
    name: "Porcentagem e médias",
    topic: "Porcentagem, acréscimos, descontos e médias",
    resumo: "Porcentagem: p% de N = N · p/100. Acréscimo de p%: multiplique por (1 + p/100); desconto de p%: multiplique por (1 − p/100). Variações sucessivas se multiplicam, não se somam: +20% e depois +10% = 1,2 · 1,1 = 1,32 (+32%). Variação percentual = (valor novo − valor antigo) ÷ valor antigo. Parte em relação ao total: parte ÷ total. Média aritmética simples = soma ÷ quantidade; soma = média · quantidade. Média ponderada = soma(valor · peso) ÷ soma dos pesos. Lucro = receita − custos.",
    questions: [
      {
        id: "logica-porcentagem-medias-1",
        q: "Uma distribuidora entregou 300 caixas na segunda-feira. Na terça-feira, o número de caixas entregues foi 40% menor que o da segunda-feira. Considerando os dois dias, a porcentagem de caixas entregues na terça-feira, em relação ao total, foi de:",
        options: ["45,0%.", "60,0%.", "62,5%.", "37,5%.", "40,0%."],
        answer: 3,
        hint: "Calcule as caixas de terça e divida pelo total dos dois dias.",
        exp: "Terça: 300 · 0,60 = 180 caixas. Total = 480. Percentual: 180/480 = 0,375 = 37,5%.",
        src: "FURB Edital 001/2026, questão 13 (resolvida pelo autor; sem gabarito oficial)"
      },
      {
        id: "logica-porcentagem-medias-2",
        q: "Helena comprou uma calça com valor de etiqueta de R$ 285,80 e recebeu um desconto de R$ 42,87. O percentual de desconto recebido foi de:",
        options: ["15%.", "13%.", "16%.", "12%.", "14%."],
        answer: 0,
        hint: "Percentual = desconto ÷ valor da etiqueta.",
        exp: "42,87 ÷ 285,80 = 0,15 = 15%. Conferência: 10% de 285,80 = 28,58 e 5% = 14,29; 28,58 + 14,29 = 42,87.",
        src: "FURB Bombinhas 2024, questão 06 (gabarito oficial)"
      },
      {
        id: "logica-porcentagem-medias-3",
        q: "Para publicar um livro, há custo de editoração de R$ 5.400,00 e custo de impressão de R$ 7,60 por livro. Se forem impressos 1.200 livros vendidos a R$ 50,00 cada, o lucro por livro, após deduzir os custos de editoração e impressão, será, em reais, de:",
        options: ["45,10.", "35,60.", "38,20.", "37,90.", "42,40."],
        answer: 3,
        hint: "Lucro total = receita − (editoração + impressão); depois divida por 1.200.",
        exp: "Impressão: 1.200 · 7,60 = 9.120. Custo total = 5.400 + 9.120 = 14.520. Receita = 60.000. Lucro = 45.480, e 45.480 ÷ 1.200 = 37,90 por livro.",
        src: "FURB Bombinhas 2024, questão 10 (gabarito oficial)"
      },
      {
        id: "logica-porcentagem-medias-4",
        q: "O preço de um material sofreu dois aumentos sucessivos: primeiro de 20% e depois de 10%. O aumento acumulado foi de:",
        options: ["30%.", "32%.", "31%.", "33%.", "35%."],
        answer: 1,
        hint: "Aumentos sucessivos se multiplicam: use os fatores 1,20 e 1,10.",
        exp: "1,20 · 1,10 = 1,32, ou seja, aumento acumulado de 32% (e não 30%, pois o segundo aumento incide sobre o valor já aumentado).",
        src: "autoral"
      },
      {
        id: "logica-porcentagem-medias-5",
        q: "Um produto custa R$ 250,00 e será vendido com desconto de 12%. O preço final é:",
        options: ["R$ 238,00.", "R$ 210,00.", "R$ 215,00.", "R$ 225,00.", "R$ 220,00."],
        answer: 4,
        hint: "Desconto de 12% equivale a pagar 88% do preço.",
        exp: "12% de 250 = 30, e 250 − 30 = 220. Pelo fator: 250 · 0,88 = 220.",
        src: "autoral"
      },
      {
        id: "logica-porcentagem-medias-6",
        q: "Um salário de R$ 2.400,00 passou para R$ 2.760,00. O aumento percentual foi de:",
        options: ["15%.", "12%.", "14%.", "16%.", "18%."],
        answer: 0,
        hint: "Variação percentual = aumento ÷ valor antigo.",
        exp: "Aumento = 2.760 − 2.400 = 360. 360 ÷ 2.400 = 0,15 = 15%.",
        src: "autoral"
      },
      {
        id: "logica-porcentagem-medias-7",
        q: "Um aluno obteve as notas 6,5; 7,0; 8,5 e 9,0 em quatro provas de mesmo peso. Sua média aritmética é:",
        options: ["7,25.", "7,50.", "7,75.", "8,00.", "8,25."],
        answer: 2,
        hint: "Some as notas e divida por 4.",
        exp: "6,5 + 7,0 + 8,5 + 9,0 = 31,0. Média = 31 ÷ 4 = 7,75.",
        src: "autoral"
      },
      {
        id: "logica-porcentagem-medias-8",
        q: "Em um concurso, as provas têm pesos 2, 3 e 5. Um candidato obteve notas 8, 6 e 7, respectivamente. Sua média ponderada é:",
        options: ["6,5.", "6,9.", "7,0.", "7,2.", "7,5."],
        answer: 1,
        hint: "Multiplique cada nota pelo peso, some e divida pela soma dos pesos (10).",
        exp: "(8 · 2 + 6 · 3 + 7 · 5) ÷ (2 + 3 + 5) = (16 + 18 + 35) ÷ 10 = 69 ÷ 10 = 6,9.",
        src: "autoral"
      },
      {
        id: "logica-porcentagem-medias-9",
        q: "A média aritmética de cinco números é 12. Se quatro deles somam 50, o quinto número é:",
        options: ["10.", "8.", "9.", "11.", "12."],
        answer: 0,
        hint: "Soma total = média × quantidade.",
        exp: "Soma dos cinco = 12 · 5 = 60. O quinto = 60 − 50 = 10.",
        src: "autoral"
      },
      {
        id: "logica-porcentagem-medias-10",
        q: "A média de idade de um grupo de 10 pessoas é 30 anos. Entra no grupo uma pessoa de 52 anos. A nova média de idade é:",
        options: ["31 anos.", "32 anos.", "33 anos.", "34 anos.", "35 anos."],
        answer: 1,
        hint: "Calcule a soma das idades antes e some a idade de quem entrou.",
        exp: "Soma inicial = 10 · 30 = 300. Nova soma = 300 + 52 = 352, com 11 pessoas. Nova média = 352 ÷ 11 = 32.",
        src: "autoral"
      }
    ]
  },
  {
    id: "logica-medidas-geometria",
    name: "Medidas e geometria",
    topic: "Sistema métrico, áreas, volumes e geometria plana",
    resumo: "Comprimento: 1 km = 1.000 m; 1 m = 100 cm. Área: 1 m² = 10.000 cm²; 1 ha = 10.000 m²; 1 km² = 1.000.000 m². Volume: 1 m³ = 1.000 litros; 1 dm³ = 1 litro; 1 L = 1.000 mL. Tempo: 1 h = 60 min = 3.600 s. Retângulo: área = base · altura; perímetro = 2 (b + h). Triângulo: área = b · h / 2. Pitágoras: a² = b² + c² (a é a hipotenusa). Círculo: área = π r²; circunferência = 2 π r. Paralelepípedo: V = a · b · c. Cilindro: V = π r² h. Em escala 1:N, comprimentos reais = desenho · N, e áreas reais = área do desenho · N².",
    questions: [
      {
        id: "logica-medidas-geometria-1",
        q: "Uma etapa de obra começou às 13h40min e terminou às 18h15min do mesmo dia. A duração dessa etapa foi de:",
        options: ["4 h 25 min.", "4 h 35 min.", "4 h 45 min.", "5 h 05 min.", "4 h 55 min."],
        answer: 1,
        hint: "De 13h40 até 18h40 são 5 horas; ajuste os 25 minutos de diferença.",
        exp: "De 13h40 a 18h40 = 5 h. Como terminou 25 min antes (18h15), a duração é 5 h − 25 min = 4 h 35 min.",
        src: "autoral"
      },
      {
        id: "logica-medidas-geometria-2",
        q: "Uma sala retangular de 5 m por 4 m será revestida com peças de cerâmica quadradas de 50 cm de lado. Desconsiderando perdas e rejuntes, o número de peças necessário é:",
        options: ["40.", "60.", "80.", "100.", "120."],
        answer: 2,
        hint: "Compare a área da sala com a área de uma peça, ambas em metros quadrados.",
        exp: "Área da sala = 5 · 4 = 20 m². Área de uma peça = 0,5 · 0,5 = 0,25 m². Quantidade = 20 ÷ 0,25 = 80 peças.",
        src: "autoral"
      },
      {
        id: "logica-medidas-geometria-3",
        q: "Um reservatório em forma de paralelepípedo mede 2 m de comprimento, 1,5 m de largura e 1 m de altura. Sua capacidade total, em litros, é:",
        options: ["300.", "2.000.", "4.500.", "3.000.", "30.000."],
        answer: 3,
        hint: "Calcule o volume em m³ e lembre que 1 m³ equivale a 1.000 litros.",
        exp: "V = 2 · 1,5 · 1 = 3 m³. Como 1 m³ = 1.000 L, a capacidade é 3.000 litros.",
        src: "autoral"
      },
      {
        id: "logica-medidas-geometria-4",
        q: "Um terreno tem 0,5 hectare. Sua área, em metros quadrados, é de:",
        options: ["5.000 m².", "500 m².", "50.000 m².", "50 m².", "5 m²."],
        answer: 0,
        hint: "Um hectare é a área de um quadrado de 100 m de lado.",
        exp: "1 ha = 100 m · 100 m = 10.000 m². Logo, 0,5 ha = 5.000 m².",
        src: "autoral"
      },
      {
        id: "logica-medidas-geometria-5",
        q: "Em uma planta na escala 1:100, um terreno retangular está desenhado com 8 cm por 5 cm. A área real do terreno é de:",
        options: ["4 m².", "40 m².", "400 m².", "4.000 m².", "0,4 m²."],
        answer: 1,
        hint: "Converta cada lado para o tamanho real antes de calcular a área.",
        exp: "Lados reais: 8 cm · 100 = 800 cm = 8 m e 5 cm · 100 = 500 cm = 5 m. Área = 8 · 5 = 40 m².",
        src: "autoral"
      },
      {
        id: "logica-medidas-geometria-6",
        q: "Um terreno retangular tem perímetro de 36 m e o lado maior é o dobro do lado menor. Sua área é de:",
        options: ["54 m².", "64 m².", "72 m².", "81 m².", "96 m²."],
        answer: 2,
        hint: "Chame o lado menor de x e o maior de 2x; o perímetro é 2 (x + 2x).",
        exp: "2 (x + 2x) = 36 → 6x = 36 → x = 6. Lados: 6 m e 12 m. Área = 6 · 12 = 72 m².",
        src: "autoral"
      },
      {
        id: "logica-medidas-geometria-7",
        q: "Uma escada de 5 m de comprimento está apoiada em uma parede vertical, com o pé afastado 3 m da parede. A altura que a escada atinge na parede é de:",
        options: ["2 m.", "3 m.", "3,5 m.", "4,5 m.", "4 m."],
        answer: 4,
        hint: "A escada é a hipotenusa de um triângulo retângulo.",
        exp: "Pitágoras: 5² = 3² + h² → h² = 25 − 9 = 16 → h = 4 m.",
        src: "autoral"
      },
      {
        id: "logica-medidas-geometria-8",
        q: "Usando π = 3,14, a área de um círculo de raio 10 cm é:",
        options: ["314 cm².", "62,8 cm².", "31,4 cm².", "628 cm².", "100 cm²."],
        answer: 0,
        hint: "Área do círculo = π · r².",
        exp: "A = 3,14 · 10² = 3,14 · 100 = 314 cm². (62,8 cm seria o comprimento da circunferência, não a área.)",
        src: "autoral"
      },
      {
        id: "logica-medidas-geometria-9",
        q: "Um reservatório cilíndrico tem raio da base de 2 m e altura de 3 m. Adotando π = 3, seu volume é:",
        options: ["12 m³.", "36 m³.", "18 m³.", "24 m³.", "72 m³."],
        answer: 1,
        hint: "V = π · r² · h.",
        exp: "V = 3 · 2² · 3 = 3 · 4 · 3 = 36 m³.",
        src: "autoral"
      },
      {
        id: "logica-medidas-geometria-10",
        q: "Assinale a alternativa INCORRETA sobre unidades de medida:",
        options: ["1 m³ equivale a 1.000 litros.", "1 hectare equivale a 10.000 m².", "1 km² equivale a 1.000 m².", "1 hora equivale a 3.600 segundos.", "1 dm³ equivale a 1 litro."],
        answer: 2,
        hint: "Para área, o fator de conversão é elevado ao quadrado: 1 km = 1.000 m.",
        exp: "1 km² = (1.000 m)² = 1.000.000 m². As demais alternativas estão corretas.",
        src: "autoral"
      }
    ]
  },
  {
    id: "logica-conjuntos-graficos",
    name: "Conjuntos, tabelas e gráficos",
    topic: "Operações com conjuntos e leitura de dados",
    resumo: "União (A ∪ B): elementos de A ou de B. Interseção (A ∩ B): elementos comuns. Diferença (A − B): está em A e não está em B. Fórmula essencial: n(A ∪ B) = n(A) + n(B) − n(A ∩ B). Quem não está em nenhum conjunto = total − n(A ∪ B). Só A = n(A) − n(A ∩ B). Comece sempre preenchendo a interseção no diagrama. Em tabelas, confira unidade e período e calcule média, variação e percentual com cuidado. Gráfico de setores: 360° = 100%; porcentagem = ângulo ÷ 360.",
    questions: [
      {
        id: "logica-conjuntos-graficos-1",
        q: "Em um grupo de 100 pessoas, 60 gostam de café, 45 gostam de chá e 20 gostam dos dois. O número de pessoas que não gostam de nenhuma das duas bebidas é:",
        options: ["5.", "10.", "15.", "20.", "25."],
        answer: 2,
        hint: "Use n(A ∪ B) = n(A) + n(B) − n(A ∩ B).",
        exp: "Gostam de pelo menos uma: 60 + 45 − 20 = 85. Não gostam de nenhuma: 100 − 85 = 15.",
        src: "autoral"
      },
      {
        id: "logica-conjuntos-graficos-2",
        q: "Sejam A = {1, 2, 3, 4, 5} e B = {4, 5, 6, 7}. O número de elementos do conjunto (A − B) ∪ (B − A) é:",
        options: ["2.", "3.", "4.", "5.", "7."],
        answer: 3,
        hint: "É o conjunto dos elementos que pertencem a apenas um dos dois conjuntos.",
        exp: "A − B = {1, 2, 3} e B − A = {6, 7}. A união é {1, 2, 3, 6, 7}, com 5 elementos.",
        src: "autoral"
      },
      {
        id: "logica-conjuntos-graficos-3",
        q: "Em uma turma, 24 alunos estudam inglês, 18 estudam espanhol e 6 estudam os dois idiomas. O número de alunos que estudam exatamente um desses idiomas é:",
        options: ["24.", "26.", "28.", "36.", "30."],
        answer: 4,
        hint: "Tire os 6 que estudam os dois de cada grupo antes de somar.",
        exp: "Só inglês = 24 − 6 = 18. Só espanhol = 18 − 6 = 12. Exatamente um idioma: 18 + 12 = 30.",
        src: "autoral"
      },
      {
        id: "logica-conjuntos-graficos-4",
        q: "Uma tabela mostra o número de obras fiscalizadas por mês: janeiro, 12; fevereiro, 18; março, 15; abril, 22; maio, 24. O número de meses em que as fiscalizações superaram a média do período é:",
        options: ["1.", "2.", "3.", "4.", "5."],
        answer: 1,
        hint: "Calcule primeiro a média dos cinco meses e compare mês a mês.",
        exp: "Soma = 12 + 18 + 15 + 22 + 24 = 91; média = 91 ÷ 5 = 18,2. Superam a média: abril (22) e maio (24). Fevereiro (18) fica abaixo. Resposta: 2 meses.",
        src: "autoral"
      },
      {
        id: "logica-conjuntos-graficos-5",
        q: "Um gráfico de setores mostra o meio de transporte de 250 pessoas entrevistadas. O setor 'transporte coletivo' mede 144° (de um total de 360°). O número de pessoas que usam transporte coletivo é:",
        options: ["100.", "90.", "80.", "110.", "144."],
        answer: 0,
        hint: "Descubra a porcentagem: ângulo do setor ÷ 360°.",
        exp: "144 ÷ 360 = 0,40 = 40%. Então 40% de 250 = 100 pessoas.",
        src: "autoral"
      }
    ]
  },
  {
    id: "logica-contagem-probabilidade",
    name: "Contagem e probabilidade",
    topic: "Análise combinatória básica e probabilidade",
    resumo: "Princípio multiplicativo: etapas independentes multiplicam suas possibilidades. Fatorial: n! = n · (n−1) · ... · 1. Permutação de n elementos: n!; com repetição, divida pelos fatoriais das repetições (PLANTA: 6!/2!). Arranjo (ordem importa): A(n,p) = n!/(n−p)!. Combinação (ordem não importa): C(n,p) = n!/[p!(n−p)!]. Probabilidade = casos favoráveis ÷ casos possíveis. Complementar: P(não A) = 1 − P(A). Eventos independentes: P(A e B) = P(A) · P(B). Na dúvida entre arranjo e combinação, pergunte: trocar a ordem muda o resultado?",
    questions: [
      {
        id: "logica-contagem-probabilidade-1",
        q: "Em uma caixa estão guardados cartões numerados de 1 a 20. Um deles será retirado ao acaso. A probabilidade de o número retirado ser múltiplo de 3 ou número par é igual a:",
        options: ["75%.", "80%.", "60%.", "65%.", "70%."],
        answer: 3,
        hint: "Conte os múltiplos de 3, os pares e subtraia os que estão nos dois grupos (múltiplos de 6).",
        exp: "Múltiplos de 3: 6 (3, 6, 9, 12, 15, 18). Pares: 10. Múltiplos de 6 (nos dois): 3. União: 6 + 10 − 3 = 13. Probabilidade: 13/20 = 65%.",
        src: "FURB Edital 001/2026, questão 14 (resolvida pelo autor; sem gabarito oficial)"
      },
      {
        id: "logica-contagem-probabilidade-2",
        q: "Uma pessoa tem 4 camisas, 3 calças e 2 pares de sapatos diferentes. O número de maneiras de se vestir usando uma peça de cada tipo é:",
        options: ["9.", "12.", "18.", "36.", "24."],
        answer: 4,
        hint: "Use o princípio multiplicativo.",
        exp: "4 · 3 · 2 = 24 combinações.",
        src: "autoral"
      },
      {
        id: "logica-contagem-probabilidade-3",
        q: "O número de anagramas da palavra PLANTA é:",
        options: ["120.", "180.", "360.", "720.", "240."],
        answer: 2,
        hint: "A palavra tem 6 letras, sendo a letra A repetida duas vezes.",
        exp: "Permutação com repetição: 6! ÷ 2! = 720 ÷ 2 = 360.",
        src: "autoral"
      },
      {
        id: "logica-contagem-probabilidade-4",
        q: "Cinco candidatos disputam os cargos de presidente, vice-presidente e secretário de uma comissão (cada pessoa ocupa um só cargo). O número de maneiras de preencher os três cargos é:",
        options: ["10.", "60.", "120.", "125.", "15."],
        answer: 1,
        hint: "Aqui a ordem importa: cada cargo é diferente. Pense em arranjo.",
        exp: "A(5,3) = 5 · 4 · 3 = 60.",
        src: "autoral"
      },
      {
        id: "logica-contagem-probabilidade-5",
        q: "De um grupo de 8 pessoas, deseja-se formar uma comissão de 3 membros com funções idênticas. O número de comissões possíveis é:",
        options: ["24.", "112.", "336.", "56.", "512."],
        answer: 3,
        hint: "Funções idênticas: a ordem não importa. Pense em combinação.",
        exp: "C(8,3) = 8!/(3! · 5!) = (8 · 7 · 6)/(3 · 2 · 1) = 336/6 = 56.",
        src: "autoral"
      },
      {
        id: "logica-contagem-probabilidade-6",
        q: "Uma urna contém 5 bolas vermelhas, 3 azuis e 2 verdes. Retirando-se uma bola ao acaso, a probabilidade de ela ser vermelha ou verde é:",
        options: ["3/10.", "1/2.", "3/5.", "7/8.", "7/10."],
        answer: 4,
        hint: "Total de bolas: 10. Some os casos favoráveis.",
        exp: "Favoráveis: 5 + 2 = 7. Total: 10. Probabilidade = 7/10. (Também: 1 − 3/10 = 7/10.)",
        src: "autoral"
      },
      {
        id: "logica-contagem-probabilidade-7",
        q: "Lançando-se dois dados honestos de seis faces, a probabilidade de a soma dos resultados ser 7 é:",
        options: ["1/12.", "1/9.", "1/6.", "5/36.", "7/36."],
        answer: 2,
        hint: "O espaço amostral tem 36 pares; liste os pares que somam 7.",
        exp: "Pares com soma 7: (1,6), (2,5), (3,4), (4,3), (5,2), (6,1) = 6 casos. Probabilidade = 6/36 = 1/6.",
        src: "autoral"
      },
      {
        id: "logica-contagem-probabilidade-8",
        q: "Lançando-se uma moeda honesta 3 vezes, a probabilidade de obter exatamente 2 caras é:",
        options: ["3/8.", "1/8.", "1/4.", "1/2.", "5/8."],
        answer: 0,
        hint: "Há 8 sequências possíveis; conte as que têm exatamente duas caras.",
        exp: "Sequências com 2 caras: CCK, CKC, KCC = 3 casos (C(3,2) = 3). Total: 2³ = 8. Probabilidade = 3/8.",
        src: "autoral"
      },
      {
        id: "logica-contagem-probabilidade-9",
        q: "Em uma linha de produção, a probabilidade de uma peça ser defeituosa é 0,04, de forma independente. Ao retirar duas peças, a probabilidade de que pelo menos uma seja defeituosa é:",
        options: ["0,08.", "0,0784.", "0,0816.", "0,0016.", "0,04."],
        answer: 1,
        hint: "Use o complementar: 1 menos a probabilidade de as duas serem boas.",
        exp: "P(ambas boas) = 0,96 · 0,96 = 0,9216. P(pelo menos uma defeituosa) = 1 − 0,9216 = 0,0784.",
        src: "autoral"
      },
      {
        id: "logica-contagem-probabilidade-10",
        q: "Com os algarismos 1, 2, 3, 4 e 5, sem repetição, o número de números pares de três algarismos que podem ser formados é:",
        options: ["36.", "12.", "30.", "24.", "48."],
        answer: 3,
        hint: "Comece pelo último algarismo, que precisa ser par.",
        exp: "Unidade: 2 ou 4 (2 opções). Centena e dezena: A(4,2) = 4 · 3 = 12. Total = 2 · 12 = 24.",
        src: "autoral"
      }
    ]
  },
  {
    id: "logica-sequencias-padroes",
    name: "Sequências e padrões",
    topic: "Progressões, padrões numéricos e calendário",
    resumo: "Progressão aritmética (PA): soma-se sempre a mesma razão r; termo geral an = a1 + (n−1) · r. Progressão geométrica (PG): multiplica-se sempre pela razão q; an = a1 · q^(n−1); soma dos n primeiros termos = a1 · (q^n − 1)/(q − 1). Se as diferenças entre termos não são constantes, olhe as diferenças das diferenças. Fibonacci: cada termo é a soma dos dois anteriores (1, 1, 2, 3, 5, 8, 13, 21, 34, 55). Calendário: divida os dias por 7 e use o resto para avançar na semana.",
    questions: [
      {
        id: "logica-sequencias-padroes-1",
        q: "Na sequência 7, 12, 17, 22, ..., o vigésimo termo é:",
        options: ["97.", "102.", "107.", "112.", "100."],
        answer: 1,
        hint: "É uma progressão aritmética de razão 5; use an = a1 + (n−1) · r.",
        exp: "a20 = 7 + 19 · 5 = 7 + 95 = 102.",
        src: "autoral"
      },
      {
        id: "logica-sequencias-padroes-2",
        q: "Na sequência 3, 6, 12, 24, ..., a soma dos seis primeiros termos é:",
        options: ["96.", "168.", "189.", "192.", "378."],
        answer: 2,
        hint: "É uma progressão geométrica de razão 2.",
        exp: "Termos: 3, 6, 12, 24, 48, 96. Soma = 3 · (2⁶ − 1)/(2 − 1) = 3 · 63 = 189.",
        src: "autoral"
      },
      {
        id: "logica-sequencias-padroes-3",
        q: "Na sequência 2, 3, 5, 8, 12, 17, ..., o próximo termo é:",
        options: ["20.", "21.", "22.", "24.", "23."],
        answer: 4,
        hint: "Observe as diferenças entre termos consecutivos.",
        exp: "As diferenças são 1, 2, 3, 4, 5, ..., logo a próxima é 6. O termo seguinte é 17 + 6 = 23.",
        src: "autoral"
      },
      {
        id: "logica-sequencias-padroes-4",
        q: "Na sequência 1, 1, 2, 3, 5, 8, 13, ..., em que cada termo, a partir do terceiro, é a soma dos dois anteriores, o décimo termo é:",
        options: ["89.", "34.", "44.", "55.", "65."],
        answer: 3,
        hint: "Continue a sequência termo a termo até o décimo.",
        exp: "1, 1, 2, 3, 5, 8, 13, 21, 34, 55. O décimo termo é 55.",
        src: "autoral"
      },
      {
        id: "logica-sequencias-padroes-5",
        q: "Hoje é segunda-feira. Daqui a 100 dias será:",
        options: ["quarta-feira.", "terça-feira.", "quinta-feira.", "sexta-feira.", "domingo."],
        answer: 0,
        hint: "A semana se repete a cada 7 dias; veja o resto da divisão de 100 por 7.",
        exp: "100 = 7 · 14 + 2. O resto é 2; duas posições após a segunda-feira é quarta-feira.",
        src: "autoral"
      }
    ]
  },
  {
    id: "logica-proposicional",
    name: "Lógica proposicional",
    topic: "Proposições, conectivos, tabelas-verdade e inferências",
    resumo: "Proposição é sentença declarativa com valor V ou F (perguntas, ordens e sentenças abertas como x + 2 = 5 não são). Conectivos: ~p (não), p ∧ q (e: só V se ambas V), p ∨ q (ou: só F se ambas F), p → q (se...então: só F quando p é V e q é F), p ↔ q (V quando os valores são iguais). Tabela-verdade com n proposições simples tem 2^n linhas. Equivalências: p → q ≡ ~q → ~p ≡ ~p ∨ q. A recíproca (q → p) e a inversa (~p → ~q) NÃO são equivalentes. Negações: ~(p ∧ q) ≡ ~p ∨ ~q; ~(p ∨ q) ≡ ~p ∧ ~q; ~(p → q) ≡ p ∧ ~q; negação de Todo é Algum...não; negação de Algum é Nenhum. Modus ponens: p → q e p, logo q. Modus tollens: p → q e ~q, logo ~p.",
    questions: [
      {
        id: "logica-proposicional-1",
        q: "Assinale a alternativa que contém uma proposição lógica:",
        options: ["Que horas são?", "Feche a porta ao sair.", "O Brasil é um país da América do Sul.", "x + 2 = 5.", "Será que choverá amanhã?"],
        answer: 2,
        hint: "Proposição é uma sentença declarativa que pode ser julgada verdadeira ou falsa.",
        exp: "Perguntas e ordens não são proposições, e x + 2 = 5 é sentença aberta (depende do valor de x). 'O Brasil é um país da América do Sul' é declarativa e verdadeira.",
        src: "autoral"
      },
      {
        id: "logica-proposicional-2",
        q: "A negação lógica da proposição 'Todos os arquitetos são pontuais' é:",
        options: ["Nenhum arquiteto é pontual.", "Todos os arquitetos são impontuais.", "Algum arquiteto é pontual.", "Pelo menos um arquiteto não é pontual.", "Existe arquiteto pontual."],
        answer: 3,
        hint: "Para negar 'todos', basta um contraexemplo.",
        exp: "A negação de 'Todo A é B' é 'Algum A não é B'. Logo: 'Pelo menos um arquiteto não é pontual'. 'Nenhum' é uma negação forte demais, e 'algum é pontual' pode ser verdadeira mesmo com a original verdadeira.",
        src: "autoral"
      },
      {
        id: "logica-proposicional-3",
        q: "A negação da proposição 'Se chove, então a obra para' é:",
        options: ["Chove e a obra não para.", "Se não chove, então a obra não para.", "Não chove e a obra para.", "Se a obra não para, então não chove.", "Chove ou a obra não para."],
        answer: 0,
        hint: "O condicional só é falso quando o antecedente é verdadeiro e o consequente é falso.",
        exp: "~(p → q) ≡ p ∧ ~q. Portanto: 'Chove e a obra não para'.",
        src: "autoral"
      },
      {
        id: "logica-proposicional-4",
        q: "O número de linhas da tabela-verdade de uma proposição composta formada por 4 proposições simples distintas é:",
        options: ["4.", "16.", "8.", "12.", "32."],
        answer: 1,
        hint: "Cada proposição simples dobra o número de linhas.",
        exp: "O número de linhas é 2^n; com n = 4, 2⁴ = 16.",
        src: "autoral"
      },
      {
        id: "logica-proposicional-5",
        q: "Assinale a proposição composta que é verdadeira:",
        options: ["2 é primo e 2 é ímpar.", "9 é múltiplo de 3 se, e somente se, 9 é par.", "Se 6 é par, então 6 é ímpar.", "8 é par e 8 é primo.", "Se 4 é ímpar, então 4 é múltiplo de 3."],
        answer: 4,
        hint: "Um condicional com antecedente falso é sempre verdadeiro.",
        exp: "A: V e F = F. B: V ↔ F = F. C: V → F = F. D: V e F = F. E: F → F = V, pois condicional com antecedente falso é verdadeiro.",
        src: "autoral"
      },
      {
        id: "logica-proposicional-6",
        q: "A proposição 'Se estudo, então passo no concurso' é logicamente equivalente a:",
        options: ["Estudo ou passo no concurso.", "Não estudo e passo no concurso.", "Não estudo ou passo no concurso.", "Estudo e não passo no concurso.", "Se passo no concurso, então estudo."],
        answer: 2,
        hint: "Use p → q ≡ ~p ∨ q.",
        exp: "p → q é equivalente a ~p ∨ q: 'Não estudo ou passo no concurso'. A última alternativa é a recíproca, que não é equivalente.",
        src: "autoral"
      },
      {
        id: "logica-proposicional-7",
        q: "Considere as premissas: 'Todo arquiteto é estudioso' e 'Nenhum estudioso é negligente'. Uma conclusão que decorre logicamente é:",
        options: ["Algum arquiteto é negligente.", "Nenhum arquiteto é negligente.", "Todo negligente é arquiteto.", "Todo estudioso é arquiteto.", "Algum negligente é estudioso."],
        answer: 1,
        hint: "Desenhe diagramas: arquitetos dentro de estudiosos, e estudiosos separados de negligentes.",
        exp: "Os arquitetos estão contidos no conjunto dos estudiosos, que não tem interseção com os negligentes. Logo, nenhum arquiteto é negligente. 'Todo estudioso é arquiteto' não segue, pois a inclusão não é recíproca.",
        src: "autoral"
      },
      {
        id: "logica-proposicional-8",
        q: "A negação de 'Maria é engenheira ou João é arquiteto' é:",
        options: ["Maria não é engenheira e João não é arquiteto.", "Maria não é engenheira ou João não é arquiteto.", "Maria é engenheira e João não é arquiteto.", "Se Maria é engenheira, então João é arquiteto.", "Maria não é engenheira e João é arquiteto."],
        answer: 0,
        hint: "Aplique De Morgan: a negação do 'ou' vira 'e' com cada parte negada.",
        exp: "~(p ∨ q) ≡ ~p ∧ ~q. Portanto: 'Maria não é engenheira e João não é arquiteto'.",
        src: "autoral"
      },
      {
        id: "logica-proposicional-9",
        q: "Premissas: (1) Se o projeto é aprovado, então a obra começa. (2) A obra não começou. Conclui-se, logicamente, que:",
        options: ["O projeto foi aprovado.", "A obra começará em breve.", "O projeto foi aprovado, mas a obra atrasou.", "O projeto não foi aprovado.", "Nada se pode concluir."],
        answer: 3,
        hint: "Negar o consequente permite negar o antecedente (modus tollens).",
        exp: "Modus tollens: de p → q e ~q conclui-se ~p. Se o projeto tivesse sido aprovado, a obra teria começado; como não começou, o projeto não foi aprovado.",
        src: "autoral"
      },
      {
        id: "logica-proposicional-10",
        q: "Analise as afirmativas: I. A negação de 'Todo A é B' é 'Algum A não é B'. II. A conjunção p ∧ q só é verdadeira quando p e q são ambas verdadeiras. III. O condicional p → q é falso quando p é falso e q é verdadeiro. É correto o que se afirma em:",
        options: ["I, apenas.", "II, apenas.", "III, apenas.", "II e III, apenas.", "I e II, apenas."],
        answer: 4,
        hint: "O condicional só é falso em um único caso: V → F.",
        exp: "I e II são verdadeiras. III é falsa: p → q só é falso quando p é verdadeiro e q é falso (F → V é verdadeiro).",
        src: "autoral"
      }
    ]
  }
]);
