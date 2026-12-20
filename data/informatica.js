RPG.add("informatica", [
  {
    id: "informatica-arquivos",
    name: "Arquivos e pastas",
    topic: "Organização de arquivos: computador, celular e rede",
    resumo: "Copiar mantém o original; recortar move. Shift+Delete exclui sem passar pela Lixeira (unidades de rede e removíveis também). Em pastas de rede, as permissões costumam ser herdadas da pasta pai pelas subpastas e arquivos. Nomes padronizados com data no formato AAAA-MM-DD ordenam cronologicamente. Uma conta unificada (Google, Microsoft, Apple) sincroniza dados entre computador e celular.",
    questions: [
      {
        id: "informatica-arquivos-1",
        q: "Sobre o uso de computadores com Windows 10 e de dispositivos móveis (Android e iOS) no dia a dia da prefeitura, assinale a alternativa correta:",
        options: [
          "A Lixeira dos sistemas móveis funciona de forma idêntica à do Windows, guardando os arquivos excluídos por tempo ilimitado.",
          "Programas .exe ou .msi do Windows 10 podem ser instalados diretamente em Android ou iOS, se houver espaço de armazenamento suficiente.",
          "Atualizações de sistema feitas via Wi-Fi apagam todos os arquivos da pasta Downloads para liberar espaço.",
          "A biometria usada para desbloquear o aparelho é armazenada na nuvem do fabricante, dispensando novo cadastro em outro aparelho.",
          "Uma conta unificada (Google, Microsoft ou Apple) permite sincronizar senhas salvas, favoritos e documentos entre computador e celular."
        ],
        answer: 4,
        hint: "Pense no que uma mesma conta consegue levar de um aparelho para outro.",
        exp: "A conta unificada sincroniza senhas, favoritos e documentos em nuvem entre dispositivos. Programas .exe/.msi não rodam em Android/iOS, atualizações não apagam Downloads e a biometria fica no aparelho.",
        src: "FURB Edital 001/2026 (Arquiteto), questão 19"
      },
      {
        id: "informatica-arquivos-2",
        q: "Em ambientes de rede e plataformas de colaboração em nuvem, a estrutura de pastas e os níveis de acesso são cruciais para a segurança. Assinale a alternativa correta:",
        options: [
          "As permissões de uma pasta de nível superior costumam ser herdadas por suas subpastas e arquivos, o que padroniza o controle de acesso.",
          "O gerenciamento de nomes em rede elimina o limite de comprimento do caminho, permitindo subpastas infinitas sem erros.",
          "A cota de uma pasta compartilhada é a soma do espaço livre em disco de todos os colaboradores autorizados.",
          "Excluir um atalho de um documento em pasta compartilhada remove definitivamente o arquivo original do servidor.",
          "Na edição colaborativa em nuvem, o bloqueio de arquivo é sempre ativado quando alguém abre o documento, impedindo os demais de visualizá-lo."
        ],
        answer: 0,
        hint: "A pasta 'pai' repassa algo para as pastas 'filhas'.",
        exp: "A herança de permissões é o mecanismo comum em estruturas hierárquicas de pastas. As demais alternativas descrevem comportamentos que não existem ou estão invertidos.",
        src: "FURB Edital 001/2026 (Arquiteto), questão 20"
      },
      {
        id: "informatica-arquivos-3",
        q: "Uma servidora precisa levar o arquivo Oficio.docx para outra pasta da rede, mas deixar o original no local de origem. A operação adequada é:",
        options: [
          "Recortar e colar.",
          "Excluir e restaurar.",
          "Copiar e colar.",
          "Renomear e salvar.",
          "Compactar e excluir."
        ],
        answer: 2,
        hint: "O original deve continuar onde está.",
        exp: "Copiar e colar (Ctrl+C, Ctrl+V) cria uma cópia no destino e mantém o original. Recortar (Ctrl+X) move o arquivo.",
        src: "autoral"
      },
      {
        id: "informatica-arquivos-4",
        q: "No Explorador de Arquivos do Windows, um servidor seleciona um arquivo e pressiona Shift+Delete, confirmando a ação. Nesse caso, o arquivo:",
        options: [
          "é movido para a Lixeira e pode ser restaurado por ela.",
          "é movido para a pasta Downloads.",
          "é apenas ocultado, permanecendo no mesmo local.",
          "é excluído permanentemente, sem passar pela Lixeira.",
          "é copiado para a Área de Transferência."
        ],
        answer: 3,
        hint: "O Shift muda o destino da exclusão.",
        exp: "Shift+Delete exclui o arquivo de forma permanente, sem enviá-lo à Lixeira. O mesmo ocorre, em regra, com arquivos de unidades de rede e removíveis.",
        src: "autoral"
      },
      {
        id: "informatica-arquivos-5",
        q: "O setor de protocolo quer nomear arquivos de modo que, ao serem listados em ordem alfabética, fiquem em ordem cronológica. O padrão de nome mais adequado é:",
        options: [
          "15-03-2026_oficio.docx",
          "2026-03-15_oficio.docx",
          "oficio_15 de marco.docx",
          "oficio final (2).docx",
          "OFICIO NOVO.docx"
        ],
        answer: 1,
        hint: "O ano deve vir primeiro, depois mês e dia.",
        exp: "O formato AAAA-MM-DD no início do nome faz a ordem alfabética coincidir com a cronológica. Começar pelo dia mistura meses e anos diferentes.",
        src: "autoral"
      }
    ]
  },
  {
    id: "informatica-texto-colaborativo",
    name: "Edição colaborativa de textos",
    topic: "Google Docs e Word/365: comentários, revisão e versões",
    resumo: "No Google Docs, o modo Sugerindo registra alterações como sugestões que o proprietário aceita ou rejeita; no Word, o equivalente é Controlar Alterações, na aba Revisão. Comentários podem mencionar pessoas com @. O Histórico de versões mostra quem alterou e permite restaurar uma versão anterior. Perfis de compartilhamento: Leitor (só vê), Comentador (comenta e sugere, sem editar direto) e Editor (altera o conteúdo).",
    questions: [
      {
        id: "informatica-texto-colaborativo-1",
        q: "Uma secretária quer propor mudanças em um ofício no Google Docs sem apagar o texto original, deixando que a chefe aceite ou rejeite cada alteração. Deve usar o modo:",
        options: [
          "Editando.",
          "Visualizando.",
          "Sugerindo.",
          "Somente leitura.",
          "Impressão."
        ],
        answer: 2,
        hint: "Pense em 'sugerir' em vez de 'editar'.",
        exp: "No modo Sugerindo, as mudanças aparecem como sugestões que podem ser aceitas ou rejeitadas. O equivalente no Word é Controlar Alterações.",
        src: "autoral"
      },
      {
        id: "informatica-texto-colaborativo-2",
        q: "Após várias edições por diferentes servidores, o texto de um documento no Google Docs ficou com erros. Para ver quem alterou cada trecho e voltar a uma versão anterior, usa-se:",
        options: [
          "Arquivo > Histórico de versões.",
          "Editar > Localizar e substituir.",
          "Inserir > Quebra de página.",
          "Formatar > Espaçamento entre linhas.",
          "Ferramentas > Contagem de palavras."
        ],
        answer: 0,
        hint: "O recurso guarda as versões salvas ao longo do tempo.",
        exp: "O Histórico de versões lista as alterações por autor e data e permite restaurar uma versão anterior. O Word/365 também possui Histórico de Versões.",
        src: "autoral"
      },
      {
        id: "informatica-texto-colaborativo-3",
        q: "No Microsoft Word, os recursos Controlar Alterações, Novo Comentário, Aceitar e Rejeitar encontram-se na guia:",
        options: [
          "Inserir.",
          "Layout.",
          "Exibir.",
          "Revisão.",
          "Referências."
        ],
        answer: 3,
        hint: "É a guia usada quando outra pessoa 'revisa' o seu texto.",
        exp: "Os comandos de comentários e controle de alterações ficam na guia Revisão do Word.",
        src: "autoral"
      },
      {
        id: "informatica-texto-colaborativo-4",
        q: "Em um comentário no Google Docs, a autora quer chamar a atenção de um colega específico para uma dúvida. O recurso adequado é:",
        options: [
          "digitar o nome do colega em maiúsculas dentro do texto do documento.",
          "mencionar o colega no comentário usando @ e o nome ou e-mail dele.",
          "alterar a cor da fonte do trecho para vermelho.",
          "excluir o trecho e pedir que o colega o reescreva.",
          "salvar o documento com o nome do colega no título."
        ],
        answer: 1,
        hint: "O símbolo de arroba identifica uma pessoa.",
        exp: "A menção com @ no comentário notifica a pessoa indicada e pode atribuir-lhe a tarefa de responder.",
        src: "autoral"
      },
      {
        id: "informatica-texto-colaborativo-5",
        q: "Um servidor deve apenas opinar sobre um documento da prefeitura, deixando observações, sem alterar o texto diretamente. O perfil de compartilhamento mais adequado para ele é:",
        options: [
          "Proprietário.",
          "Editor.",
          "Administrador do domínio.",
          "Leitor, pois o perfil Leitor permite inserir comentários.",
          "Comentador."
        ],
        answer: 4,
        hint: "Existe um perfil intermediário entre apenas ler e editar.",
        exp: "O Comentador pode inserir comentários e sugestões, mas não altera o texto diretamente. O Leitor apenas visualiza.",
        src: "autoral"
      }
    ]
  },
  {
    id: "informatica-planilhas",
    name: "Planilhas: fórmulas e gráficos",
    topic: "Excel e Google Planilhas",
    resumo: "Funções em português: SOMA, MÉDIA, MÁXIMO, MÍNIMO, SE, CONT.SE, CONT.VALORES, PROCV. Intervalo usa dois-pontos (A1:A3); o ponto e vírgula separa células ou argumentos (A1;A3). Percentual: =B2*15%. Referência relativa (A1) muda ao copiar; absoluta ($A$1) fica fixa. Filtrar oculta linhas sem excluí-las; ordenar apenas reorganiza. Pizza mostra partes de um todo; colunas comparam valores; linhas mostram evolução no tempo.",
    questions: [
      {
        id: "informatica-planilhas-1",
        q: "Na célula B7 foi digitada a fórmula =MÉDIA(B2:B6). Se B2 a B6 contêm 10, 20, 30, 40 e 50, o resultado em B7 é:",
        options: [
          "20",
          "25",
          "150",
          "35",
          "30"
        ],
        answer: 4,
        hint: "Some os cinco valores e divida pela quantidade.",
        exp: "A soma é 150; dividida por 5 valores, a média é 30.",
        src: "autoral"
      },
      {
        id: "informatica-planilhas-2",
        q: "Em uma planilha, A1 = 5, A2 = 10 e A3 = 15. O resultado da fórmula =SOMA(A1;A3) é:",
        options: [
          "20",
          "30",
          "15",
          "10",
          "25"
        ],
        answer: 0,
        hint: "O ponto e vírgula separa duas células; os dois-pontos indicariam um intervalo.",
        exp: "Com ponto e vírgula, somam-se apenas A1 e A3: 5 + 15 = 20. Para incluir A2, seria =SOMA(A1:A3), igual a 30.",
        src: "autoral"
      },
      {
        id: "informatica-planilhas-3",
        q: "A célula B2 contém o valor de um contrato. Para calcular, em outra célula, 15% desse valor, a fórmula correta é:",
        options: [
          "=B2/15",
          "=B2+15%",
          "=15%/B2",
          "=B2*15%",
          "=B2*15"
        ],
        answer: 3,
        hint: "Percentual de um valor é multiplicação.",
        exp: "15% de B2 é B2 multiplicado por 15% (ou 0,15). Dividir ou somar não resulta no percentual.",
        src: "autoral"
      },
      {
        id: "informatica-planilhas-4",
        q: "Em C2 há a fórmula =B2*$F$1, em que F1 guarda um índice de reajuste. Ao arrastar a fórmula de C2 até C3, ela ficará:",
        options: [
          "=B3*F2",
          "=B3*$F$1",
          "=B2*$F$1",
          "=B3*$F$2",
          "=C2*$F$1"
        ],
        answer: 1,
        hint: "O cifrão trava a referência; B2 não tem cifrão.",
        exp: "B2 é relativa e passa a B3 ao descer uma linha; $F$1 é absoluta e permanece fixa.",
        src: "autoral"
      },
      {
        id: "informatica-planilhas-5",
        q: "Em C1 está a fórmula =A1+B1. Ao copiá-la para C2, a fórmula passa a ser:",
        options: [
          "=A1+B1",
          "=$A$1+$B$1",
          "=A2+B2",
          "=A1+B2",
          "=A2+B1"
        ],
        answer: 2,
        hint: "Referências sem cifrão acompanham o deslocamento.",
        exp: "Referências relativas se ajustam à nova posição: ao descer uma linha, A1 vira A2 e B1 vira B2.",
        src: "autoral"
      },
      {
        id: "informatica-planilhas-6",
        q: "Uma planilha de notas usa a fórmula =SE(B2>=7;\"Aprovado\";\"Reprovado\"). Se B2 contém 6,5, o resultado exibido é:",
        options: [
          "Aprovado",
          "7",
          "VERDADEIRO",
          "6,5",
          "Reprovado"
        ],
        answer: 4,
        hint: "6,5 atende à condição >= 7?",
        exp: "A condição B2>=7 é falsa para 6,5, então a função devolve o terceiro argumento: Reprovado.",
        src: "autoral"
      },
      {
        id: "informatica-planilhas-7",
        q: "Na coluna A2:A50 está a situação de cada processo. Para contar quantos têm exatamente o texto \"Pendente\", usa-se:",
        options: [
          "=SOMA(A2:A50;\"Pendente\")",
          "=CONT.SE(A2:A50;\"Pendente\")",
          "=MÉDIA(A2:A50;\"Pendente\")",
          "=SE(A2:A50;\"Pendente\")",
          "=MÁXIMO(A2:A50;\"Pendente\")"
        ],
        answer: 1,
        hint: "A função conta células que atendem a um critério.",
        exp: "CONT.SE conta as células de um intervalo que atendem ao critério informado, aqui o texto Pendente.",
        src: "autoral"
      },
      {
        id: "informatica-planilhas-8",
        q: "Analise as afirmativas sobre planilhas eletrônicas:\nI. A função MÉDIA ignora células vazias do intervalo.\nII. A referência $A$1 é absoluta e não muda ao copiar a fórmula.\nIII. Aplicar um filtro exclui definitivamente as linhas que não atendem ao critério.\nEstá correto o que se afirma em:",
        options: [
          "I, apenas.",
          "III, apenas.",
          "II e III, apenas.",
          "I, II e III.",
          "I e II, apenas."
        ],
        answer: 4,
        hint: "O filtro apenas esconde linhas.",
        exp: "I e II estão corretas. A III é falsa: o filtro oculta temporariamente as linhas que não atendem ao critério, sem excluí-las.",
        src: "autoral"
      },
      {
        id: "informatica-planilhas-9",
        q: "Para mostrar a participação percentual de cada secretaria no total de despesas do município, o tipo de gráfico mais indicado é o de:",
        options: [
          "dispersão.",
          "linhas.",
          "pizza (setores).",
          "radar.",
          "colunas empilhadas ao longo dos anos."
        ],
        answer: 2,
        hint: "Pense em fatias de um todo.",
        exp: "O gráfico de pizza representa partes de um todo. Linhas mostram evolução no tempo e colunas comparam valores.",
        src: "autoral"
      },
      {
        id: "informatica-planilhas-10",
        q: "Em B2:B5 estão os valores 12, 7, 30 e 19. O resultado de =MÁXIMO(B2:B5)-MÍNIMO(B2:B5) é:",
        options: [
          "19",
          "23",
          "37",
          "30",
          "7"
        ],
        answer: 1,
        hint: "Maior valor menos menor valor.",
        exp: "O máximo é 30 e o mínimo é 7; a diferença é 30 - 7 = 23.",
        src: "autoral"
      }
    ]
  },
  {
    id: "informatica-apresentacoes-formularios",
    name: "Apresentações e formulários",
    topic: "PowerPoint, Google Apresentações e Google Formulários",
    resumo: "Slides eficientes têm poucas palavras, tópicos curtos e imagens legíveis. O slide mestre define elementos repetidos em todos os slides, como o brasão. No Google Formulários, Múltipla escolha aceita uma única resposta e Caixas de seleção aceitam várias; perguntas podem ser marcadas como obrigatórias. As respostas podem ser vinculadas a uma planilha (uma linha por resposta) e a aba Resumo gera gráficos automáticos.",
    questions: [
      {
        id: "informatica-apresentacoes-formularios-1",
        q: "Ao preparar uma apresentação sobre um projeto para a comunidade, a boa prática para o conteúdo dos slides é:",
        options: [
          "copiar o texto integral do relatório em cada slide.",
          "usar fontes pequenas para caber mais informação.",
          "usar tópicos curtos e imagens ou gráficos legíveis, detalhando oralmente.",
          "evitar qualquer imagem para não distrair o público.",
          "colocar todo o conteúdo em um único slide."
        ],
        answer: 2,
        hint: "O slide apoia a fala; não a substitui.",
        exp: "Slides objetivos, com poucas palavras e elementos visuais legíveis, facilitam a compreensão. O detalhamento fica a cargo de quem apresenta.",
        src: "autoral"
      },
      {
        id: "informatica-apresentacoes-formularios-2",
        q: "Para que o brasão da prefeitura apareça automaticamente em todos os slides de uma apresentação, a maneira mais eficiente é inseri-lo:",
        options: [
          "em cada slide, copiando e colando manualmente.",
          "no slide mestre.",
          "somente no último slide.",
          "no campo de anotações do orador.",
          "na transição entre slides."
        ],
        answer: 1,
        hint: "Existe um modelo que controla todos os slides de uma vez.",
        exp: "Elementos inseridos no slide mestre são replicados em todos os slides que usam o layout, o que padroniza e economiza tempo.",
        src: "autoral"
      },
      {
        id: "informatica-apresentacoes-formularios-3",
        q: "Em um formulário do Google, a pergunta pede que o participante marque todos os dias da semana em que pode comparecer. O tipo de pergunta adequado é:",
        options: [
          "Resposta curta.",
          "Múltipla escolha.",
          "Data.",
          "Parágrafo.",
          "Caixas de seleção."
        ],
        answer: 4,
        hint: "É preciso permitir mais de uma resposta.",
        exp: "Caixas de seleção permitem marcar várias opções; Múltipla escolha aceita apenas uma.",
        src: "autoral"
      },
      {
        id: "informatica-apresentacoes-formularios-4",
        q: "Uma pesquisa de satisfação feita em Google Formulários recebeu centenas de respostas. Para organizá-las em linhas e colunas e aplicar fórmulas e filtros, o recurso mais adequado é:",
        options: [
          "imprimir cada resposta individualmente.",
          "vincular o formulário a uma planilha do Google Planilhas.",
          "copiar as respostas uma a uma para um documento de texto.",
          "excluir o formulário e recriá-lo.",
          "transformar o formulário em apresentação."
        ],
        answer: 1,
        hint: "Planilhas organizam dados em tabela.",
        exp: "Ao vincular o formulário a uma planilha, cada resposta vira uma linha, o que permite usar fórmulas, ordenação e filtros.",
        src: "autoral"
      },
      {
        id: "informatica-apresentacoes-formularios-5",
        q: "Sem criar fórmulas, um servidor deseja ver rapidamente o percentual de cada resposta de um formulário, já em gráficos. Deve acessar:",
        options: [
          "a aba Resumo, na área de respostas do formulário.",
          "a opção Imprimir página do navegador.",
          "o histórico de navegação.",
          "a lixeira do Google Drive.",
          "as configurações de idioma do formulário."
        ],
        answer: 0,
        hint: "É uma visão consolidada das respostas.",
        exp: "A aba Resumo do Google Formulários mostra gráficos e percentuais automáticos das respostas coletadas.",
        src: "autoral"
      }
    ]
  },
  {
    id: "informatica-internet-email",
    name: "Internet, e-mail e reuniões online",
    topic: "Pesquisa, intranet, correio eletrônico, agenda e videoconferência",
    resumo: "Operadores de busca: aspas buscam a expressão exata; o sinal de menos exclui uma palavra; site: restringe a busca a um domínio; filetype: restringe ao tipo de arquivo. Intranet é rede privada interna, com tecnologia da internet e acesso restrito. No e-mail, Cc mostra os destinatários a todos e Cco os oculta. Agendas compartilhadas mostram disponibilidade. Em videoconferência, apresentar a tela mostra documentos aos participantes.",
    questions: [
      {
        id: "informatica-internet-email-1",
        q: "Sobre operadores de pesquisa em buscadores, analise as afirmativas:\nI. Colocar uma expressão entre aspas busca exatamente aquela sequência de palavras.\nII. O sinal de menos antes de uma palavra exclui os resultados que a contenham.\nIII. O operador filetype: restringe a busca a um único domínio de site.\nEstá correto o que se afirma em:",
        options: [
          "I e II, apenas.",
          "II, apenas.",
          "III, apenas.",
          "I e III, apenas.",
          "I, II e III."
        ],
        answer: 0,
        hint: "Quem restringe a um domínio é o operador site:.",
        exp: "Aspas (frase exata) e sinal de menos (exclusão) estão corretos. A III é falsa: filetype: limita o tipo de arquivo (por exemplo, pdf); site: limita o domínio.",
        src: "autoral"
      },
      {
        id: "informatica-internet-email-2",
        q: "A intranet de uma prefeitura é melhor descrita como:",
        options: [
          "um site aberto a qualquer pessoa, para divulgar notícias do município.",
          "uma rede privada da organização, que usa tecnologias da internet e tem acesso restrito aos autorizados.",
          "um antivírus instalado nos computadores.",
          "um tipo de impressora em rede.",
          "um serviço de e-mail pessoal gratuito."
        ],
        answer: 1,
        hint: "É interna, de uso restrito.",
        exp: "Intranet é a rede interna de uma organização, que usa a mesma tecnologia da internet, mas com acesso limitado a usuários autorizados.",
        src: "autoral"
      },
      {
        id: "informatica-internet-email-3",
        q: "A prefeitura enviará um comunicado a vários munícipes por e-mail, sem expor os endereços uns dos outros. Os destinatários devem ser colocados no campo:",
        options: [
          "Para.",
          "Cc.",
          "Assunto.",
          "Cco.",
          "Anexo."
        ],
        answer: 3,
        hint: "Cópia oculta.",
        exp: "No campo Cco (cópia oculta), os destinatários não veem os endereços dos demais, o que protege dados pessoais.",
        src: "autoral"
      },
      {
        id: "informatica-internet-email-4",
        q: "Uma chefe quer marcar uma reunião com cinco secretários e escolher um horário em que todos estejam livres. O recurso mais adequado é:",
        options: [
          "enviar um e-mail para cada um, sem consultar agenda.",
          "marcar o evento e torcer para que todos compareçam.",
          "consultar as agendas compartilhadas para ver a disponibilidade e enviar convites do evento.",
          "ligar para cada secretário em dias alternados.",
          "criar uma planilha com nomes e esperar respostas."
        ],
        answer: 2,
        hint: "Agendas compartilhadas mostram quem está ocupado.",
        exp: "Agendas compartilhadas permitem ver a disponibilidade dos participantes e enviar convites que aparecem na agenda de cada um.",
        src: "autoral"
      },
      {
        id: "informatica-internet-email-5",
        q: "Durante uma videoconferência, um arquiteto precisa mostrar a planta aberta em seu computador a todos os participantes. Deve usar o recurso:",
        options: [
          "silenciar todos os participantes.",
          "encerrar a reunião para todos.",
          "alterar o plano de fundo.",
          "ativar legendas.",
          "apresentar (compartilhar) a tela ou a janela."
        ],
        answer: 4,
        hint: "Os participantes precisam ver o que está na sua tela.",
        exp: "O recurso de compartilhar ou apresentar a tela exibe a janela escolhida para os participantes da videoconferência.",
        src: "autoral"
      }
    ]
  },
  {
    id: "informatica-pdf-nuvem",
    name: "PDF e armazenamento em nuvem",
    topic: "Arquivos PDF, Google Drive/OneDrive e permissões",
    resumo: "PDF pode ser anotado (realce, comentário, nota) sem alterar o texto original. PDF/A é o padrão para arquivamento de longo prazo, pois incorpora fontes e perfis de cor. PDF de imagem escaneada só permite busca de texto após OCR. Assinatura digital comprova autoria e permite detectar alteração posterior. Na nuvem: Leitor (vê), Comentador, Editor; acesso restrito para dados sensíveis. Drives Compartilhados pertencem à organização, não a um usuário.",
    questions: [
      {
        id: "informatica-pdf-nuvem-1",
        q: "No cotidiano da administração pública, o PDF e o Adobe Acrobat Reader são muito usados. Sobre suas características, assinale a correta:",
        options: [
          "Proteger com senha altera a extensão do arquivo de .pdf para .enc.",
          "O padrão PDF/A é voltado ao arquivamento de longo prazo e exige que fontes e perfis de cores estejam incorporados ao arquivo.",
          "O PDF não permite metadados como autor, título e palavras-chave.",
          "A busca em PDF depende sempre de OCR ativo no hardware do usuário, pois o formato não armazena texto pesquisável.",
          "Uma assinatura digital com certificado permite que o texto seja alterado depois por qualquer pessoa sem invalidar a assinatura."
        ],
        answer: 1,
        hint: "A letra A lembra 'arquivamento'.",
        exp: "PDF/A foi criado para preservação de longo prazo e incorpora fontes e perfis de cor. Os demais itens são falsos: o PDF aceita metadados e texto pesquisável, e a alteração posterior invalida a assinatura.",
        src: "FURB Edital 001/2026 (Arquiteto), questão 17"
      },
      {
        id: "informatica-pdf-nuvem-2",
        q: "Em uma instituição que usa o Google Workspace, sobre Meu Drive e Drives Compartilhados, assinale a correta:",
        options: [
          "Nos Drives Compartilhados, os arquivos pertencem à organização; se um membro for desligado, os documentos permanecem, garantindo a continuidade.",
          "A área Compartilhados comigo é uma partição de backup que copia automaticamente arquivos recebidos de terceiros.",
          "A permissão de Comentador permite aceitar ou rejeitar sugestões de edição de outros colaboradores.",
          "O Drive para Computador elimina a necessidade de internet para validar as permissões de acesso em tempo real.",
          "Compartilhar uma pasta do Meu Drive como Editor transfere a propriedade de todos os arquivos ao colaborador."
        ],
        answer: 0,
        hint: "Quem é o dono do arquivo no Drive Compartilhado?",
        exp: "Em Drives Compartilhados, a propriedade é da organização, o que preserva o acervo quando alguém sai. O Comentador não aceita sugestões e o perfil Editor não transfere propriedade.",
        src: "FURB Edital 001/2026 (Arquiteto), questão 18"
      },
      {
        id: "informatica-pdf-nuvem-3",
        q: "Um fiscal quer destacar um trecho e deixar uma observação em um PDF recebido, sem alterar o texto original. No Adobe Acrobat Reader, pode usar:",
        options: [
          "as ferramentas de comentário, como realce e nota adesiva.",
          "a conversão do PDF em planilha eletrônica.",
          "a exclusão do trecho e redigitação do texto.",
          "a alteração da extensão do arquivo para .docx.",
          "a compactação do arquivo em formato ZIP."
        ],
        answer: 0,
        hint: "Anotar não é editar o texto.",
        exp: "O Reader oferece ferramentas de comentário (realce, nota, texto) que anotam o PDF sem modificar o conteúdo original.",
        src: "autoral"
      },
      {
        id: "informatica-pdf-nuvem-4",
        q: "Uma servidora quer enviar um documento do Word em formato que preserve a aparência em qualquer computador. A providência mais adequada é:",
        options: [
          "salvar o arquivo como .exe.",
          "renomear o arquivo para .jpg.",
          "enviar apenas a primeira página por mensagem.",
          "salvar ou exportar o documento como PDF.",
          "copiar o texto para o bloco de notas."
        ],
        answer: 3,
        hint: "Formato portátil de documentos.",
        exp: "Exportar ou salvar como PDF mantém layout, fontes e paginação em qualquer dispositivo.",
        src: "autoral"
      },
      {
        id: "informatica-pdf-nuvem-5",
        q: "Um processo antigo foi digitalizado, gerando um PDF formado por imagens das páginas. Para pesquisar palavras no texto desse arquivo, é necessário antes:",
        options: [
          "aplicar o reconhecimento óptico de caracteres (OCR).",
          "reduzir o brilho do monitor.",
          "alterar a extensão para .txt.",
          "compartilhar o arquivo com acesso de Editor.",
          "imprimir e digitalizar novamente em preto e branco."
        ],
        answer: 0,
        hint: "A sigla começa com O e transforma imagem em texto.",
        exp: "PDF de imagem não contém texto pesquisável; o OCR reconhece os caracteres e permite a busca.",
        src: "autoral"
      },
      {
        id: "informatica-pdf-nuvem-6",
        q: "A prefeitura quer divulgar um projeto a empresas interessadas por link, sem permitir que alterem o arquivo no Drive. A configuração adequada é compartilhar com qualquer pessoa que tenha o link, no perfil de:",
        options: [
          "Editor.",
          "Proprietário.",
          "Comentador, pois o Comentador altera o texto original.",
          "Administrador.",
          "Leitor."
        ],
        answer: 4,
        hint: "Quem só precisa ver o arquivo.",
        exp: "O perfil Leitor permite apenas visualizar, o que impede alterações no arquivo compartilhado.",
        src: "autoral"
      },
      {
        id: "informatica-pdf-nuvem-7",
        q: "Uma planilha com CPF e endereço de servidores precisa ser compartilhada com duas colegas do setor pessoal. A configuração mais segura é:",
        options: [
          "Qualquer pessoa com o link pode editar.",
          "Qualquer pessoa na internet pode visualizar.",
          "Acesso restrito, apenas às duas colegas, com o perfil necessário.",
          "Publicar o arquivo na web e enviar o link por mensagem.",
          "Anexar o arquivo em um grupo aberto de mensagens."
        ],
        answer: 2,
        hint: "Menos pessoas com acesso, menos risco.",
        exp: "Dados pessoais devem ser compartilhados apenas com quem precisa, com o menor perfil possível. Link aberto ou publicação na web amplia o risco de vazamento.",
        src: "autoral"
      },
      {
        id: "informatica-pdf-nuvem-8",
        q: "Um servidor usa o Drive para Computador, que sincroniza uma pasta com a nuvem. Ao excluir um arquivo dessa pasta no computador, o que ocorre, em regra?",
        options: [
          "Nada; a exclusão não afeta a nuvem.",
          "A exclusão é sincronizada e o arquivo vai para a lixeira da nuvem, de onde pode ser restaurado por prazo limitado.",
          "O arquivo é copiado para o celular de todos os colegas.",
          "A nuvem apaga também todos os outros arquivos da pasta.",
          "O arquivo é transformado em PDF."
        ],
        answer: 1,
        hint: "Sincronizar significa manter os dois lados iguais.",
        exp: "A sincronização reflete a exclusão na nuvem; o arquivo vai para a lixeira, onde pode ser restaurado por tempo limitado. Sincronização não substitui o backup.",
        src: "autoral"
      },
      {
        id: "informatica-pdf-nuvem-9",
        q: "Sobre a assinatura digital em um PDF, é correto afirmar que ela:",
        options: [
          "impede que o documento seja impresso.",
          "dispensa o uso de certificado digital.",
          "serve apenas para reduzir o tamanho do arquivo.",
          "permite verificar a autoria e se o documento foi alterado após a assinatura.",
          "é uma imagem da rubrica, sem validade técnica."
        ],
        answer: 3,
        hint: "Autoria e integridade.",
        exp: "A assinatura digital com certificado permite conferir quem assinou e detectar qualquer alteração posterior ao documento.",
        src: "autoral"
      },
      {
        id: "informatica-pdf-nuvem-10",
        q: "Um PDF tem 20 páginas, mas o servidor precisa imprimir apenas da página 3 à 5. Na janela de impressão, deve indicar o intervalo:",
        options: [
          "3-5",
          "3+5",
          "3;20",
          "5-3-20",
          "1-20"
        ],
        answer: 0,
        hint: "O hífen indica sequência de páginas.",
        exp: "Na janela de impressão, o intervalo 3-5 imprime as páginas 3, 4 e 5.",
        src: "autoral"
      }
    ]
  },
  {
    id: "informatica-seguranca",
    name: "Segurança da informação",
    topic: "Senhas, 2FA, golpes, malwares e backup",
    resumo: "Pilares: confidencialidade, integridade, disponibilidade e autenticidade; não repúdio impede o autor de negar a autoria. Autenticação comprova quem é o usuário; autorização define o que ele pode fazer; menor privilégio dá só o acesso necessário. Senha forte é longa, única por serviço e não pessoal. A autenticação em dois fatores combina duas categorias (algo que sabe e algo que possui). Phishing usa mensagem falsa; ransomware sequestra arquivos; cavalo de troia finge ser programa legítimo; keylogger registra o que se digita. Backup deve ficar fora do mesmo local e ser testado.",
    questions: [
      {
        id: "informatica-seguranca-1",
        q: "Na Administração Pública, a segurança de dados e comunicações digitais baseia-se em princípios fundamentais. Assinale a alternativa correta:",
        options: [
          "A Confidencialidade garante que a informação esteja sempre acessível, mesmo diante de falhas ou ataques de negação de serviço.",
          "O Não repúdio garante que o autor de uma transação ou assinatura digital não possa negar a autoria, permitindo verificar a origem da informação.",
          "Segundo a LGPD, o consentimento é a única base legal para tratar dados pessoais no setor público.",
          "A criptografia de ponta a ponta em videoconferências visa assegurar a Disponibilidade da rede.",
          "O backup em nuvem tem como finalidade primordial garantir a Autenticidade dos arquivos."
        ],
        answer: 1,
        hint: "Quem assina não pode dizer depois que não foi ele.",
        exp: "O não repúdio impede que o autor negue a autoria de uma operação. Disponibilidade é acesso contínuo; confidencialidade é sigilo; e a LGPD prevê várias bases legais além do consentimento.",
        src: "FURB Edital 001/2026 (Arquiteto), questão 16"
      },
      {
        id: "informatica-seguranca-2",
        q: "Um servidor usa a mesma senha, simples, no e-mail institucional, no banco e em redes sociais. O principal risco dessa prática é:",
        options: [
          "a senha vazada em um serviço poder ser usada para invadir os demais.",
          "o computador ficar mais lento.",
          "a internet deixar de funcionar.",
          "o antivírus ser desinstalado automaticamente.",
          "os arquivos serem criptografados no ato do login."
        ],
        answer: 0,
        hint: "Uma chave que abre várias portas.",
        exp: "Reutilizar senha permite que o vazamento em um serviço comprometa todos os outros. Recomenda-se senha longa e única para cada serviço, de preferência com gerenciador de senhas.",
        src: "autoral"
      },
      {
        id: "informatica-seguranca-3",
        q: "Um sistema da prefeitura exige a senha e, em seguida, um código enviado ao celular do usuário. Esse recurso é conhecido como:",
        options: [
          "autenticação em dois fatores.",
          "backup incremental.",
          "defragmentação de disco.",
          "firewall pessoal.",
          "compactação de dados."
        ],
        answer: 0,
        hint: "Duas comprovações de identidade diferentes.",
        exp: "A autenticação em dois fatores combina algo que o usuário sabe (senha) com algo que possui (celular), dificultando o acesso mesmo se a senha vazar.",
        src: "autoral"
      },
      {
        id: "informatica-seguranca-4",
        q: "Um servidor recebe e-mail dizendo que sua conta será bloqueada em 24 horas, com um link para 'confirmar os dados'. A conduta mais adequada é:",
        options: [
          "clicar no link e informar a senha rapidamente.",
          "responder ao e-mail com os dados solicitados.",
          "encaminhar o e-mail a todos os colegas.",
          "baixar o anexo para verificar o conteúdo.",
          "não clicar, verificar o remetente e comunicar o setor de tecnologia da informação."
        ],
        answer: 4,
        hint: "Urgência e link suspeito são sinais de golpe.",
        exp: "A mensagem tem características de phishing: urgência, ameaça e link para coleta de dados. Não se deve clicar nem fornecer dados; o correto é comunicar o setor responsável.",
        src: "autoral"
      },
      {
        id: "informatica-seguranca-5",
        q: "Um código malicioso que criptografa os arquivos do computador e exige pagamento para liberá-los é chamado de:",
        options: [
          "spyware.",
          "ransomware.",
          "adware.",
          "firewall.",
          "cookie."
        ],
        answer: 1,
        hint: "Em inglês, 'ransom' significa resgate.",
        exp: "Ransomware sequestra os dados por criptografia e cobra resgate. O backup atualizado e guardado fora do computador é a principal defesa.",
        src: "autoral"
      },
      {
        id: "informatica-seguranca-6",
        q: "Sobre cópias de segurança (backup), é INCORRETO afirmar que:",
        options: [
          "é recomendável testar periodicamente a restauração das cópias.",
          "manter uma cópia em local distinto reduz o risco de perda por incêndio ou roubo.",
          "o backup incremental copia apenas o que mudou desde o último backup.",
          "uma cópia guardada no mesmo computador do original protege contra roubo do equipamento e contra ransomware.",
          "a regra 3-2-1 recomenda três cópias, em duas mídias diferentes, com uma delas fora do local."
        ],
        answer: 3,
        hint: "Se o computador some, a cópia que estava nele some junto.",
        exp: "A cópia no mesmo equipamento se perde junto com o original em caso de roubo, falha ou ransomware. As demais afirmações descrevem boas práticas corretas.",
        src: "autoral"
      },
      {
        id: "informatica-seguranca-7",
        q: "Um estagiário do setor de obras precisa consultar apenas as pastas de processos do seu setor. O princípio de controle de acesso que justifica liberar somente isso é o do:",
        options: [
          "acesso universal.",
          "compartilhamento irrestrito.",
          "menor privilégio.",
          "login único para todos.",
          "anonimato."
        ],
        answer: 2,
        hint: "Só o necessário para a função.",
        exp: "O princípio do menor privilégio concede a cada usuário apenas os acessos necessários às suas atividades, reduzindo riscos de vazamento e erro.",
        src: "autoral"
      },
      {
        id: "informatica-seguranca-8",
        q: "Um servidor instala um 'programa gratuito para ver plantas' que, na verdade, abre uma porta para invasores controlarem o computador. Esse código malicioso é um:",
        options: [
          "firewall.",
          "certificado digital.",
          "cavalo de troia (trojan).",
          "antivírus.",
          "backup."
        ],
        answer: 2,
        hint: "Parece legítimo por fora, mas esconde algo por dentro.",
        exp: "O cavalo de troia se apresenta como programa útil, mas executa ações maliciosas, como permitir acesso remoto ao invasor.",
        src: "autoral"
      },
      {
        id: "informatica-seguranca-9",
        q: "Um programa malicioso registra tudo o que a pessoa digita no teclado, inclusive senhas, e envia a terceiros. Trata-se de um:",
        options: [
          "keylogger.",
          "worm de rede.",
          "firewall.",
          "certificado.",
          "plug-in de navegador legítimo."
        ],
        answer: 0,
        hint: "Registra as teclas.",
        exp: "Keylogger é um tipo de spyware que captura as teclas digitadas, permitindo o roubo de senhas e outras informações.",
        src: "autoral"
      },
      {
        id: "informatica-seguranca-10",
        q: "No controle de acesso a sistemas, a etapa em que o sistema confirma quem é o usuário (por exemplo, com login e senha) chama-se:",
        options: [
          "autorização.",
          "auditoria.",
          "criptografia.",
          "compactação.",
          "autenticação."
        ],
        answer: 4,
        hint: "Autorização define o que pode; esta etapa vem antes.",
        exp: "Autenticação é a comprovação da identidade do usuário; autorização é a definição do que ele pode acessar ou fazer depois de identificado.",
        src: "autoral"
      }
    ]
  },
  {
    id: "informatica-lgpd",
    name: "LGPD: Lei 13.709/2018",
    topic: "Proteção de dados pessoais",
    resumo: "Dado pessoal: informação relacionada a pessoa natural identificada ou identificável (art. 5º, I). Dado sensível: origem racial ou étnica, convicção religiosa, opinião política, filiação a sindicato ou organização, saúde, vida sexual, dado genético ou biométrico (art. 5º, II). Titular é a pessoa a quem os dados se referem; controlador decide sobre o tratamento; operador trata em nome do controlador; encarregado é o canal entre controlador, titulares e ANPD. A ANPD fiscaliza a lei. Bases legais (art. 7º) incluem consentimento, obrigação legal e execução de políticas públicas pela administração. Princípios (art. 6º): finalidade, adequação, necessidade, livre acesso, qualidade, transparência, segurança, prevenção, não discriminação e responsabilização.",
    questions: [
      {
        id: "informatica-lgpd-1",
        q: "Segundo a Lei 13.709/2018 (LGPD), dado pessoal é:",
        options: [
          "apenas o dado de pessoas falecidas.",
          "somente o número do CPF.",
          "qualquer dado de empresas, como o CNPJ.",
          "informação sobre pessoa natural identificada ou identificável.",
          "somente o dado coletado pela internet."
        ],
        answer: 3,
        hint: "Pessoa natural é pessoa física.",
        exp: "O art. 5º, I, define dado pessoal como informação relacionada a pessoa natural identificada ou identificável.",
        src: "autoral"
      },
      {
        id: "informatica-lgpd-2",
        q: "Entre os dados abaixo, o que a LGPD classifica como dado pessoal sensível é:",
        options: [
          "o nome completo do servidor.",
          "o endereço de e-mail institucional.",
          "o número de matrícula.",
          "a data de nascimento.",
          "a filiação a sindicato."
        ],
        answer: 4,
        hint: "O rol sensível inclui convicções e filiações.",
        exp: "O art. 5º, II, lista como sensíveis, entre outros, a origem racial ou étnica, a convicção religiosa, a opinião política, a filiação a sindicato ou organização e dados de saúde, genéticos ou biométricos.",
        src: "autoral"
      },
      {
        id: "informatica-lgpd-3",
        q: "Um munícipe preenche seus dados no portal da prefeitura para solicitar um serviço. Nessa situação, o munícipe é o __________ e a prefeitura, em regra, o __________. Preenchem corretamente as lacunas:",
        options: [
          "operador; encarregado.",
          "titular; controlador.",
          "controlador; titular.",
          "encarregado; operador.",
          "titular; operador."
        ],
        answer: 1,
        hint: "Quem é dono dos dados e quem decide sobre o tratamento?",
        exp: "Titular é a pessoa natural a quem os dados se referem; controlador é quem decide sobre o tratamento, aqui a prefeitura.",
        src: "autoral"
      },
      {
        id: "informatica-lgpd-4",
        q: "Uma empresa contratada hospeda o sistema de cadastro da prefeitura e trata os dados exclusivamente em nome e conforme as ordens do município. Na LGPD, essa empresa é:",
        options: [
          "operadora.",
          "titular.",
          "encarregada.",
          "autoridade nacional.",
          "controladora única e independente."
        ],
        answer: 0,
        hint: "Trata dados em nome de outro.",
        exp: "Operador é quem realiza o tratamento de dados pessoais em nome do controlador (art. 5º, VII).",
        src: "autoral"
      },
      {
        id: "informatica-lgpd-5",
        q: "A pessoa indicada pelo controlador para atuar como canal de comunicação entre o controlador, os titulares e a Autoridade Nacional de Proteção de Dados é o:",
        options: [
          "operador.",
          "titular.",
          "ouvidor de trânsito.",
          "auditor fiscal.",
          "encarregado."
        ],
        answer: 4,
        hint: "Também conhecido pela sigla DPO.",
        exp: "O encarregado é indicado pelo controlador como canal de comunicação com titulares e com a ANPD (art. 5º, VIII).",
        src: "autoral"
      },
      {
        id: "informatica-lgpd-6",
        q: "O órgão responsável por zelar, implementar e fiscalizar o cumprimento da LGPD em todo o território nacional é a:",
        options: [
          "Agência Nacional de Telecomunicações.",
          "Autoridade Nacional de Proteção de Dados (ANPD).",
          "Junta Comercial.",
          "Receita Federal.",
          "Câmara Municipal de Itapema."
        ],
        answer: 1,
        hint: "A sigla tem as letras A, N, P, D.",
        exp: "A ANPD é o órgão da administração pública responsável por zelar, implementar e fiscalizar o cumprimento da LGPD (art. 5º, XIX).",
        src: "autoral"
      },
      {
        id: "informatica-lgpd-7",
        q: "A prefeitura trata dados de beneficiários de um programa social previsto em lei municipal. Sobre a base legal desse tratamento, é correto afirmar que:",
        options: [
          "só é possível com consentimento de cada beneficiário, sem exceção.",
          "é proibido, pois o poder público não pode tratar dados pessoais.",
          "depende de autorização judicial em todos os casos.",
          "só vale se os dados forem vendidos a empresas.",
          "a administração pode tratar dados necessários à execução de políticas públicas previstas em lei, sem depender apenas do consentimento."
        ],
        answer: 4,
        hint: "O art. 7º tem uma base específica para a administração pública.",
        exp: "O art. 7º, III, permite à administração pública tratar e compartilhar dados necessários à execução de políticas públicas previstas em leis e regulamentos. O consentimento não é a única base legal.",
        src: "autoral"
      },
      {
        id: "informatica-lgpd-8",
        q: "A prefeitura coletou o CPF de moradores apenas para inscrição em um curso e depois o utilizou para enviar propaganda de uma empresa privada. Essa conduta fere principalmente o princípio da:",
        options: [
          "finalidade.",
          "livre acesso.",
          "qualidade dos dados.",
          "prevenção.",
          "transparência."
        ],
        answer: 0,
        hint: "O dado foi usado para um propósito diferente do informado.",
        exp: "O princípio da finalidade (art. 6º, I) exige tratamento para propósitos legítimos, específicos, explícitos e informados ao titular, sem uso posterior incompatível.",
        src: "autoral"
      },
      {
        id: "informatica-lgpd-9",
        q: "Para agendar uma consulta de protocolo, o formulário da prefeitura passou a pedir religião e filiação política do cidadão. Isso contraria, principalmente, o princípio da:",
        options: [
          "livre acesso.",
          "necessidade, que limita o tratamento ao mínimo necessário.",
          "segurança.",
          "responsabilização.",
          "qualidade dos dados."
        ],
        answer: 1,
        hint: "Pedir mais dados do que o necessário.",
        exp: "O princípio da necessidade (art. 6º, III) limita o tratamento ao mínimo necessário à finalidade, com dados pertinentes, proporcionais e não excessivos.",
        src: "autoral"
      },
      {
        id: "informatica-lgpd-10",
        q: "O servidor de um sistema municipal descobre que dados de munícipes foram acessados indevidamente. Segundo a LGPD, se o incidente puder acarretar risco ou dano relevante aos titulares, o controlador deve:",
        options: [
          "ocultar o fato para evitar pânico.",
          "aguardar que os titulares descubram sozinhos.",
          "comunicar à ANPD e aos titulares.",
          "apagar os registros de acesso do sistema.",
          "transferir a responsabilidade ao titular."
        ],
        answer: 2,
        hint: "A lei exige transparência em caso de incidente de segurança.",
        exp: "O art. 48 determina que o controlador comunique à ANPD e ao titular a ocorrência de incidente de segurança que possa acarretar risco ou dano relevante.",
        src: "autoral"
      }
    ]
  }
]);
