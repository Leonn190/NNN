# Nine Nights at Nath's — Sistema de jogo v1.1.2 🌸

Fangame de terror com uma campanha de nove noites. **New Game** começa na Noite 1 com Gótica e Yandere. Cada vitória desbloqueia a próxima noite e o menu guarda o progresso neste navegador. Os turnos começam às 12 AM e terminam às 6 AM; na Noite 9, há mais 20 segundos base às 6 AM, sujeitos à desaceleração por sanidade. A energia começa na Noite 2 e a sanidade na Noite 3. Cada hora dura 60 segundos base em todas as noites, incluindo a pausa inicial, e pode chegar a 150 segundos com sanidade baixa.

Os contadores de movimento começam após a pausa inicial de cada noite. A pausa dura 52, 48, 40, 35, 30, 30, 25, 24 e 28 segundos nas noites 1 a 9. O relógio avança durante esse período, sem ataques ou consumo contínuo de recursos; a pausa não aumenta a duração da noite.

**Custom Night** tem seis horas e permite escolher o nível de 0 a 10 ou **MAX** (11) para cada personagem. O nível máximo usado na campanha é 10. Na campanha e na Custom Night, as animatrônicas de nível 0 ficam imóveis nas câmeras de suas posições iniciais, e a Palhaça dorme no armário. Smores e Shadow só aparecem nos seus eventos, a partir do nível 1. O turno pode ser repetido após vitória ou derrota.

**Projeto estático puro:** HTML + CSS + JavaScript com scripts locais. Não depende de Node.js, npm, Vite, Astro, bundlers, servidores próprios, banco de dados ou etapa de build. Desenvolvido para hospedar diretamente no **GitHub Pages**.

## Estrutura

```text
NNN/
├── index.html                       # Menu inicial e tela da noite
├── .nojekyll                        # Não processar pastas pelo Jekyll
├── .github/workflows/pages.yml      # Publicação automática, sem build
├── config/                          # Regras carregadas pelo jogo em tempo de execução
├── src/                             # Código do jogo/site
│   ├── main.js                      # Escritório, monitor, noite e entradas
│   ├── resource-hud.js              # Renderização dos medidores
│   ├── config.js                    # Leitura dos JSONs por HTTP(S)
│   ├── movement.js                  # Relógio, tentativas, ocupação e transições
│   ├── gameplay/                    # Grafo, efeitos, ameaças, recursos e Shadow
│   ├── night-menu.js                # Menu e seletores do Custom Night
│   ├── scene-art.js                 # Seleção das variantes e dos slots visuais
│   ├── map.js                       # Mapa clicável da planta real
│   ├── sound.js                     # Amostras, síntese e mixagem de áudio
│   ├── data/game-data.js            # Dados da planta usados no jogo
│   └── styles/main.css              # Interface e animações
├── public/                          # Recursos do site e algumas fontes históricas de arte
│   ├── images/
│   │   ├── office/                  # Mestre, fundos e camadas de personagens
│   │   │   └── closet/              # Frestas, camadas e poses da Palhaça
│   │   ├── computer/                # Moldura do monitor e papel de parede
│   │   ├── shadow/                  # Confronto Neon e sprite das câmeras
│   │   ├── menu/                    # Arte da tela de título e variações de glitch
│   │   ├── intro/                   # Anúncio da abertura da campanha
│   │   ├── jumpscares/              # GIFs por personagem, incluindo a Shadow
│   │   ├── cameras/
│   │   │   └── CAM01/ … CAM12/      # Uma pasta por câmera
│   │   │       ├── base.webp        # Fundo usado pelo jogo
│   │   │       ├── master.png       # PNG mestre do fundo
│   │   │       ├── technical.png    # Imagem de fallback da planta
│   │   │       └── states/          # WebPs de personagens e portões
│   │   └── branding/                # Ícone do site
│   └── audio/                       # menu, radio, cameras, characters, effects e jumpscares
├── scripts/                         # Publicação, validação, configuração e exportação de arte
├── tests/                           # Suítes Node e verificações de arte em Python
├── docs/                            # Guia de assets, nota 3D e mapa gerado
├── reserva/                         # Renders históricos e referências dos exportadores/testes
└── outros/                          # Arquivos de produção e documentação
    ├── arte/                        # PNGs de origem, referências e jumpscares originais
    ├── audio/                       # Áudio original do rádio
    ├── documentacao/               # V8, checklist, manifesto e hashes
    ├── identidade_visual/          # Bíblia visual, paleta e materiais
    ├── planta/                     # Fonte técnica e imagens de referência da planta
    └── prompts/                     # Prompt mestre + 12 prompts de câmera
```

O arquivo `outros/documentacao/MAPEAMENTO_ORIGINAIS.json` registra a importação dos **60 arquivos originais** do ZIP V8, com os caminhos e hashes SHA-256 da época. Os valores `destino_v1` desse manifesto são históricos e não representam necessariamente os caminhos atuais.

As três imagens de referência da planta ficam em `outros/planta/referencias/`, não em `public/`, pois não são carregadas pelo jogo. Alguns PNGs mestres continuam em `public/images/` para os exportadores e testes de composição; o empacotamento de Pages exclui esses mestres. Modelos 3D ainda não existem; veja `docs/modelos-3d.md`.

As imagens do menu, do computador, da Shadow e da Palhaça usam WebP sem perdas. Os PNGs correspondentes ficam em `outros/arte/`, com a mesma estrutura e extensão `.png`. O arquivo `outros/arte/shadow/jumpscare-frames.zip` guarda os 48 quadros da versão antiga da Shadow, preservada em `reserva/public/images/jumpscares/shadow.webp`. Os oito GIFs aprovados têm suas fontes em `outros/arte/jumpscares/` e rodam uma vez em 980 ms, aproximadamente 30% mais rápido, no jogo e nos Extras. As faixas de `public/audio/radio/` são as versões usadas pelo jogo, com as gravações de origem em `outros/audio/radio/`.

## Publicar no GitHub Pages (sem build)

1. Crie um repositório no GitHub e coloque **o conteúdo desta pasta** na raiz da branch `main`. `index.html` deve ficar na raiz, não dentro de outra pasta.
2. Em **Settings → Pages → Build and deployment**, escolha **GitHub Actions** como fonte.
3. O workflow `.github/workflows/pages.yml` monta o pacote em `dist/`, verifica os assets e publica pelo GitHub Actions. A seleção em `scripts/pages-files.cjs` inclui o código, os JSONs e os recursos de runtime. As artes-fonte, a reserva, a documentação e as ferramentas ficam no repositório.
4. Acesse a URL indicada em **Settings → Pages**, normalmente `https://seu-usuario.github.io/nome-do-repo/`.

Se `Configure Pages` informar que o site está ausente, confira a fonte da etapa 2 e execute novamente o workflow na aba **Actions**. Os caminhos relativos funcionam tanto no site de projeto quanto no site de usuário.

## Testar localmente e enquadramento

Abra `index.html` diretamente para jogar com a cópia local gerada a partir de `config/`.

Em HTTP(S), inclusive no GitHub Pages, o jogo carrega `config/` diretamente. Para testar assim no computador, execute `python -m http.server 8000` na raiz e abra [localhost:8000](http://localhost:8000/). Recarregue a página após editar um JSON.

Ao editar os JSONs em `config/`, rode `node scripts/sync-local-config.cjs` para atualizar `src/data/local-config.js` (usado por `file://`) e [o relatório das 26 posições](docs/generated/mapa-posicoes.json). O relatório deriva de `config/map.json`. Por HTTP(S), o jogo lê os JSONs diretamente.

Os catálogos de arte `src/data/camera-layers.js` e `src/data/complex-layers.js` são gerados por `scripts/export_camera_layers.py` e `scripts/export_complex_layers.py`, respectivamente. Edite as fontes de arte, os dados ou os exportadores e atualize o catálogo correspondente ao regenerar as poses.

Consulte o [guia de assets](docs/asset-guidelines.md) para incluir sons, imagens ou poses e conferir a publicação.

Execute `node tests/night-systems.cjs`, `node tests/movement.cjs` e `node tests/camera-gates.cjs` para validar as regras e os controles. Execute `node tests/image-cache.cjs` para conferir o cache. Os testes de arte `tests/test_cam05_images.py` e `tests/test_office_images.py` rodam diretamente com Python e Pillow.

O workflow automático exige apenas os testes de balanceamento, cache e áudio, além da conferência do pacote e das configurações. As suítes históricas completas de movimentação e interface ainda têm expectativas antigas de gameplay: ficam disponíveis como diagnóstico manual do workflow, sem alterar as regras do jogo nesta refatoração.

### Diagnóstico de desempenho

Abra o jogo com `?perf=1`. O painel mostra FPS do RAF na última janela de um segundo, média dos períodos medidos na sessão, p95/p99, intervalos acima de 50 ms, custo do JS do jogo, Long Animation Frames (LoAF) quando disponíveis e recursos ativos. O custo de JS inclui as chamadas feitas pelo jogo no RAF. Layout, rasterização, decodificação em outras threads e composição podem ocorrer depois dele.

As métricas de imagem contam entradas do Resource Timing, que incluem hits de cache. O tamanho RGBA estima um quadro por URL de imagem com dimensões conhecidas no DOM, incluindo imagens ocultas. A estimativa exclui backgrounds CSS, quadros adicionais de GIF e caches internos. O heap JS exposto por alguns navegadores tem granularidade e frequência de atualização próprias. Para memória do processo, GPU e bitmaps, compare o Gerenciador de Tarefas do navegador e os traces no mesmo hardware.

Com Node 22 ou superior e Chrome instalado, rode na raiz do repositório. O cenário dura 25 minutos por padrão e registra uma linha JSON por janela, com FPS por modo, p95/p99, ações exercitadas, heap, recursos de imagem e contadores do Chrome DevTools.

```powershell
node scripts/perf-stress.cjs "C:/Program Files/Google/Chrome/Application/chrome.exe" 25 > perf-25min.log
```

O roteiro alterna noites 1, 5 e 9 e Custom Night com níveis zero, máximos e mistos. Exercita câmeras, portões, sons, rádio, armário, jumpscares do modo debug, tentativas e retornos ao menu. Para comparar revisões, passe o checkout como terceiro argumento e a pasta com `public/` como quarto. Faça as duas execuções em sequência, com a mesma resolução e configuração de GPU, e compare janelas de duração igual dentro do mesmo modo. Use `NNN_HEADED=1` no ambiente para executar com janela visível.

Para investigar picos, grave 10–20 segundos no painel **Performance** do DevTools durante trocas de câmera e de portão, no começo e perto do final da sessão. Compare **Main** (JS, style/layout e paint), **Raster** (incluindo decode quando o navegador o reportar), **GPU/Compositor** e os eventos de rede. Use **Network** com cache normal para verificar quais URLs transferiram bytes e quais vieram do cache. O script também aceita `NNN_TRACE` com um caminho de arquivo JSON para exportar um trace curto que pode ser aberto no DevTools. Execute a coleta de trace em uma sessão própria para não incluir seu custo na comparação de FPS.

A área do jogo tem largura máxima de 16:9, centralizada sobre fundo preto. Monitores ultrawide, incluindo modelos curvos, recebem bordas pretas nas laterais: escritório, câmeras, mapa e HUD usam a mesma área útil. A curvatura física não é detectável pelo navegador; a proporção da tela define as bordas. O movimento do panorama usa as bordas da área do jogo.

## Como jogar

- Pressione **S** ou clique no monitor para vê-lo, mesmo com a tela apagada. Em **Câmeras**, selecione uma das doze câmeras na planta. Pressione **Q** ou **Esc**, ou clique fora da tela, para voltar ao escritório. Nas câmeras, **E** reproduz o áudio. O botão ⏻ liga o computador em 6,5 s e o desliga em 2 s. O menu Iniciar também permite desligá-lo. O aplicativo Câmeras leva 1,5 s para abrir quando está fechado.
- Arquivos, Notas e Câmeras compartilham a área de trabalho: clicar em uma janela a traz para frente; os botões da barra restauram, alternam e minimizam cada aplicativo. As janelas podem ser arrastadas, redimensionadas e maximizadas, sem cobrir a barra. Minimizar ou sair do monitor preserva documentos, texto e câmera selecionada. Uma câmera em segundo plano ou minimizada não bloqueia movimentação, não drena sanidade por observação e não encontra a Shadow. Os temporizadores continuam correndo. Desligar ou perder energia encerra os aplicativos e esconde toda a interface do sistema; ligar novamente mostra a área de trabalho após o boot.
- No escritório, pressione **A** ou **D** para ir até a extremidade esquerda ou direita. Também é possível usar as bordas do panorama ou arrastar no touch. A porta esquerda fica sempre aberta. Olhar para ela reduz a velocidade dos ataques pelo estoque em 0,65 ponto percentual por segundo.
- Pressione **Q** ou clique no botão rosa à direita do portão principal para fechar ou abrir o G01. Segure **W** ou pressione e segure no breu do portão para iluminar o corredor quando ele está aberto e a sala está vazia. A luz reduz o avanço da Gótica e da Yandere, favorece a desistência delas e aumenta o avanço da Gatinha. O G01 aparece como uma passagem na planta. O limite de portões fechados começa em zero na Noite 1 e aumenta em um por noite. Na Custom Night, o limite é três. Ao fechar outro portão no limite, o último que foi fechado reabre.
- Use o botão **Reproduzir som nesta câmera** para atrair ou repelir personagens. O som dura 3 s na câmera de origem, inclusive depois de mudar de câmera, com recarga de 10 s desde o acionamento.
- Se houver uma invasão, vire para a direita e clique na porta do armário técnico dentro do prazo. A proteção começa no clique. Espere as invasoras saírem antes de voltar ao escritório. Dentro do armário, mova o mouse ou arraste para ajustar a visão. Leve o cursor à borda direita para girar até o fundo escuro. Volte o cursor ao centro e repita o movimento para completar a volta. **D** mira o fundo e **A** mira as frestas. Segure **W** ou pressione e segure sobre a Palhaça para iluminá-la e congelar seu contador. Clique nas frestas para sair.
- No escritório, **E** liga ou desliga o rádio. Ele liga automaticamente uma vez aos 12 s da noite se o jogador ainda não o tiver ligado, e consome 0,055 de energia por segundo. O som das câmeras está disponível desde o início da noite, inclusive durante o período inicial sem movimentação. O botão redondo do rádio toca uma das três faixas e reduz o contador da Palhaça. Cada entrada no armário registra um possível piso. O piso passa a valer se o contador cruzar o limiar para cima após o registro. O rádio, o computador, o movimento da visão e as viagens ao armário contribuem para o barulho.
- Observe as barras no canto inferior esquerdo. Ver animatrônicas, ficar no armário e fechar o portão central reduzem a sanidade. A música ajuda a recuperá-la. Sanidade baixa favorece a Shadow e desacelera o relógio. A chance de manifestação aumenta 0,88 ponto percentual por ponto abaixo do limite. Ao chegar a zero, a sanidade não se recupera e a Shadow causa derrota após 14–20 s, mesmo se ela estiver desativada ou houver apagão, salvo se a sequência final da Palhaça já tiver começado.
- Ao ver **FIND ME**, abra as câmeras e encontre a Shadow antes do fim do prazo. Ela escolhe uma câmera por aparição e só pode se manifestar no retorno ao escritório.
- Ao entrar na elétrica, a Yandere derruba os feeds e bloqueia os controles dos portões. Cada portão mantém sua posição física no momento da falha, e a Padrão ainda pode abri-lo. Quando a tela mostrar **SEM SINAL**, desligue e ligue o computador pelo botão ⏻. O rádio, a lanterna e o armário continuam disponíveis conforme suas próprias regras. O prazo de busca da Shadow pausa enquanto as câmeras estão indisponíveis.
- O computador ligado, os portões fechados, o rádio e a lanterna consomem energia. O consumo base de cada portão das câmeras fechado é 0,24 por segundo; o do portão frontal da oficina é 0,34 por segundo. A ligação entre o corredor recuado e Partes e Serviço é uma passagem livre. No apagão, o computador para e as perdas contínuas de sanidade dobram. O rádio funciona por mais 30 s e a lanterna por mais 60 s.
- Ative **Debug** antes de iniciar uma Custom Night para acompanhar posições, rotas, alvos, chances de movimento, bloqueios, Palhaça e Smores. Para cada Nathzinha, o painel mostra se o ataque está ativo, o caminho de ataque, o barulho e a intensidade acumulada da lanterna. As chances mostram o resultado de uma tentativa no estado atual. Enquanto uma tentativa está bloqueada, a linha de expiração mostra o que acontece se ela atingir o fim da janela. O parâmetro `?debug=1` também abre o painel na campanha e habilita **J** para testar os sustos.

## Configuração

| Arquivo | Regras e dados |
|---|---|
| `night.json` | Horário inicial, relógio, duração, recursos e níveis da campanha, além dos padrões da Custom Night |
| `sanity.json` | Perdas, recuperação e multiplicador do apagão |
| `power.json` | Energia inicial, consumo, aviso e prazo do rádio |
| `shadow.json` | Dificuldade, chance, prazos e recursos visuais da Shadow |
| `map.json` | 25 posições, 34 ligações físicas, câmeras, capacidades e aberturas da planta |
| `characters.json` | Posições permitidas, partida, IA, reação e habilidades individuais |
| `movement.json` | Sorteio, variação dos intervalos, efeitos dos níveis, bloqueios e recuo |
| `effects.json` | Alcance e recarga do áudio, estática, lanterna, fontes e dissipação do barulho |
| `threats.json` | Permanência no escritório, Palhaça, Smores e posição da elétrica |
| `controls.json` | Controles, transições e recursos audiovisuais |

As posições têm sala e coordenadas na planta. Cada ligação em `config/map.json` representa circulação interna, passagem livre, portão ou saída externa. G01 é unidirecional para a IA. Padrão, Gótica, Yandere e Gatinha sorteiam rotas com os pesos de `config/characters.json`. A navegação procura o ponto obrigatório pelo menor caminho válido e retoma o último ponto alcançado em caso de desvio. Ficar parada tem 25% do peso base. Uma tentativa bloqueada aguarda até 5 s. Uma personagem não pode selecionar a mesma rota da caçada anterior. A seleção reduz o peso das rotas em 40% por outra personagem que já tenha uma rota ativa na mesma família (até 100%): CV/EV compartilham VIP, CC/EC compartilham CAM12 e EL (lojinha até estoque) recebe apenas sua própria ocupação. ES, EE e AR são especiais e não recebem essa penalidade. O bônus da caçadora do momento é de 50 pontos percentuais na navegação; a anterior recebe −25 pontos. O ataque surpresa da Yandere é preparado após 40 a 50 segundos sem novo ataque, quando as demais condições estão satisfeitas. Se expirar, a personagem que usa rotas sorteia outra entre as disponíveis e tenta novamente após 35% do intervalo normal.

### Portões e circulação

Abrir ou fechar um portão mostrado no feed em primeiro plano gera 650 ms de estática, definidos em `effects.static.visual.gate.durationMs`. A lógica e a animação usam o mesmo instante de início e prazo de término. Nesse intervalo, a observação deixa de bloquear posições, sem forçar tentativas extras de movimentação. A interferência mecânica não aplica penalidade nem toca o som de estática; o som mecânico do portão permanece. Outras câmeras não recebem o efeito. As habilidades da Gótica e da Yandere mantêm seus próprios efeitos, sons e penalidades.


| Portão | Passagem | Posições |
|---|---|---|
| G01 | Escritório e corredor central | 14 → 13 |
| G02 | Entrada oeste da VIP 2 | 7 ↔ 15 |
| G03 | Entrada leste da VIP 2 | 2 ↔ 7 e 3 ↔ 7 |
| G04 | Entrada oeste da VIP 1 | 6 ↔ 15 |
| G05 | Entrada leste da VIP 1 | 2 ↔ 6 |
| G06 | Bastidores do palco e corredor da CAM12 | 1 ↔ 19 |
| G07 | Salão e circulação dos banheiros | 3 ↔ 4 e 3 ↔ 24 |
| G08 | Salão e recepção | 3 ↔ 5 |
| G09 | Lojinha e estoque | 9 ↔ 10 |

Do fundo do salão (3), G07 e P14 levam ao fliperama (4), e G07 e P15 levam ao banheiro (24). As duas passagens livres também ligam o fliperama ao banheiro pela circulação física. Só a Gatinha pode ocupar o banheiro. O esconderijo 25 fica dentro da VIP 2 e se liga a 7.

CV e EV começam na VIP mais próxima que estiver acessível à personagem. CC e EC começam no corredor da CAM12 (19) e seguem pela Retirada de comida (18), com opção de passar pela Cozinha (17). EL começa na Recepção (5) e segue pela Lojinha (9). ES começa na saída acessível mais próxima e passa pela saída do estoque (11). P11 liga 19 à Sala da Nath (20), exclusiva da Padrão.

O ataque começa ao concluir CV ou CC no corredor recuado (15), ou EL, EC, EV ou ES no estoque (10). A Maid ataca ao chegar ao corredor recuado. O ataque pelo corredor passa por 14 e G01. O ataque pelo estoque passa pela porta esquerda (12) e por P02 até o escritório (13). Uma invasora no escritório faz quem estiver no estoque esperar antes de ocupar 12. As saídas externas conectam 8, 11 e 22 pelo perímetro e são exclusivas da Padrão.

A Padrão tenta abrir o portão quando a observação permite. As chances são 70% e 94%, conforme a habilidade. Após abrir, ela só cruza se as demais condições forem atendidas. A Gótica mantém sua estática temporária. Desistências e saídas do escritório reposicionam a personagem diretamente em um destino permitido. A recuperação aumenta o próximo intervalo em 25% e, para quem usa rotas, inclui uma tentativa livre.

A vantagem avançada da Yandere começa em `movement.difficulty.abilityLevel` (nível 4). O campo `yandere.firstIntervalFactor` vale 0,60 e incide uma vez, após o cálculo do primeiro intervalo. A rota EE tem peso de 24% e leva a Yandere à Elétrica (21) pelo menor caminho válido para executar a sabotagem. Uma nova sabotagem pode ocorrer depois que ela selecionar outra rota e voltar à Elétrica. A sabotagem sempre retira 10 pontos de energia. Só retira 5 pontos de sanidade se houver observação efetiva de uma câmera naquele instante: nesse caso, o susto não letal existente termina antes da falha elétrica aparecer, sem os 15 pontos extras, desligamento automático ou consumo de ataque surpresa. Fora das câmeras, não há susto pendente nem perda de sanidade. A restauração continua exigindo desligar e ligar o computador.

Cada ataque de corredor ou estoque começa com uma barra de 0% e um único limite de 30 segundos para a Maid e a Gótica pelo corredor, e 24 segundos para a Gótica pelo estoque e os demais ataques convencionais. A velocidade em pontos percentuais por segundo é `base + coeficiente * ruído recebido + modificadores`. Não há sorteio de avanço, multiplicador por nível, segunda barra ou reinício do tempo na mudança de posição. Aos 55%, a personagem tenta ocupar a posição avançada respeitando a capacidade do mapa; essa posição permanece mesmo se a barra regredir, evitando oscilação visual. A tentativa de invasão acontece aos 100%, sujeita aos portões e bloqueios existentes. Se não completar a barra no limite da respectiva personagem e rota, recua, inclusive quando aguarda uma posição ocupada. A janela de tentativa bloqueada após completar 100% continua separada do tempo de preenchimento e não possui outra barra; a insistência contra o portão central fechado continua em 3 segundos. Os limites ficam em `movement.attack.bar.durationSeconds`, `durationOverrides[personagem][rota]` e `advancedProgress`. A Padrão usa `3,40 + 0,080 × barulho` no corredor e `3,45 + 0,080 × barulho` no estoque, ambos por até 24 s.

A observação pelas câmeras perde 0,13% de sanidade por segundo, ou 0,18% com Yandere. As câmeras com penalidade dobrada usam 0,26% e 0,36%, respectivamente, preservando as mesmas associações em `sanity.cameraLossOverrides`. A observação direta perde 0,44% por segundo. As demais fontes e recuperações permanecem em `sanity.json`. O rádio reduz o contador da Palhaça em 1,85 ponto percentual por segundo, preservando o crescimento, os multiplicadores do armário e os pisos permanentes.

O ambiente compartilha um ruído entre 0 e 100 com o HUD e o debug, inclusive fora dos ataques. O rádio sustenta 70 pontos independentemente da faixa; computador e movimento sustentam 1,2 e 0,8 ponto. A resposta exponencial usa constante de 0,33 s: após desligar um rádio estabilizado, restam aproximadamente 3,38 pontos em 1 s e 0,16 em 2 s. Picos de ações são limitados e decaem pela mesma resposta. O cálculo não consulta a amplitude dos arquivos de música nem mantém histórico de ruído.

A lanterna acumula intensidade por 5 s e modifica a velocidade máxima em −3 pts/s para Gótica, −0,65 para Yandere e +4 para Gatinha. A Gótica recua após atingir a intensidade máxima e receber mais 5 s de exposição. Olhar a porta esquerda reduz 0,65 pts/s durante todo o ataque pelo estoque. O som das câmeras dura 3 s, tem recarga de 9 s e mantém alcance de duas conexões: efeitos favoráveis reduzem 3 pts/s de perto ou 1,2 de longe; atração em direção ao escritório acrescenta 3 pts/s; Padrão recebe −5 pts/s no estoque com CAM08 próxima. A acústica da barra usa a origem da rota, para a transição visual aos 55% não alterar a velocidade, e expira após 3 s. O estímulo de navegação usa a posição física e permanece até a próxima decisão de movimento (inclusive ficar parada ou falhar). Uma repetição direta (distância 0–1) na mesma câmera acrescenta 20% do modificador original, até 120%; em outra câmera substitui a direção com 20% de eficácia se já ouviu diretamente. A distância 2 renova 100% da eficácia normal, sem acumular. Áudio fora do alcance não apaga um estímulo pendente. A observação desacelera o temporizador em 30% (Padrão: 40%); após deixar de observar, o efeito decai linearmente por 2,5 s (Padrão: 3,5 s), sem bloquear movimentos nem causar perda adicional de sanidade. No nível máximo a redução base do intervalo é de 55% (Padrão: 60%). A Maid tem intervalo base de 29 s e bônus de direção de 15 a 25%. As falas especiais das noites 5–9 compartilham um intervalo mínimo de 1 s entre disparos, sem enfileirar falas descartadas. O progresso pode regredir até zero.

O debug mostra posição física, rota, progresso, tempo decorrido/restante, ruído compartilhado, velocidade, modificadores e previsão aproximada sob condições constantes. Sorteios de navegação e de abertura de portão continuam identificados separadamente; o preenchimento da barra é determinístico. Ventilação da Gatinha, invasões, armário, Palhaça e demais eventos continuam em seus sistemas próprios.

O temporizador de permanência de cada invasora conta desde a entrada dela no controle. O clique no armário decide se a permanência usa o tempo normal ou tardio. Em caso de eventos simultâneos, as ações registradas do jogador precedem a resolução das tentativas e dos ataques. O relógio usa tempo real transcorrido, inclusive com a aba oculta.

### Verificação da barra única

Execute `node tests/balance.cjs` e `node tests/attack-system.cjs`. Para regenerar os resultados completos no PowerShell, use `$env:NNN_BALANCE_REPORT='docs/generated/attack-balance.json'; node tests/attack-system.cjs`. O [relatório de medições](docs/generated/attack-balance.json) contém os 108 casos de ruído constante, os 288 casos de reação e 72 configurações de 1.000 ensaios cada, além de quatro controles de noites com 1.000 sementes cada. O gerador usa os módulos reais de efeitos, barra, ameaças e movimentação, sem dependências adicionais.

A tabela abaixo mede o tempo até completar 100%, sem defesas especiais e sem bloqueios, com ruído já estabilizado. **R24/R30** significa recuo aos 24/30 s conforme a personagem e rota, antes de completar a barra. Completar 100% ainda exige uma tentativa de passagem válida.

| Personagem / rota | Ruído 0 | Ruído 70 | Ruído 100 |
|---|---:|---:|---:|
| Padrão / corredor | R24 | 11,11 s | 8,77 s |
| Padrão / estoque | R24 | 11,05 s | 8,73 s |
| Gótica / corredor | R30 | 11,86 s | 9,39 s |
| Gótica / estoque | R24 | 12,17 s | 9,66 s |
| Yandere / corredor | R24 | 11,86 s | 9,39 s |
| Yandere / estoque | R24 | 11,67 s | 9,22 s |
| Maid / corredor | R30 | 11,85 s | 9,38 s |
| Gatinha / corredor | 15,38 s | R24 | R24 |
| Gatinha / estoque | 15,20 s | R24 | R24 |

Nos cenários de reação, os comuns começam com rádio ligado e a Gatinha com rádio desligado. A defesa troca esse estado no instante indicado. Sem fontes pequenas adicionais, recuam 9/9 ataques com resposta em 0 s, 7/9 em 1–2 s, 5/9 em 3 s, 2/9 em 4 s e 0/9 em 5–8 s. Com computador, movimento e pico inicial de portão, recuam 7/9 em 0–1 s, 6/9 em 2 s, 5/9 em 3 s, 2/9 em 4 s, 1/9 em 5 s e 0/9 em 6–8 s. Esses resultados usam os coeficientes da Padrão e as durações individuais atuais. O ruído residual é integrado, inclusive antes do início do ataque. O modelo não inclui o tempo de acessar a interface do rádio e não estima taxas de vitória humanas.

Os 72.000 ensaios variam a duração dos passos e o estado anterior do rádio; as taxas por configuração estão no JSON. Ensaios cujo rádio já está correto também estão identificados e não devem ser confundidos com reação tardia a uma condição adversa. Os testes verificam que atrasar a resposta a um rádio inicialmente adverso não melhora a defesa; não impõem a garantia antiga de recuo em três segundos.

Os controles passivos do motor resultaram em 0/1.000 vitórias na Noite 6 silenciosa, 0/1.000 na Noite 6 com rádio, e 0/1.000 no MAX em cada estado do rádio. São controles negativos sem decisões do jogador, não taxas de vitória humanas. Exercitam movimentação, invasões, energia, sanidade e eventos de noite. Pares e trios também foram testados separadamente com as capacidades originais do mapa, portão central fechado, recuos independentes e proteção do armário após a saída da última invasora.

Limitações: falta uma simulação de jogador que percorra toda a interface e gerencie rádio, portões, armário, Palhaça e recursos durante noites completas. A cobertura isolada do armário não substitui uma sessão manual com as transições visuais de entrada/saída. O teste de estresse do Chrome exercita interface, câmeras, rádio, portões, armário e debug por dois minutos; não equivale a uma sessão longa no hardware do jogador. O ruído foi exercitado por 24 horas simuladas com estado limitado, sem arrays de histórico ou timers novos.

Validação desta revisão (26/11/2026): as 21 verificações de `attack-system.cjs` passam, incluindo 108 casos de ruído, 288 reações, 72.000 ensaios isolados e 4.000 controles passivos. As sete verificações de `requested-rules.cjs` e `desktop-windows.cjs` passam e cobrem os prazos reais do motor e debug, o rádio, a sanidade, a interferência mecânica, a movimentação durante a estática, a Shadow e a pilha de janelas. A suíte geral registra 84 aprovações e 18 falhas preexistentes, sem novas falhas em comparação a uma cópia do commit anterior (76 aprovações e 19 falhas). O teste histórico do rádio foi atualizado com a taxa de 1,85 e uma fixture sem pausa inicial. As demais falhas históricas permanecem em `balance`, `camera-gates`, `movement`, `night-systems`, `notes` e `endings`; a suíte geral não está totalmente aprovada.

O teste de integração `node scripts/check-desktop.cjs "C:/Program Files/Google/Chrome/Application/chrome.exe"` exercita o DOM e o CSS reais em Chrome headless: arquivos → minimizar → câmeras → restaurar arquivos, sobreposição, atalhos, conteúdo de notas, barra de tarefas, saída do monitor, estática do portão, desligamento, boot e apagão. Não exige dependências externas. As medições antigas de FPS não foram repetidas nesta revisão e não são uma avaliação do novo gerenciamento de janelas.

### Pendências da especificação e da arte

- As posições 8 e 11 ainda aguardam retratos próprios. As demais posições sem câmera continuam fora dos feeds.
- O escritório e as câmeras CAM04, CAM05 e CAM12 têm variantes para G01, G08, G04/G05 e G06, respectivamente. G02, G03, G07 e G09 usam a arte original de cada cena. O mapa mostra a posição física desses quatro portões.

## Câmeras e imagens disponíveis

| ID | Sala da planta | Recurso exibido |
|---|---|---|
| CAM01 | Lojinha | Loja vazia e quinze variantes com as Nathzinhas |
| CAM02 | Recepção | Recepção vazia e quinze variantes com as Nathzinhas |
| CAM03 | Salão principal, virada para o palco | 27 combinações entre palco e salão, incluindo a cena vazia |
| CAM04 | Salão principal, parede oposta | 32 combinações de personagens e portão G08 |
| CAM05 | VIP 1 rosa | 64 combinações de personagens e portões G04/G05 |
| CAM06 | VIP 2 lavanda | Sala vazia e 31 variantes com as Nathzinhas |
| CAM07 | Fliperama | Sala vazia e quinze variantes com as Nathzinhas |
| CAM08 | Estoque | Novo estoque vazio e quinze variantes com as Nathzinhas |
| CAM09 | Área de serviço | Área de manutenção vazia, Maid sentada, Maid junto à saída, Maid retornando e Yandere |
| CAM10 | Cozinha | Cozinha vazia sem HUD na arte e quinze variantes com as Nathzinhas |
| CAM11 | Área de retirada | Balcão vazio e quinze variantes com as Nathzinhas |
| CAM12 | Corredor de serviço, leste | 16 combinações de personagens e portão G06 |

Cada câmera reúne o fundo, o PNG mestre e a planta técnica em `public/images/cameras/CAMxx/`. Todas as câmeras usam recortes WebP de `layers/` sobre o fundo da câmera nas combinações parciais. As câmeras com portão buscam a vista aberta vazia em `states/` (por exemplo, `CAM04/states/open/vazia.webp`). O fundo fechado padrão fica em `base.webp`. Os quadros `todas.webp` continuam disponíveis nos locais originais.

As variantes substituídas estão em `reserva/public/images/cameras/`. Para reexportar os recortes e seu catálogo de posições, rode `python -B scripts/export_camera_layers.py` com Pillow e NumPy. A CAM09 usa contornos por pose e máscaras de sombra de contato, sobre o fundo da câmera vazia.

O jogo pode selecionar a variante da loja com `NathGame.setCam01ShopState('original-platinada')` e a da recepção com `NathGame.setCam02ReceptionState('original-platinada')`. Use `todas` para mostrar as quatro e `vazia` para restaurar a sala vazia.

Na CAM03, a Padrão, a Yandere e a Gótica têm uma pose no palco e outra no salão. As 19 combinações com alguém fora do palco continuam acessíveis por chaves como `palco-original--salao-yandere-gotica`. Para conferir uma delas no jogo, use `NathGame.setCam03StageState('palco-original--salao-yandere-gotica')`.

Na CAM04, o portão à esquerda acompanha o G08, entre a recepção e a parede sul do salão. Cada posição do portão tem 16 combinações de personagens. Selecione uma com `NathGame.setCam04HallState('gotica-platinada')`, `todas` ou `vazia`. A câmera começa com o portão aberto e mantém as personagens selecionadas ao alterná-lo. A Gótica tem um recorte específico para cada posição do portão.

A CAM05 começa com os dois portões abertos, mostrando breu nas aberturas. G04 controla o portão esquerdo e G05, o direito. Cada configuração dos portões tem 16 combinações de personagens. Selecione uma com `NathGame.setCam05VipState('original-maid')`, `todas` ou `vazia`. A troca de portões mantém as personagens selecionadas, inclusive em reaberturas automáticas. Os recortes da Padrão e da Yandere incluem ajustes nas cadeiras conforme a referência ocupada. Duas pequenas camadas preservam a oclusão que muda quando a Yandere aparece junto da Padrão ou da Maid. As quatro combinações com Yandere e sem a Padrão usam as imagens arquivadas nos quatro estados dos portões para preservar o encaixe da cadeira. Os quatro fundos vazios estão documentados em `outros/prompts/CAM05_ESTADOS_PORTOES.md`.

A CAM06 usa o mesmo fundo para as 32 combinações de personagens. Selecione uma com `NathGame.setCam06VipState('original-platinada-maid')`, `todas` ou `vazia`. A cadeira da Padrão acompanha a posição em que ela aparece sentada na referência.

A CAM07 tem 16 combinações com a Padrão, a Yandere, a Gótica e a Platinada. Selecione uma com `NathGame.setCam07ArcadeState('gotica-platinada')`, `todas` ou `vazia`.

A CAM08 usa a nova imagem do estoque, guardada como `CAM08/master.png`, para as 16 combinações com a Padrão, a Yandere, a Gótica e a Platinada. Selecione uma com `NathGame.setCam08StockroomState('gotica-platinada')`, `todas` ou `vazia`.

A CAM09 comporta a Maid ou a Yandere. Use `NathGame.setCam09ServiceState('maid')` para a prévia sentada, `maid-saindo` para a pose na porta, `maid-retorno` para o retorno, `yandere` para a Yandere e `vazia` para o fundo. `todas` abre a prévia sentada.

A CAM10 usa a nova arte da cozinha sem HUD como base para as 16 combinações da Padrão, da Yandere, da Gótica e da Maid preto e branco. Selecione uma com `NathGame.setCam10KitchenState('yandere-maid')`, `todas` ou `vazia`.

A CAM11 tem 16 combinações com a Padrão, a Yandere, a Gótica e a Maid preto e branco. O cabelo vermelho na borda esquerda identifica a Yandere. Selecione uma combinação com `NathGame.setCam11PickupState('yandere-maid')`, `todas` ou `vazia`.

Na CAM12, o portão hidráulico G06 começa aberto e revela as cortinas vermelhas dos bastidores do palco da CAM03. Clique no G06 ao norte do salão para baixar ou levantar o portão.

Cada estado do G06 tem oito combinações com a Padrão, a Yandere ao fundo e a Gótica. Selecione uma com `NathGame.setCam12CorridorState('original-gotica')`, `todas` ou `vazia`. A seleção permanece ao alternar o portão.

### Validação de desenvolvimento

Com Node.js 24, rode os comandos abaixo na raiz. Use uma pasta vazia para a publicação.

```sh
node --test tests/*.cjs
node scripts/sync-local-config.cjs --check
node scripts/package-pages.cjs
node scripts/check-assets.cjs dist
```

Os testes de arte são executáveis diretamente. Use Pillow e NumPy para rodar `python -B tests/test_camera_layers.py`, `python -B tests/test_cam05_images.py` e `python -B tests/test_office_images.py`. As referências históricas em `reserva/` incluem quadros de câmera, composições do escritório e variações de armário e portão usadas pelos exportadores e pelos testes.

Os três estados da nova sala de controle estão em `public/images/office/states/`. O PNG mestre é a arte nova, e a área clicável acompanha o monitor à esquerda da mesa. Prompts e composição: `outros/prompts/ESCRITORIO_ESTADOS_PORTAO.md`.

O escritório compõe as camadas das invasoras e da ocupante da porta lateral. As camadas de `public/images/office/characters/` compõem 101 combinações com o portão principal aberto no escuro, 101 com ele fechado e seis com o corredor iluminado e a sala vazia. Use `NathGame.setOfficeCharacterState([], 'yandere')` e pressione **W** para ver a Yandere na porta lateral com o corredor iluminado. Chame a função sem argumentos para esvaziar a cena. Para exportar os 208 panoramas em WebP, rode `python scripts/export_office_states.py <pasta-de-destino>` com Pillow. Acrescente `--lit-only` para exportar apenas os seis iluminados.

As poses iluminadas do corredor usam `public/images/office/states/corridor-atlas.webp`, composto a partir dos recortes originais. Para reproduzir o atlas, rode `python -B scripts/export_office_corridor.py outros/arte/office/corridor-lineup.png --atlas public/images/office/states/corridor-atlas.webp` com Pillow. As 111 renderizações antigas e seu manifesto estão em `reserva/public/images/office/states/corridor/`.

Pelas frestas do armário, a cena acompanha as personagens do escritório e o G01. A composição usa dois fundos e nove recortes, cinco para a sala e quatro para a porta lateral. Use `NathGame.setOfficeCharacterState(['original', 'gotica'], 'yandere')` para testar a Padrão e a Gótica na sala com a Yandere na porta.

Para reproduzir e validar os recortes da CAM06, CAM03, CAM05 e do armário, rode `python -B scripts/export_complex_layers.py <CAM06|CAM03|CAM05|closet> --report <pasta>` com Pillow, NumPy e OpenCV. Nos VIPs, use `--quick` para comparar só o fundo, uma pose e uma combinação. O relatório gera a referência, a composição e um mapa de diferenças para cada estado. A prancha `*-isolado.jpg` mostra cada recorte sobre xadrez, preto, branco e verde. Os contornos e vãos são editáveis em `scripts/complex_silhouettes.json`. Os WebPs `+ambiente` acompanham a pose correspondente e guardam as diferenças locais de cortina, piso, móveis ou iluminação que fazem parte da composição original. Os quadros completos substituídos estão na árvore equivalente de `reserva/public/images/`.

O mapa da interface usa os **polígonos das salas, aberturas, posições e azimutes das 12 câmeras** em `src/data/game-data.js`. Na parede norte do salão, o G06 ocupa o trecho da antiga passagem azul P17, atrás do palco. As plantas técnicas V8 registram o layout original.

A trilha psicológica usa prioridade Medo3 (invasão convencional) > Medo2 (barra real acima de 55%; no corredor, somente depois de iluminar e ver a personagem na posição avançada) > Medo1 (recuperação por 7 s após a última invasora ou um susto de câmera da Yandere). Funciona também no armário e na Custom Night, sem gerar barulho para a IA. Parâmetros, medidas dos arquivos e verificação estão em [Áudio das noites](docs/audio-noites.md).

## Observações

- As referências com personagens ficam em `outros/arte/cameras/CAMxx/` e as artes individuais em `outros/arte/animatronics/`. As máscaras do palco e os recortes do salão ficam em `outros/arte/cameras/CAM03/`. Use `python scripts/compose_cam03.py <pasta>` para recompor as seis variantes parciais do palco e `python scripts/compose_cam03.py --salao <pasta>` para exportar as 19 cenas com personagens fora do palco.
- O pacote V8 não incluía arquivos 3D `.glb`/`.gltf`; `docs/modelos-3d.md` registra essa ausência, sem manter uma pasta pública vazia.
- O áudio usa amostras locais e efeitos sintetizados no navegador. O primeiro clique ou tecla libera a reprodução.
- A sala do escritório é uma **imagem panorâmica pré-renderizada**, não um cenário 3D em tempo real.

### Final da campanha e MAX Night

Ao concluir o relógio da Noite 9, a IA e os recursos ficam congelados. A Padrão realiza uma invasão final sem barra ou ataque normal, aguardando a saída de uma invasão anterior e cinco segundos adicionais quando necessário. Entrar no armário após a última invasão encerra o turno: a tela fica rosa com os sinos, escurece e inicia os créditos. O botão Noite 10 (MAX Night) inicia a Custom Night com todos no MAX e ambos os modificadores de escassez.

Custom Night e Extras são desbloqueados com a primeira estrela. Energia escassa e Sanidade escassa valem +1 ponto cada e multiplicam as perdas contínuas e pontuais respectivas por 100/95, mantendo os recursos iniciais em 100% e a recuperação de sanidade normal. A MAX Night soma 90 pontos. No menu principal, L+N+1 a 9 altera a campanha ativa mais antiga para a noite escolhida; L+N+C registra a primeira estrela. Ambos exigem confirmação. O portão central consome 0,35 ponto percentual de energia por segundo base. Ações indisponíveis por falta de energia emitem o som de erro, respeitando a autonomia residual de rádio e lanterna.

### Interface e cinematográficas

O volume possui quatro níveis, de uma a quatro barras; não há nível mudo. As notas novas geradas pelo jogo têm indicador verde no Explorador, nas pastas e nos arquivos até a leitura; o primeiro acesso ao computador na noite mostra um aviso no canto inferior direito quando há notas não lidas. Saves antigos sem marcação de leitura são tratados como lidos. As salas do minimapa também selecionam suas câmeras; o salão superior seleciona CAM03 e o inferior CAM04. Os pinos e portões continuam interativos. Créditos e sequência da 12ª morte só podem ser pulados nos Extras. As prévias de susto têm uma saída vermelha mais longa, os créditos terminam um segundo antes e os movimentos das imagens são ligeiramente mais fortes. A saída das animatrônicas das posições visíveis do escritório recebe uma piscada visual, sem alterar a simulação ou a Palhaça.
