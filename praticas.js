// Vídeo e prática de cada aula. O número é o da aula.
// Tipos de atividade: ordenar, classificar, completar, calcular e escolher.
// Em "completar", a resposta de cada lacuna fica entre colchetes.
const PRATICAS = {
  1: {
    atividades: [
      {
        id: "servicos",
        tipo: "classificar",
        titulo: "Quem cuida do quê?",
        enunciado: "Leve cada exemplo para o modelo certo.",
        grupos: [
          {
            nome: "Servidor local",
            dica: "A empresa compra e mantém tudo",
            itens: ["Trocar o disco que queimou", "Cuidar do ar-condicionado da sala"]
          },
          { nome: "IaaS", dica: "Aluga máquinas virtuais", itens: ["Criar uma VM e instalar o Linux nela"] },
          { nome: "PaaS", dica: "Publica o código em uma plataforma pronta", itens: ["Enviar só o código do site"] },
          {
            nome: "SaaS",
            dica: "Usa o programa pronto",
            itens: ["Abrir o e-mail pelo navegador", "Editar uma planilha on-line"]
          }
        ],
        explicacao: "Quanto mais pronto o serviço, menos a equipe administra, e menor é o controle sobre a infraestrutura."
      },
      {
        id: "criterios",
        tipo: "completar",
        titulo: "Complete os critérios de escolha",
        enunciado: "Sobram duas peças.",
        frases: [
          "O ambiente [híbrido] combina servidor local e nuvem.",
          "Uma loja com picos de acesso ganha com a [elasticidade] da nuvem, que aumenta e diminui recursos.",
          "Dados de saúde exigem atenção à [conformidade], ou seja, às leis e normas."
        ],
        extras: ["isolado", "ergonomia"],
        explicacao: "Não existe modelo melhor em tudo. A escolha depende de custo, controle, disponibilidade, segurança e conformidade."
      },
      {
        id: "casos",
        tipo: "escolher",
        titulo: "Escolha para cada empresa",
        enunciado: "Escolha a melhor resposta para cada caso.",
        perguntas: [
          {
            texto: "Um escritório com dez pessoas não tem equipe de TI e só usa e-mail e documentos. Por onde começar?",
            opcoes: ["Sala de servidores própria", "Serviços prontos (SaaS)", "Dois racks redundantes"],
            certa: "Serviços prontos (SaaS)",
            porque: "Sem equipe para manter servidores, o serviço pronto reduz custo e risco."
          },
          {
            texto: "Qual destas tarefas é do administrador de sistemas?",
            opcoes: ["Decidir quais produtos a empresa vai vender", "Manter serviços disponíveis e seguros", "Escrever as campanhas da empresa"],
            certa: "Manter serviços disponíveis e seguros",
            porque: "Ele também cuida de contas, backup, atualizações e documentação."
          },
          {
            texto: "Você vai abrir um servidor para trocar a memória. O que fazer primeiro?",
            opcoes: ["Tocar na placa para sentir o calor", "Retirar a memória com ele ligado", "Desligar e tirar da tomada"],
            certa: "Desligar e tirar da tomada",
            porque: "Depois, descarregue a eletricidade estática antes de tocar nos componentes."
          }
        ]
      }
    ]
  },
  2: {
    atividades: [
      {
        id: "topologias",
        tipo: "classificar",
        titulo: "Físico ou lógico?",
        enunciado: "Leve cada informação para o diagrama em que ela aparece.",
        grupos: [
          {
            nome: "Topologia física",
            dica: "Onde as coisas estão",
            itens: ["Cabo que sai da porta 12 do switch", "Posição do rack na sala", "Tomada de rede da bancada 3"]
          },
          {
            nome: "Topologia lógica",
            dica: "Como a rede se organiza",
            itens: ["Endereço 192.168.10.0/24", "Gateway da rede dos alunos", "VLAN dos convidados"]
          }
        ],
        explicacao: "Os dois diagramas se completam: um ajuda a achar o cabo, o outro ajuda a entender o caminho dos dados."
      },
      {
        id: "enderecos",
        tipo: "calcular",
        titulo: "Calcule os endereços",
        enunciado: "Considere redes IPv4 e desconte o endereço de rede e o de broadcast.",
        dados: [["Rede A", "192.168.10.0/24"], ["Rede B", "192.168.20.0/26"]],
        campos: [
          { rotulo: "Computadores possíveis na rede A", resposta: 254 },
          { rotulo: "Computadores possíveis na rede B", resposta: 62 },
          { rotulo: "Último número do broadcast da rede B", antes: "192.168.20.", resposta: 63 }
        ],
        explicacao: "Em /24 sobram 8 bits: 256 endereços menos 2. Em /26 sobram 6 bits: 64 menos 2."
      },
      {
        id: "git",
        tipo: "ordenar",
        titulo: "Registre no Git",
        enunciado: "Coloque os comandos na ordem de uso.",
        itens: ["git clone ENDERECO", "git add inventario.csv", "git commit -m \"Adiciona inventário\"", "git push"],
        explicacao: "O commit registra a versão no seu computador. O push envia essa versão para o repositório da equipe."
      }
    ]
  },
  3: {
    atividades: [
      {
        id: "rack",
        tipo: "ordenar",
        titulo: "Monte o rack",
        enunciado: "Coloque os itens do topo até a base.",
        itens: ["Patch panel", "Switch", "Servidor", "Nobreak"],
        explicacao: "O mais pesado fica embaixo, para o rack não tombar. Patch panel e switch ficam próximos para usar cabos curtos."
      },
      {
        id: "raid",
        tipo: "classificar",
        titulo: "Escolha o RAID",
        enunciado: "Ligue cada característica ao nível de RAID.",
        grupos: [
          { nome: "RAID 0", itens: ["Divide os dados e não tolera falhas"] },
          { nome: "RAID 1", itens: ["Mantém cópia igual em dois discos"] },
          { nome: "RAID 5", itens: ["Usa paridade e tolera a falha de um disco"] },
          { nome: "RAID 6", itens: ["Usa paridade dupla e tolera a falha de dois discos"] }
        ],
        explicacao: "RAID mantém o serviço no ar quando um disco falha, mas não substitui backup."
      },
      {
        id: "nobreak",
        tipo: "calcular",
        titulo: "Confira a carga do nobreak",
        enunciado: "O nobreak do exemplo entrega até 800 W.",
        dados: [["Servidor", "350 W"], ["Switch PoE", "150 W"], ["Firewall e modem", "60 W"]],
        campos: [
          { rotulo: "Potência total", resposta: 560, depois: "W" },
          { rotulo: "Uso da capacidade", resposta: 70, depois: "%" }
        ],
        explicacao: "350 + 150 + 60 = 560 W, e 560 ÷ 800 = 70%. A autonomia para essa carga está na tabela do fabricante."
      },
      {
        id: "hardware",
        tipo: "escolher",
        titulo: "Decida pelo hardware",
        enunciado: "Escolha a melhor resposta para cada caso.",
        perguntas: [
          {
            texto: "O servidor travou de madrugada e não responde à rede. O que permite reiniciá-lo de casa?",
            opcoes: ["O gerenciamento fora de banda (iDRAC, iLO ou IPMI)", "A memória ECC", "O patch panel, que religa as portas da rede do servidor"],
            certa: "O gerenciamento fora de banda (iDRAC, iLO ou IPMI)",
            porque: "Ele funciona em uma porta própria, mesmo com o sistema operacional parado."
          },
          {
            texto: "Para que serve a memória ECC?",
            opcoes: ["Detectar e corrigir erros de memória", "Aumentar o espaço em disco", "Guardar uma cópia da memória em caso de queda de energia"],
            certa: "Detectar e corrigir erros de memória",
            porque: "Ela evita travamentos e dados corrompidos em máquinas que ficam ligadas o tempo todo."
          }
        ]
      }
    ]
  },
  4: {
    video: {
      arquivo: "media/fusao.mp4",
      capa: "media/fusao.jpg",
      titulo: "A máquina de fusão em ação",
      duracao: "30 segundos",
      observe: "que valor aparece na tela quando a fusão termina?"
    },
    atividades: [
      {
        id: "t568b",
        tipo: "ordenar",
        colunas: true,
        titulo: "Monte o conector no padrão T568B",
        enunciado: "Coloque os oito fios na ordem, do pino 1 ao pino 8.",
        itens: [
          { texto: "Branco-laranja", cor: "repeating-linear-gradient(90deg,#fff 0 6px,#f07f13 6px 10px)" },
          { texto: "Laranja", cor: "#f07f13" },
          { texto: "Branco-verde", cor: "repeating-linear-gradient(90deg,#fff 0 6px,#1f9a4b 6px 10px)" },
          { texto: "Azul", cor: "#2563c9" },
          { texto: "Branco-azul", cor: "repeating-linear-gradient(90deg,#fff 0 6px,#2563c9 6px 10px)" },
          { texto: "Verde", cor: "#1f9a4b" },
          { texto: "Branco-marrom", cor: "repeating-linear-gradient(90deg,#fff 0 6px,#7a4a26 6px 10px)" },
          { texto: "Marrom", cor: "#7a4a26" }
        ],
        explicacao: "No T568A, os pares laranja e verde trocam de lugar. Os pares azul e marrom ficam iguais nos dois padrões."
      },
      {
        id: "fusao",
        tipo: "ordenar",
        titulo: "Prepare a emenda de fibra",
        enunciado: "Coloque as etapas na ordem em que são feitas.",
        itens: ["Decapar a fibra", "Limpar a fibra", "Clivar a ponta", "Fundir as duas pontas", "Proteger a emenda"],
        explicacao: "Pular ou inverter etapas aumenta a perda da emenda. A limpeza vem antes da clivagem, e o corte precisa ficar a 90° do eixo da fibra."
      },
      {
        id: "limites",
        tipo: "completar",
        titulo: "Complete os limites do enlace",
        enunciado: "Sobram duas peças.",
        frases: [
          "Um enlace de cobre em par trançado pode ter até [100 metros].",
          "O PoE 802.3af fornece até [15,4 W] por porta, e o 802.3at, até [30 W].",
          "A fibra [monomodo] tem o núcleo mais fino e serve para longas distâncias. A [multimodo] é usada em distâncias menores."
        ],
        extras: ["300 metros", "90 W"],
        explicacao: "Os 90 W aparecem no padrão mais novo, o 802.3bt. O orçamento de potência do switch é a soma que ele consegue entregar em todas as portas."
      },
      {
        id: "falhas",
        tipo: "escolher",
        titulo: "Descubra o que aconteceu",
        enunciado: "Escolha a melhor explicação para cada caso.",
        perguntas: [
          {
            texto: "No teste de continuidade, todos os pinos acendem, menos o 2. Qual é a causa mais provável?",
            opcoes: ["O fio do pino 2 não fez contato em uma das pontas", "O cabo passou de 100 metros e perdeu o sinal só nesse fio", "As duas pontas usam o mesmo padrão"],
            certa: "O fio do pino 2 não fez contato em uma das pontas",
            porque: "Um único pino apagado indica circuito aberto. Descubra qual ponta falhou antes de refazer."
          },
          {
            texto: "Uma ponta foi feita em T568A e a outra em T568B. O que você montou?",
            opcoes: ["Um cabo direto", "Um cabo cruzado (crossover)", "Um cabo que não funciona em nenhum caso"],
            certa: "Um cabo cruzado (crossover)",
            porque: "Os pares laranja e verde ficam trocados. No cabeamento do laboratório, use o mesmo padrão nas duas pontas."
          },
          {
            texto: "No vídeo, a máquina mostra 0,01 no fim da fusão. O que esse número indica?",
            opcoes: ["O comprimento da fibra, em metros", "A perda estimada da emenda, em dB", "O tempo de fusão, em segundos"],
            certa: "A perda estimada da emenda, em dB",
            porque: "Quanto menor a perda, melhor a emenda. Abaixo de 0,05 dB, ela é considerada ótima no material da disciplina."
          }
        ]
      }
    ]
  },
  6: {
    video: {
      arquivo: "media/otdr.mp4",
      capa: "media/otdr.jpg",
      titulo: "Medindo uma fibra com o OTDR",
      duracao: "50 segundos",
      observe: "em que aba aparecem a distância e a perda de cada evento?"
    },
    atividades: [
      {
        id: "camadas",
        tipo: "ordenar",
        titulo: "Diagnostique por camadas",
        enunciado: "Um computador está sem internet. Coloque as verificações na ordem.",
        itens: [
          "Cabo e luz da porta",
          "Endereço IP do computador",
          "Ping no gateway",
          "Ping em um endereço externo",
          "Resolução de nomes (DNS)"
        ],
        explicacao: "Comece pelo mais básico. Se o cabo está solto, nenhum teste de cima vai funcionar."
      },
      {
        id: "comandos",
        tipo: "classificar",
        titulo: "Windows ou Linux?",
        enunciado: "Leve cada comando para o sistema em que ele é o padrão.",
        grupos: [
          { nome: "Windows", itens: ["ipconfig /all", "tracert 8.8.8.8"] },
          { nome: "Linux", itens: ["ip -br address", "traceroute 8.8.8.8", "ping -c 4 192.168.10.1"] }
        ],
        explicacao: "O ping existe nos dois. No Linux ele repete até ser interrompido, e a opção -c define quantas vezes."
      },
      {
        id: "sintomas",
        tipo: "escolher",
        titulo: "Leia o sintoma",
        enunciado: "Escolha a melhor resposta para cada caso.",
        perguntas: [
          {
            texto: "O computador recebeu o endereço 169.254.18.7. O que isso sugere?",
            opcoes: ["Ele não recebeu resposta do servidor DHCP", "O servidor DNS demorou para responder ao nome", "O cabo é de fibra"],
            certa: "Ele não recebeu resposta do servidor DHCP",
            porque: "Endereços 169.254.x.x são escolhidos pelo próprio computador quando falta o DHCP."
          },
          {
            texto: "O ping em 8.8.8.8 funciona, mas nenhum site abre pelo nome. Onde procurar?",
            opcoes: ["No DNS", "No conector RJ45", "No nobreak"],
            certa: "No DNS",
            porque: "Se há caminho até um endereço externo, falta traduzir os nomes."
          },
          {
            texto: "Antes de conectar uma fibra, o que fazer com o conector?",
            opcoes: ["Tocar na ponta para sentir a sujeira", "Soprar com a boca", "Limpar com material próprio"],
            certa: "Limpar com material próprio",
            porque: "Sujeira e umidade aumentam a perda e podem riscar a ponta."
          },
          {
            texto: "No vídeo do OTDR, em que aba aparecem a distância e a perda de cada evento?",
            opcoes: ["Setup", "Results", "Events"],
            certa: "Events",
            porque: "A tabela de eventos mostra onde está cada emenda, conector ou dobra e quanto sinal se perde ali."
          }
        ]
      }
    ]
  },
  7: {
    atividades: [
      {
        id: "protege",
        tipo: "classificar",
        titulo: "Protege de verdade?",
        enunciado: "Separe as medidas que protegem a rede das que só parecem proteger.",
        grupos: [
          {
            nome: "Protege",
            itens: ["WPA3 com senha forte", "Rede de convidados isolada", "WPS desativado", "Senha de administração trocada"]
          },
          { nome: "Não basta", itens: ["Ocultar o nome da rede", "Filtrar por endereço MAC"] }
        ],
        explicacao: "O nome oculto e os endereços MAC podem ser vistos no ar por quem captura o tráfego, e um MAC pode ser copiado."
      },
      {
        id: "wifi",
        tipo: "completar",
        titulo: "Complete o plano de Wi-Fi",
        enunciado: "Sobram duas peças.",
        frases: [
          "A faixa de [2,4 GHz] alcança mais longe, mas tem mais interferência.",
          "A faixa de [6 GHz] só existe a partir do Wi-Fi 6E.",
          "No WPA3 Personal, a autenticação usa o [SAE].",
          "No modo Enterprise, cada pessoa entra com a própria conta, verificada por um servidor [RADIUS]."
        ],
        extras: ["WEP", "DHCP"],
        explicacao: "O modo Enterprise permite bloquear uma pessoa sem trocar a senha de todas."
      },
      {
        id: "testes",
        tipo: "escolher",
        titulo: "Decida na instalação",
        enunciado: "Escolha a melhor resposta para cada caso.",
        perguntas: [
          {
            texto: "Como provar que a rede de convidados está isolada?",
            opcoes: [
              "Conferir se o nome e a senha dela são diferentes dos usados na rede interna",
              "Medir a velocidade da internet",
              "Tentar alcançar um aparelho interno a partir dela e ver a tentativa falhar"
            ],
            certa: "Tentar alcançar um aparelho interno a partir dela e ver a tentativa falhar",
            porque: "O teste precisa mostrar o bloqueio, não só a conexão."
          },
          {
            texto: "Um aparelho antigo não aceita WPA3. Qual é a melhor saída?",
            opcoes: [
              "Usar o modo de transição WPA2/WPA3 enquanto ele for necessário",
              "Deixar a rede aberta",
              "Voltar toda a rede para o WEP, que funciona em aparelhos antigos"
            ],
            certa: "Usar o modo de transição WPA2/WPA3 enquanto ele for necessário",
            porque: "O modo de transição atende aparelhos antigos, mas reduz a proteção. Planeje a troca."
          }
        ]
      }
    ]
  },
  8: {
    atividades: [
      {
        id: "redes",
        tipo: "classificar",
        titulo: "Escolha a rede virtual",
        enunciado: "Ligue cada necessidade ao modo de rede.",
        grupos: [
          {
            nome: "Bridge",
            dica: "A VM aparece na rede física",
            itens: ["Servidor acessado por outros computadores do laboratório"]
          },
          { nome: "NAT", dica: "A VM sai pelo endereço do hospedeiro", itens: ["VM que só precisa baixar atualizações"] },
          { nome: "Interna", dica: "Só as VMs conversam entre si", itens: ["Teste isolado entre duas VMs"] }
        ],
        explicacao: "Comece pelo modo mais restrito que atende ao teste."
      },
      {
        id: "memoria",
        tipo: "calcular",
        titulo: "Quantas VMs cabem?",
        enunciado: "Reserve 4 GB para o hipervisor e não use mais memória do que existe.",
        dados: [["Memória do servidor", "32 GB"], ["Memória por VM", "4 GB"]],
        campos: [
          { rotulo: "Memória livre para VMs", resposta: 28, depois: "GB" },
          { rotulo: "Quantidade de VMs", resposta: 7 }
        ],
        explicacao: "(32 − 4) ÷ 4 = 7 VMs. Na prática, deixe uma folga para crescer."
      },
      {
        id: "snapshot",
        tipo: "ordenar",
        titulo: "Use o snapshot com segurança",
        enunciado: "Coloque as etapas do teste na ordem.",
        itens: [
          "Criar o snapshot com nome claro",
          "Provocar a falha controlada",
          "Confirmar que a máquina parou de funcionar",
          "Restaurar o snapshot",
          "Verificar se tudo voltou ao normal"
        ],
        explicacao: "Sem o snapshot antes da mudança, não há para onde voltar."
      },
      {
        id: "conceitos",
        tipo: "escolher",
        titulo: "Separe os conceitos",
        enunciado: "Escolha a melhor resposta para cada caso.",
        perguntas: [
          {
            texto: "Por que o snapshot não substitui o backup?",
            opcoes: [
              "Porque ele depende do mesmo armazenamento da VM",
              "Porque ele só guarda o nome da VM",
              "Porque ele guarda só a configuração, e não os dados da VM"
            ],
            certa: "Porque ele depende do mesmo armazenamento da VM",
            porque: "Se o disco falhar, a VM e o snapshot se perdem juntos."
          },
          {
            texto: "O que é um hipervisor do tipo 1?",
            opcoes: [
              "O que roda como programa dentro do Windows de uso diário",
              "O que roda direto no hardware",
              "O que só executa contêineres"
            ],
            certa: "O que roda direto no hardware",
            porque: "Proxmox VE e Hyper-V são exemplos do tipo 1."
          }
        ]
      }
    ]
  },
  9: {
    atividades: [
      {
        id: "regras",
        tipo: "ordenar",
        titulo: "Ordene as regras do firewall",
        enunciado: "A rede de convidados deve acessar só a internet. Coloque as regras na ordem de leitura.",
        itens: [
          "Permitir convidados ao DNS do firewall",
          "Bloquear convidados às redes internas",
          "Permitir convidados à internet",
          "Negar todo o resto"
        ],
        explicacao: "A primeira regra que combina é aplicada. Se a liberação da internet viesse antes do bloqueio, os convidados alcançariam a rede interna."
      },
      {
        id: "vlans",
        tipo: "classificar",
        titulo: "Separe as redes",
        enunciado: "Leve cada aparelho para a VLAN certa.",
        grupos: [
          { nome: "Administração", itens: ["Página de configuração do switch", "Interface de gestão do servidor"] },
          { nome: "Usuários", itens: ["Computador do financeiro", "Notebook da secretária"] },
          { nome: "Convidados", itens: ["Celular de um visitante"] }
        ],
        explicacao: "Separar as redes limita o estrago quando um aparelho é invadido."
      },
      {
        id: "conceitos",
        tipo: "completar",
        titulo: "Complete os conceitos",
        enunciado: "Sobram duas peças.",
        frases: [
          "A porta [tronco] transporta várias VLANs, e a porta de [acesso] atende uma só.",
          "O [NAT] permite que vários aparelhos usem um único endereço público.",
          "No WireGuard, a chave [privada] nunca sai do aparelho. A outra ponta recebe só a [pública]."
        ],
        extras: ["impressora", "temporária"],
        explicacao: "Cada ponta da VPN tem o seu próprio par de chaves."
      },
      {
        id: "vpn",
        tipo: "escolher",
        titulo: "Leia o cenário",
        enunciado: "Escolha a melhor resposta para cada caso.",
        perguntas: [
          {
            texto: "No firewall com estado, uma conexão iniciada de dentro foi permitida. O que acontece com a resposta?",
            opcoes: [
              "Ela precisa de uma regra de entrada separada",
              "Ela é aceita, porque pertence a uma conexão conhecida",
              "Ela é bloqueada, porque toda entrada vem de uma rede externa"
            ],
            certa: "Ela é aceita, porque pertence a uma conexão conhecida",
            porque: "O firewall guarda o estado das conexões abertas."
          },
          {
            texto: "O que indica AllowedIPs = 192.168.10.0/24 no cliente WireGuard?",
            opcoes: [
              "Que só esse endereço pode instalar a VPN",
              "Que a rede está bloqueada",
              "Que o tráfego para essa rede passa pela VPN"
            ],
            certa: "Que o tráfego para essa rede passa pela VPN",
            porque: "O que ficar fora dessa lista sai pela conexão comum."
          }
        ]
      }
    ]
  },
  11: {
    atividades: [
      {
        id: "instalacao",
        tipo: "ordenar",
        titulo: "Prepare o servidor",
        enunciado: "Coloque as etapas na ordem usada na aula.",
        itens: [
          "Conferir os requisitos e criar a VM",
          "Instalar o Windows Server 2025",
          "Definir nome, IP fixo e fuso horário",
          "Instalar as atualizações",
          "Aplicar o checklist de segurança",
          "Criar o snapshot identificado"
        ],
        explicacao: "O snapshot vem no fim para guardar um servidor já configurado e protegido."
      },
      {
        id: "superficie",
        tipo: "classificar",
        titulo: "Reduza a superfície de ataque",
        enunciado: "Separe o que manter do que mudar.",
        grupos: [
          { nome: "Manter", itens: ["Firewall local ativo", "Microsoft Defender ativo", "Atualizações em dia"] },
          {
            nome: "Mudar",
            itens: ["Serviço ligado que ninguém usa", "Conta comum no grupo de administradores", "Porta aberta sem motivo"]
          }
        ],
        explicacao: "Cada serviço, porta ou privilégio desnecessário é uma chance a mais para o invasor."
      },
      {
        id: "powershell",
        tipo: "completar",
        titulo: "Complete os comandos",
        enunciado: "Sobram duas peças.",
        frases: [
          "[New-NetIPAddress] define o IP fixo.",
          "[Rename-Computer] troca o nome do servidor.",
          "[Get-NetFirewallProfile] mostra a situação do firewall."
        ],
        extras: ["Remove-Item", "Stop-Process"],
        explicacao: "No PowerShell, o nome do comando começa com um verbo, como Get, New ou Set."
      },
      {
        id: "edicoes",
        tipo: "escolher",
        titulo: "Escolha com critério",
        enunciado: "Escolha a melhor resposta para cada caso.",
        perguntas: [
          {
            texto: "Qual instalação tem menos componentes e, por isso, menos o que atualizar?",
            opcoes: ["Desktop Experience", "As duas são iguais", "Server Core"],
            certa: "Server Core",
            porque: "Sem a área de trabalho, há menos programas expostos. A administração é feita por comando ou a distância."
          },
          {
            texto: "Por que um servidor precisa de IP fixo?",
            opcoes: [
              "Para que os clientes o encontrem sempre no mesmo endereço",
              "Para a internet ficar mais rápida",
              "Para que o servidor DHCP não precise guardar nenhum registro"
            ],
            certa: "Para que os clientes o encontrem sempre no mesmo endereço",
            porque: "Se o endereço do servidor de DNS mudasse, a rede pararia de resolver nomes."
          }
        ]
      }
    ]
  },
  12: {
    atividades: [
      {
        id: "objetos",
        tipo: "classificar",
        titulo: "O que é cada objeto?",
        enunciado: "Ligue cada exemplo ao objeto do Active Directory.",
        grupos: [
          { nome: "Unidade organizacional", itens: ["Pasta “Financeiro” que recebe uma GPO"] },
          { nome: "Grupo", itens: ["GG_Financeiro, que recebe acesso a uma pasta"] },
          { nome: "Usuário", itens: ["ana.souza, com senha própria"] },
          { nome: "GPO", itens: ["Regra que bloqueia a tela após 10 minutos"] }
        ],
        explicacao: "A unidade organizacional serve para organizar e aplicar políticas. O grupo serve para dar permissão."
      },
      {
        id: "permissao",
        tipo: "ordenar",
        titulo: "Dê acesso do jeito certo",
        enunciado: "Ana entrou no Financeiro. Coloque as etapas na ordem.",
        itens: [
          "Criar o grupo do setor",
          "Dar ao grupo a permissão na pasta",
          "Criar o usuário da Ana",
          "Colocar a Ana no grupo",
          "Testar um acesso permitido e um negado"
        ],
        explicacao: "Com a permissão no grupo, a próxima contratação só precisa entrar nele."
      },
      {
        id: "gpo",
        tipo: "completar",
        titulo: "Complete as regras",
        enunciado: "Sobram duas peças.",
        frases: [
          "A GPO ligada à unidade organizacional é aplicada [depois] da GPO do domínio.",
          "O comando [gpupdate] atualiza as políticas na estação.",
          "O comando [gpresult] mostra quais políticas foram aplicadas."
        ],
        extras: ["antes", "ping"],
        explicacao: "Em caso de conflito, vale a última política aplicada, que costuma ser a mais próxima do usuário ou do computador."
      },
      {
        id: "privilegio",
        tipo: "escolher",
        titulo: "Aplique o menor privilégio",
        enunciado: "Escolha a melhor resposta para cada caso.",
        perguntas: [
          {
            texto: "O estagiário precisa ler relatórios. Que acesso ele recebe?",
            opcoes: ["Leitura, por meio de um grupo", "Administrador do domínio, por garantia", "Controle total na pasta"],
            certa: "Leitura, por meio de um grupo",
            porque: "Cada pessoa recebe só o necessário para a sua tarefa."
          },
          {
            texto: "O que o Microsoft Entra ID acrescenta em um ambiente híbrido?",
            opcoes: [
              "Um segundo controlador de domínio dentro da empresa",
              "A mesma identidade para serviços locais e na nuvem",
              "Um cabo entre as filiais"
            ],
            certa: "A mesma identidade para serviços locais e na nuvem",
            porque: "Com ele, a empresa também pode exigir autenticação multifator nos serviços em nuvem."
          }
        ]
      }
    ]
  },
  13: {
    atividades: [
      {
        id: "dora",
        tipo: "ordenar",
        titulo: "Monte o processo DORA",
        enunciado: "Coloque as mensagens do DHCP na ordem.",
        itens: [
          "Discover: o cliente procura um servidor",
          "Offer: o servidor oferece um endereço",
          "Request: o cliente pede o endereço",
          "Acknowledge: o servidor confirma"
        ],
        explicacao: "As iniciais formam DORA. No Wireshark, as quatro aparecem nessa ordem."
      },
      {
        id: "registros",
        tipo: "classificar",
        titulo: "Escolha o registro de DNS",
        enunciado: "Leve cada necessidade para o tipo de registro.",
        grupos: [
          { nome: "A", itens: ["intranet aponta para 192.168.10.20"] },
          { nome: "CNAME", itens: ["www é apelido de intranet"] },
          { nome: "MX", itens: ["Qual servidor recebe o e-mail"] },
          { nome: "PTR", itens: ["De qual nome é o IP 192.168.10.20"] },
          { nome: "SRV", itens: ["Onde está o controlador de domínio"] }
        ],
        explicacao: "O PTR fica na zona reversa. O Active Directory depende dos registros SRV."
      },
      {
        id: "escopo",
        tipo: "completar",
        titulo: "Complete o escopo",
        enunciado: "Sobram duas peças.",
        frases: [
          "A [reserva] garante sempre o mesmo endereço para um aparelho.",
          "A [exclusão] retira do escopo endereços já usados por servidores.",
          "A [concessão] é o tempo em que o cliente pode usar o endereço."
        ],
        extras: ["partição", "assinatura"],
        explicacao: "Impressoras costumam receber reserva. Servidores usam IP fixo fora da faixa distribuída."
      },
      {
        id: "falhas",
        tipo: "escolher",
        titulo: "Resolva a falha",
        enunciado: "Escolha a melhor resposta para cada caso.",
        perguntas: [
          {
            texto: "Os clientes recebem um gateway estranho, que não existe na rede. Qual é a suspeita?",
            opcoes: ["Um registro MX errado", "Falta de memória no cliente", "Um DHCP não autorizado na rede"],
            certa: "Um DHCP não autorizado na rede",
            porque: "Um roteador doméstico ligado na tomada errada já causa isso."
          },
          {
            texto: "Você corrigiu um registro, mas o cliente ainda recebe o endereço antigo. O que fazer?",
            opcoes: ["Limpar o cache de DNS do cliente", "Mudar a faixa de endereços do DHCP", "Formatar o servidor"],
            certa: "Limpar o cache de DNS do cliente",
            porque: "No Windows, use ipconfig /flushdns."
          }
        ]
      }
    ]
  },
  14: {
    atividades: [
      {
        id: "permissoes",
        tipo: "classificar",
        titulo: "Leia as permissões",
        enunciado: "Leve cada permissão para o que ela permite ao dono do arquivo.",
        grupos: [
          { nome: "Ler e escrever", itens: ["rw-r--r--", "600"] },
          { nome: "Ler, escrever e executar", itens: ["rwxr-xr-x", "700"] },
          { nome: "Só ler", itens: ["r--r--r--", "400"] }
        ],
        explicacao: "Leitura vale 4, escrita vale 2 e execução vale 1. O primeiro número é do dono, o segundo é do grupo e o terceiro é dos outros."
      },
      {
        id: "ssh",
        tipo: "ordenar",
        titulo: "Proteja o SSH sem se trancar fora",
        enunciado: "Coloque as etapas na ordem segura.",
        itens: [
          "Gerar o par de chaves no cliente",
          "Copiar a chave pública para o servidor",
          "Testar a entrada com a chave",
          "Desativar a entrada por senha",
          "Validar com sshd -t e recarregar o serviço",
          "Testar em outra janela antes de sair"
        ],
        explicacao: "Se a senha for desativada antes do teste da chave, você pode perder o acesso ao servidor."
      },
      {
        id: "comandos",
        tipo: "completar",
        titulo: "Complete os comandos",
        enunciado: "Sobram duas peças.",
        frases: [
          "[systemctl] inicia, para e mostra a situação dos serviços.",
          "[journalctl] mostra os registros do sistema.",
          "[chown] muda o dono de um arquivo.",
          "[chmod] muda as permissões."
        ],
        extras: ["ipconfig", "gpupdate"],
        explicacao: "Para ver só o SSH, use journalctl -u ssh."
      },
      {
        id: "seguranca",
        tipo: "escolher",
        titulo: "Decida com segurança",
        enunciado: "Escolha a melhor resposta para cada caso.",
        perguntas: [
          {
            texto: "Qual arquivo pode ser copiado para o servidor?",
            opcoes: ["A chave privada", "A chave pública", "As duas chaves"],
            certa: "A chave pública",
            porque: "A privada fica no seu computador, de preferência protegida por senha."
          },
          {
            texto: "O que o Fail2ban faz?",
            opcoes: [
              "Recupera arquivos apagados",
              "Pede uma segunda senha depois da primeira tentativa errada",
              "Bloqueia endereços depois de várias tentativas com erro"
            ],
            certa: "Bloqueia endereços depois de várias tentativas com erro",
            porque: "Ele lê os registros e cria bloqueios temporários no firewall."
          }
        ]
      }
    ]
  },
  15: {
    atividades: [
      {
        id: "conceitos",
        tipo: "classificar",
        titulo: "Imagem, contêiner ou volume?",
        enunciado: "Leve cada descrição para o conceito certo.",
        grupos: [
          { nome: "Imagem", itens: ["Modelo pronto, que não muda", "É guardada em um registro, como o Docker Hub"] },
          { nome: "Contêiner", itens: ["Processo em execução criado a partir do modelo", "Pode ser removido e recriado"] },
          { nome: "Volume", itens: ["Guarda dados fora do contêiner"] }
        ],
        explicacao: "Um contêiner não leva um sistema operacional completo, como a VM. Ele usa o kernel do hospedeiro."
      },
      {
        id: "compose",
        tipo: "completar",
        titulo: "Complete o compose.yaml",
        enunciado: "Sobram duas peças.",
        frases: [
          "Em \"8080:80\", a porta [8080] é a do hospedeiro, e a porta [80] é a do contêiner.",
          "O final [:ro] deixa o volume só para leitura.",
          "O comando docker compose [up] cria e inicia os serviços."
        ],
        extras: ["down", "443"],
        explicacao: "Para acessar de outro computador, use o endereço do hospedeiro com a porta 8080."
      },
      {
        id: "publicar",
        tipo: "ordenar",
        titulo: "Publique o site",
        enunciado: "Coloque as etapas na ordem.",
        itens: [
          "Escrever a página",
          "Escrever o Dockerfile",
          "Construir a imagem",
          "Iniciar o contêiner",
          "Abrir a página em outro computador",
          "Enviar os arquivos ao Git"
        ],
        explicacao: "O comando docker compose up -d --build constrói a imagem e inicia o contêiner de uma vez."
      },
      {
        id: "praticas",
        tipo: "escolher",
        titulo: "Siga as boas práticas",
        enunciado: "Escolha a melhor resposta para cada caso.",
        perguntas: [
          {
            texto: "Onde colocar a senha do banco de dados?",
            opcoes: ["Escrita no Dockerfile", "No Git, desde que o repositório seja privado", "Fora da imagem, em variável ou segredo"],
            certa: "Fora da imagem, em variável ou segredo",
            porque: "Quem baixa a imagem ou o repositório consegue ler o que está dentro."
          },
          {
            texto: "Você editou um arquivo dentro do contêiner e o recriou. O que acontece com a mudança?",
            opcoes: ["Ela é salva na imagem", "Ela continua lá, porque a imagem é atualizada junto", "Ela se perde, porque não estava em um volume"],
            certa: "Ela se perde, porque não estava em um volume",
            porque: "O que precisa permanecer deve ficar em volume ou na imagem."
          }
        ]
      }
    ]
  },
  16: {
    atividades: [
      {
        id: "backup",
        tipo: "classificar",
        titulo: "Que tipo de backup é este?",
        enunciado: "Leve cada descrição para o tipo certo.",
        grupos: [
          { nome: "Completo", itens: ["Copia tudo, todas as vezes"] },
          { nome: "Incremental", itens: ["Copia o que mudou desde o último backup de qualquer tipo"] },
          { nome: "Diferencial", itens: ["Copia o que mudou desde o último completo"] }
        ],
        explicacao: "O incremental ocupa menos espaço, mas a restauração precisa do completo e de todos os incrementais seguintes."
      },
      {
        id: "regra",
        tipo: "completar",
        titulo: "Complete a regra 3-2-1",
        enunciado: "Sobram duas peças.",
        frases: [
          "Mantenha [três] cópias dos dados, em [dois] tipos de mídia, com [uma] cópia fora do local.",
          "O [RPO] indica quanto de dados a empresa aceita perder.",
          "O [RTO] indica em quanto tempo o serviço precisa voltar."
        ],
        extras: ["cinco", "RAID"],
        explicacao: "Uma cópia que não pode ser alterada ajuda contra ransomware. E backup só é confiável depois de um teste de restauração."
      },
      {
        id: "zabbix",
        tipo: "ordenar",
        titulo: "Do dado ao aviso",
        enunciado: "Coloque o caminho do monitoramento na ordem.",
        itens: [
          "O agente coleta o dado no servidor",
          "O item guarda o valor no Zabbix",
          "O gatilho compara o valor com o limite",
          "O alerta avisa a equipe"
        ],
        explicacao: "Um gatilho com limite mal escolhido gera avisos demais, e a equipe passa a ignorá-los."
      },
      {
        id: "automacao",
        tipo: "escolher",
        titulo: "Pense na automação",
        enunciado: "Escolha a melhor resposta para cada caso.",
        perguntas: [
          {
            texto: "Você executa o playbook pela segunda vez e nada muda. O que isso mostra?",
            opcoes: ["Que ele é idempotente", "Que ele falhou", "Que o inventário está vazio"],
            certa: "Que ele é idempotente",
            porque: "O Ansible só altera o que ainda não está no estado desejado."
          },
          {
            texto: "O backup é feito à meia-noite, e o servidor falha às 18h. Quanto se perde, no pior caso?",
            opcoes: ["18 horas de dados", "6 horas de dados", "Nada"],
            certa: "18 horas de dados",
            porque: "Se a empresa aceita perder só 4 horas, o backup precisa ser mais frequente."
          }
        ]
      }
    ]
  }
};
