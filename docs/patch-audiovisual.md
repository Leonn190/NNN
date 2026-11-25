# Correção audiovisual — 25/11/2026

## Comparação dos arquivos do rádio

Análise por decodificação PCM e FFT do arquivo inteiro, antes de editar. Bandas
medidas em mono a 22.050 Hz; percentuais representam energia espectral, não volume.

| Arquivo em `public/audio/radio/` | Formato anterior | Energia abaixo de 170 Hz | Energia acima de 4.400 Hz |
| --- | --- | ---: | ---: |
| `caramelldansen.mp3` | mono, 22.050 Hz, 48 kb/s | 2,52% | 2,43% |
| `shikairo-days.mp3` | mono, 22.050 Hz, 48 kb/s | 1,28% | 0,68% |
| `kawaikute-gomen.mp3` | mono, 22.050 Hz, 48 kb/s | 2,06% | 0,79% |
| `musica-nova.mp3` (Tsundere) | estéreo, 48.000 Hz, 128 kb/s | 13,74% | 6,89% |

As três referências em `outros/audio/radio/` são estéreo e têm muito mais graves
(37–45% abaixo de 170 Hz). Comparar os sinais alinhados confirma tratamento
incorporado aos arquivos públicos: corte de graves próximo de 300 Hz e de agudos
próximo de 3.500 Hz. A relação entre os canais da Tsundere era 0,098; nas três
faixas públicas, os canais coincidem. A variação P90/P10 da envoltória era 6,84 dB
na Tsundere e 2,75–3,49 dB nas referências. A resposta estimada não revelou ecos
ou cauda reverberante comuns às três; não foi adicionada reverberação artificial.

Além do tratamento gravado, `SoundEngine` aplica mono, high-pass 170 Hz,
low-pass 4.400 Hz, compressor −23 dB / 3:1 e panorama conforme a posição.
No armário, os cortes são 240/1.100 Hz. Em `file:`, usa apenas volume do elemento.
O ajuste exclusivo de low-pass 2.600 Hz da Tsundere não substituía o tratamento
ausente no arquivo, especialmente nesse fallback.

Somente Tsundere foi recodificada: downmix 0,5 L + 0,5 R, high-pass 300 Hz,
low-pass 3.500 Hz, compressor com threshold 0,125, ratio 3, attack 8 ms,
release 170 ms e knee 2,828; ganho estático de 7,025941848754883 dB para aproximar
o RMS das referências; MP3 mono 22.050 Hz / 48 kb/s. Após a codificação, as
bandas extremas ficaram em 0,77% e 1,39%, e a variação da envoltória em 4,14 dB.
O low-pass em execução agora é o mesmo das outras faixas; o trim de nível 0,82
e o posicionamento existentes continuam. Os três MP3s antigos estão intactos.
O áudio decodificado mantém 228,160 s (5.030.928 amostras a 22.050 Hz), sem
alteração de velocidade, cortes ou cauda adicional. O padding do contêiner MP3
difere, mas é descontado pelo decodificador.

## Composição e volumes

Os jumpscares são GIFs transparentes de 16 quadros no runtime. O preto vinha de
fundos CSS opacos, inclusive em Shadow, Palhaça e Extras, não de perda do alpha.
Antes da limpeza da derrota, uma cópia visual inerte preserva o playfield,
atributos de cena, posições, camadas e pixels de canvas. Animações de cenário
são pausadas; o jumpscare original permanece acima, com o mesmo enquadramento,
quadros, som e temporização. A cópia é liberada ao terminar ou reiniciar a cena.
Extras usa os fundos existentes do escritório ou das frestas do armário.

Menu: 0,0736 → 0,067712 e 0,5336 → 0,490912 (ambas as pontas do fade × 0,92).
Créditos: 0,65 × 0,93 = 0,6045. Final das mortes: 0,72 × 0,93 = 0,6696.
As quatro músicas do rádio recebem normalização 0,95 uma única vez, antes da
escolha entre Web Audio e fallback. Ligações e o bônus desbloqueável dos créditos
no rádio mantêm normalização 1. Nenhum fade, cue ou outro áudio foi reajustado.

## Verificação

Revisão no Chromium: oito prévias dos Extras, derrota no escritório, sobre a
janela das câmeras e dentro do armário com lanterna ligada; transparência,
preservação da luz, ocultação do HUD, transição para morte e liberação da cópia
no reinício. O decodificador do navegador confirmou 228,160 s e um canal.

Os 22 testes existentes de `sound.cjs`, `night-audio.cjs` e `event-audio.cjs`
passaram. Sintaxe JavaScript e `git diff --check` passaram. Dois testes de
`endings.cjs` continuam falhando por texto/quantidade de cartões desatualizados;
as mesmas falhas foram reproduzidas usando o código de créditos de HEAD antes
do patch. O validador de assets continua apontando os nomes preexistentes
`Medo1.mp3`, `Medo2.mp3` e `Medo3.mp3`. Nenhum teste foi criado ou alterado.
