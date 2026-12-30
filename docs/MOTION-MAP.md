# Motion Map

## Princípios (do vídeo que você enviou)

- **Curva de animação:** nada anda em velocidade constante. Arranca rápido e freia no final: `cubic-bezier(.16,1,.3,1)` para entradas e `(.42,0,.06,1)` para viagens e gráficos.
- **Motion blur:** o elemento que viaja deixa rastro (em degradê, para não pesar no navegador). No filme, cada quadro soma 6 instantes, como o obturador de uma câmera.
- **One take:** em vez de cortar, o elemento de uma tela vira a próxima. Ao voltar, o caminho se inverte.
- **Atraso entre os elementos:** as palavras entram uma depois da outra, com até 75 ms entre elas.
- **Som:** o filme de abertura não tem som.
- **Identidade:** uma fonte (Geist), uma cor escura, uma clara e uma de destaque por tela, sempre na palavra mais importante. Remember, Samba da Paz e as fotos mantêm as cores próprias.

## Fichas

Uma por tela. As referências são páginas reais do Prompt Motion: os prompts foram lidos, os vídeos não foram assistidos. As adaptações usam a ideia do movimento, sem copiar arte, textos ou marcas.

### 1. Abertura

- **Conteúdo:** linhas 1 do documento
- **Objetivo:** Levar da origem do som à marca digital
- **Referência:** [Sistema de movimento do ponto laranja](https://prompt-motion.com/ultimaxbt-bbebf5), de @ultimaxbt
- **Técnica:** Um pulso conduz o filme inteiro
- **Prompt adaptado:** Um ponto amarelo pulsa, vira onda sonora, as barras se abrem no palco, o palco encolhe num player, entra num celular e termina no logo oficial. O mesmo elemento liga todas as cenas, sem corte seco.
- **Duração:** 13 s
- **Easing:** cubic-bezier(.42,0,.06,1), com motion blur de obturador (180 graus)
- **Transição:** Abertura
- **No celular:** Vídeo 16:9 contido na tela; no celular em pé fica com faixas pretas
- **Tecnologia:** Canvas 2D renderizado em MP4

### 2. O legado é real

- **Conteúdo:** linhas 1, 52 do documento
- **Objetivo:** Declarar a tese em uma frase
- **Referência:** [Showreel de agência de branding](https://prompt-motion.com/jacksonfall-54b2ac), de @jacksonfall
- **Técnica:** Peso da letra e espectro pulsante
- **Prompt adaptado:** Título enorme sobe por máscara enquanto o peso vai de fino a negrito. Ao lado, um espectro de áudio pulsa em duas velocidades.
- **Duração:** 700 a 1200 ms; espectro contínuo
- **Easing:** cubic-bezier(.16,1,.3,1)
- **Transição:** One take: o elemento da tela anterior se abre em círculo e vira a tela
- **No celular:** Espectro vai para o canto superior
- **Tecnologia:** Fonte variável + CSS

### 3. O caminho

- **Conteúdo:** linhas 2, 3 do documento
- **Objetivo:** Mostrar que o caminho tem cinco frentes
- **Referência:** [Showreel de estilo suíço](https://prompt-motion.com/levabashidze-2d713a), de @levabashidze
- **Técnica:** Escada lateral
- **Prompt adaptado:** Cinco linhas entram da esquerda, uma após a outra, em grade suíça.
- **Duração:** 750 ms, escalonado em 120 ms
- **Easing:** cubic-bezier(.16,1,.3,1)
- **Transição:** One take: no mesmo fundo só o elemento viaja; em fundo diferente, ele se abre em círculo
- **No celular:** Linhas quebram em blocos
- **Tecnologia:** CSS

### 4. Patrimônio musical

- **Conteúdo:** linhas 8 do documento
- **Objetivo:** Dar peso ao catálogo
- **Referência:** [Motion geométrico](https://prompt-motion.com/leonkohli-6dc01b), de @LeonKohli
- **Técnica:** Biblioteca que se preenche
- **Prompt adaptado:** Vinte e cinco peças quadradas surgem uma a uma até completar a biblioteca digital. A última é amarela e o número conta junto.
- **Duração:** 450 ms, 35 ms entre peças
- **Easing:** cubic-bezier(.16,1,.3,1)
- **Transição:** One take: o elemento da tela anterior se abre em círculo e vira a tela
- **No celular:** Grade reduzida acima do número
- **Tecnologia:** CSS Grid + contador JS

### 5. Crescimento no Spotify

- **Conteúdo:** linhas 9 do documento
- **Objetivo:** Impressionar com um número só
- **Referência:** [Vídeo do Dub](https://prompt-motion.com/steventey-0d20e4), de @steventey
- **Técnica:** Contador em escala máxima
- **Prompt adaptado:** Um único número ocupa a tela e conta até o valor do documento. Arcos do logo entram por trás.
- **Duração:** 1400 ms
- **Easing:** desaceleração quártica
- **Transição:** One take: o elemento da tela anterior se abre em círculo e vira a tela
- **No celular:** Número ajusta à largura
- **Tecnologia:** requestAnimationFrame

### 6. Participação no mercado

- **Conteúdo:** linhas 9 do documento
- **Objetivo:** Mostrar a fatia do gospel
- **Referência:** [Explicador de negócios](https://prompt-motion.com/alex-prompter-1ea044), de @alex_prompter
- **Técnica:** Fatia que gira para o lugar
- **Prompt adaptado:** Uma fatia de 20% gira e se abre dentro de um círculo vazio.
- **Duração:** 1000 ms
- **Easing:** cubic-bezier(.42,0,.06,1)
- **Transição:** One take: no mesmo fundo só o elemento viaja; em fundo diferente, ele se abre em círculo
- **No celular:** Gráfico acima do texto
- **Tecnologia:** SVG + CSS

### 7. Lifestyle gospel

- **Conteúdo:** linhas 9 do documento
- **Objetivo:** Dar dimensão ao mercado
- **Referência:** [Tipografia cinética](https://prompt-motion.com/zheke-38deff), de @zheke
- **Técnica:** Espaçamento que se fecha
- **Prompt adaptado:** O valor aparece com letras afastadas que se juntam da esquerda para a direita, e a unidade sobe por máscara.
- **Duração:** 1000 ms
- **Easing:** cubic-bezier(.16,1,.3,1)
- **Transição:** One take: o elemento se abre em retângulo e vira a tela
- **No celular:** Unidade quebra na barra
- **Tecnologia:** CSS letter-spacing + clip-path

### 8. Trap gospel

- **Conteúdo:** linhas 9 do documento
- **Objetivo:** Mostrar a explosão do trap
- **Referência:** [Um milhão de visitantes](https://prompt-motion.com/viktoroddy-98c1d8), de @viktoroddy
- **Técnica:** Barras em proporção real
- **Prompt adaptado:** Duas barras crescem do chão na proporção exata de +223%. O número entra em cortes secos.
- **Duração:** 900 a 1100 ms
- **Easing:** cubic-bezier(.42,0,.06,1)
- **Transição:** One take: no mesmo fundo só o elemento viaja; em fundo diferente, ele se abre em círculo
- **No celular:** Barras abaixo do texto
- **Tecnologia:** CSS transform

### 9. Streaming domina

- **Conteúdo:** linhas 9 do documento
- **Objetivo:** Provar que a receita é streaming
- **Referência:** [Filme de contabilidade Taxtello](https://prompt-motion.com/daniel-haida-8691d4), de @daniel_haida
- **Técnica:** Anel que se fecha até 88%
- **Prompt adaptado:** Um anel cinza recebe um arco azul que corre até 88% enquanto o número conta no centro.
- **Duração:** 1300 ms
- **Easing:** cubic-bezier(.42,0,.06,1)
- **Transição:** One take: o elemento da tela anterior se abre em círculo e vira a tela
- **No celular:** Anel acima, número abaixo
- **Tecnologia:** SVG stroke-dasharray

### 10. Nacionais e internacionais

- **Conteúdo:** linhas 3 do documento
- **Objetivo:** Situar a gravadora entre as grandes
- **Referência:** [Line-up de festival](https://prompt-motion.com/gonzalomacagno-2de1a9), de @GonzaloMacagno
- **Técnica:** Line-up em dois lados
- **Prompt adaptado:** Nomes entram dos dois lados em direção ao logo da Gospel Records no centro, como cartaz de festival.
- **Duração:** 600 ms, 90 ms entre nomes
- **Easing:** cubic-bezier(.16,1,.3,1)
- **Transição:** One take: no mesmo fundo só o elemento viaja; em fundo diferente, ele se abre em círculo
- **No celular:** Listas empilhadas
- **Tecnologia:** CSS clip-path

### 11. Como elas ganham, o que temos

- **Conteúdo:** linhas 18 do documento
- **Objetivo:** Opor o que elas têm ao que nós temos
- **Referência:** [Editorial azul](https://prompt-motion.com/fionntobin-97b7af), de @fionntobin
- **Técnica:** Tela dividida em fatia
- **Prompt adaptado:** A tela é cortada em preto e azul: de um lado o que as grandes fazem, do outro a vantagem da base Renascer.
- **Duração:** 850 ms
- **Easing:** cubic-bezier(.42,0,.06,1)
- **Transição:** One take: o elemento se abre em retângulo e vira a tela
- **No celular:** Uma metade abaixo da outra
- **Tecnologia:** clip-path inset

### 12. Ouvintes mensais

- **Conteúdo:** linhas 4, 5 do documento
- **Objetivo:** Mostrar a audiência mensal
- **Referência:** [Máquina musical por colisões](https://prompt-motion.com/kamstudiolabs-447565), de @KamStudioLabs
- **Técnica:** Equalizador no rodapé
- **Prompt adaptado:** Cento e vinte barras sobem e assentam como um equalizador sob o número gigante.
- **Duração:** 1500 ms, 7 ms entre barras
- **Easing:** ease-in-out
- **Transição:** One take: o elemento da tela anterior se abre em círculo e vira a tela
- **No celular:** Barras logo abaixo do texto
- **Tecnologia:** CSS transform

### 13. Seguidores e streams

- **Conteúdo:** linhas 5 do documento
- **Objetivo:** Dar três números de uma vez
- **Referência:** [Showreel de estilo suíço](https://prompt-motion.com/levabashidze-2d713a), de @levabashidze
- **Técnica:** Régua tipográfica
- **Prompt adaptado:** Três linhas com fio preto entram em sequência, número à esquerda e legenda à direita.
- **Duração:** 600 ms, 90 ms entre linhas
- **Easing:** cubic-bezier(.16,1,.3,1)
- **Transição:** One take: no mesmo fundo só o elemento viaja; em fundo diferente, ele se abre em círculo
- **No celular:** Legenda abaixo do número
- **Tecnologia:** CSS + contador JS

### 14. Escape e 1000 Graus

- **Conteúdo:** linhas 5 do documento
- **Objetivo:** Mostrar o peso dos dois hits
- **Referência:** [Um milhão de visitantes](https://prompt-motion.com/viktoroddy-98c1d8), de @viktoroddy
- **Técnica:** Arcos concêntricos
- **Prompt adaptado:** Dois arcos correm ao mesmo tempo, cada um na proporção do hit sobre 350 milhões de streams.
- **Duração:** 1300 ms
- **Easing:** cubic-bezier(.42,0,.06,1)
- **Transição:** One take: o elemento da tela anterior se abre em círculo e vira a tela
- **No celular:** Arcos acima dos números
- **Tecnologia:** SVG stroke-dasharray

### 15. Instagram

- **Conteúdo:** linhas 7 do documento
- **Objetivo:** Mostrar a força no Instagram
- **Referência:** [Showreel de agência de branding](https://prompt-motion.com/jacksonfall-54b2ac), de @jacksonfall
- **Técnica:** Fatia com arcos da marca
- **Prompt adaptado:** A tela abre em fatia e os arcos do logo ocupam o canto como sinal de transmissão.
- **Duração:** 850 ms
- **Easing:** cubic-bezier(.42,0,.06,1)
- **Transição:** One take: o elemento se abre em retângulo e vira a tela
- **No celular:** Arcos no canto superior
- **Tecnologia:** clip-path + gradiente CSS

### 16. O canal

- **Conteúdo:** linhas 6 do documento
- **Objetivo:** Apresentar o canal
- **Referência:** [Demonstração de app em HTML](https://prompt-motion.com/mengto-a7f4679), de @MengTo
- **Técnica:** Janela de vídeo que se abre
- **Prompt adaptado:** Uma janela de player abre do centro para as bordas com as imagens reais do Renascer Praise.
- **Duração:** 900 ms
- **Easing:** cubic-bezier(.42,0,.06,1)
- **Transição:** One take: o elemento da tela anterior se abre em círculo e vira a tela
- **No celular:** Player acima do texto
- **Tecnologia:** clip-path + vídeo sob demanda

### 17. Do conteúdo à monetização

- **Conteúdo:** linhas 43, 44, 11, 46, 6, 47, 22 do documento
- **Objetivo:** Explicar como conteúdo vira receita
- **Referência:** [Explicador de negócios](https://prompt-motion.com/alex-prompter-1ea044), de @alex_prompter
- **Técnica:** Trilho com ponto que viaja
- **Prompt adaptado:** Uma linha curva se desenha por seis etapas. O círculo azul viaja até a etapa tocada e o texto dela aparece.
- **Duração:** 1200 ms linha; 900 ms viagem
- **Easing:** cubic-bezier(.42,0,.06,1)
- **Transição:** One take: no mesmo fundo só o elemento viaja; em fundo diferente, ele se abre em círculo
- **No celular:** Vira lista vertical
- **Tecnologia:** SVG + botões

### 18. Formatos do canal

- **Conteúdo:** linhas 11, 22, 43, 44 do documento
- **Objetivo:** Diferenciar os formatos
- **Referência:** [Lançamento do app Ren](https://prompt-motion.com/macrohou-33959d), de @macrohou
- **Técnica:** Três janelas em proporções diferentes
- **Prompt adaptado:** Um quadro horizontal, um vertical e uma capa abrem em sequência, mostrando vídeo longo, Short e live.
- **Duração:** 900 ms, 120 ms entre quadros
- **Easing:** cubic-bezier(.42,0,.06,1)
- **Transição:** One take: o elemento se abre em retângulo e vira a tela
- **No celular:** Quadros empilhados
- **Tecnologia:** clip-path + vídeo

### 19. YouTube em 2027

- **Conteúdo:** linhas 22, 26 do documento
- **Objetivo:** Fixar a meta do YouTube
- **Referência:** [Editorial azul](https://prompt-motion.com/fionntobin-97b7af), de @fionntobin
- **Técnica:** Círculo que inunda a tela
- **Prompt adaptado:** O azul nasce do elemento da tela anterior e toma tudo. O número sobe por máscara.
- **Duração:** 850 ms
- **Easing:** cubic-bezier(.42,0,.06,1)
- **Transição:** One take: o elemento da tela anterior se abre em círculo e vira a tela
- **No celular:** Mesma transição, a partir do canto
- **Tecnologia:** clip-path circle

### 20. Digital e algoritmo primeiro

- **Conteúdo:** linhas 10, 11 do documento
- **Objetivo:** Mostrar uma música em vários canais
- **Referência:** [Técnicas de motion](https://prompt-motion.com/lukasersil-0ed38e), de @lukasersil
- **Técnica:** Uma fonte, seis destinos
- **Prompt adaptado:** Do espectro saem seis linhas que se desenham até cada canal digital.
- **Duração:** 1200 ms, 70 ms entre linhas
- **Easing:** cubic-bezier(.42,0,.06,1)
- **Transição:** One take: no mesmo fundo só o elemento viaja; em fundo diferente, ele se abre em círculo
- **No celular:** Lista sem as linhas
- **Tecnologia:** SVG stroke-dashoffset

### 21. O que fazer para competir

- **Conteúdo:** linhas 10, 11, 12, 13, 14, 15, 16, 17 do documento
- **Objetivo:** Detalhar as sete frentes
- **Referência:** [Princípios de motion](https://prompt-motion.com/tolgayhickiran-e90799), de @tolgayhickiran
- **Técnica:** Índice que troca o texto
- **Prompt adaptado:** Ao tocar numa frente, o texto troca da esquerda para a direita e o espectro gira um passo.
- **Duração:** 520 ms
- **Easing:** cubic-bezier(.16,1,.3,1)
- **Transição:** One take: no mesmo fundo só o elemento viaja; em fundo diferente, ele se abre em círculo
- **No celular:** Índice acima do texto
- **Tecnologia:** Web Animations API

### 22. Como gerar demanda

- **Conteúdo:** linhas 42, 43, 44, 45, 46, 47, 48, 49 do documento
- **Objetivo:** Mostrar as alavancas de demanda
- **Referência:** [Máquina musical por colisões](https://prompt-motion.com/kamstudiolabs-447565), de @KamStudioLabs
- **Técnica:** Mesa de som
- **Prompt adaptado:** Sete controles deslizantes sobem como numa mesa de som. Tocar em um acende e mostra o plano.
- **Duração:** 700 a 900 ms
- **Easing:** cubic-bezier(.16,1,.3,1)
- **Transição:** One take: o elemento se abre em retângulo e vira a tela
- **No celular:** Vira botões
- **Tecnologia:** CSS + botões

### 23. Distribuição e splits

- **Conteúdo:** linhas 14, 24 do documento
- **Objetivo:** Explicar para onde vai o dinheiro
- **Referência:** [Filme de contabilidade Taxtello](https://prompt-motion.com/daniel-haida-8691d4), de @daniel_haida
- **Técnica:** Fluxo que se divide
- **Prompt adaptado:** Uma faixa azul corre da esquerda para a direita e uma parte preta se separa para a distribuidora.
- **Duração:** 1300 ms
- **Easing:** cubic-bezier(.42,0,.06,1)
- **Transição:** One take: no mesmo fundo só o elemento viaja; em fundo diferente, ele se abre em círculo
- **No celular:** Fluxo acima dos textos
- **Tecnologia:** SVG + clip-path

### 24. Remember

- **Conteúdo:** linhas 29 do documento
- **Objetivo:** Colocar o Remember em cena
- **Referência:** [Letras sincronizadas](https://prompt-motion.com/samaote-5e2fc2), de @samaote
- **Técnica:** Fotografia em tela cheia
- **Prompt adaptado:** A foto oficial toma a tela em círculo e o logotipo do Remember entra por máscara sobre ela.
- **Duração:** 850 ms
- **Easing:** cubic-bezier(.42,0,.06,1)
- **Transição:** One take: o elemento da tela anterior se abre em círculo e vira a tela
- **No celular:** Foto acima, texto sobre degradê
- **Tecnologia:** clip-path circle

### 25. Linha do tempo 2027

- **Conteúdo:** linhas 30, 31, 32 do documento
- **Objetivo:** Organizar 2027 em fases
- **Referência:** [Linha do tempo History of AI](https://prompt-motion.com/kloss-xyz-fe0c31), de @kloss_xyz
- **Técnica:** Anel do ano
- **Prompt adaptado:** Um anel dividido em três fases. Um ponto corre até a fase tocada, o arco engrossa e o plano aparece.
- **Duração:** 800 ms
- **Easing:** cubic-bezier(.42,0,.06,1)
- **Transição:** One take: no mesmo fundo só o elemento viaja; em fundo diferente, ele se abre em círculo
- **No celular:** Anel acima das fases
- **Tecnologia:** SVG + Web Animations API

### 26. Contratos 360° leves

- **Conteúdo:** linhas 34, 35, 36 do documento
- **Objetivo:** Mostrar que o contrato é integrado
- **Referência:** [Motion geométrico](https://prompt-motion.com/leonkohli-6dc01b), de @LeonKohli
- **Técnica:** Anel em cinco partes
- **Prompt adaptado:** Cinco arcos se fecham em volta até completar 360 graus, cada um com uma fonte de receita.
- **Duração:** 1300 ms
- **Easing:** cubic-bezier(.42,0,.06,1)
- **Transição:** One take: o elemento da tela anterior se abre em círculo e vira a tela
- **No celular:** Anel acima do título
- **Tecnologia:** SVG stroke-dasharray

### 27. Artistas do elenco

- **Conteúdo:** linhas 37, 31 do documento
- **Objetivo:** Mostrar um artista gerando muito
- **Referência:** [Técnicas de motion](https://prompt-motion.com/lukasersil-0ed38e), de @lukasersil
- **Técnica:** Ramificação
- **Prompt adaptado:** Do espectro saem quatro linhas amarelas até singles, álbuns solo, features e colabs.
- **Duração:** 1200 ms
- **Easing:** cubic-bezier(.42,0,.06,1)
- **Transição:** One take: no mesmo fundo só o elemento viaja; em fundo diferente, ele se abre em círculo
- **No celular:** Lista sem as linhas
- **Tecnologia:** SVG stroke-dashoffset

### 28. Projeto Infantil

- **Conteúdo:** linhas 38 do documento
- **Objetivo:** Dar tom infantil
- **Referência:** [Bola sincronizada com a batida](https://prompt-motion.com/gorden-sun-041f56), de @Gorden_Sun
- **Técnica:** Blocos que quicam
- **Prompt adaptado:** Formas simples caem e quicam. O título estica como borracha e assenta.
- **Duração:** 900 a 1000 ms
- **Easing:** elástico cubic-bezier(.3,1.35,.5,1)
- **Transição:** One take: o elemento da tela anterior se abre em círculo e vira a tela
- **No celular:** Blocos no canto superior
- **Tecnologia:** SVG + CSS

### 29. Projeto Jovens / Trap Gospel

- **Conteúdo:** linhas 39 do documento
- **Objetivo:** Dar tom urbano
- **Referência:** [Tipografia cinética](https://prompt-motion.com/zheke-38deff), de @zheke
- **Técnica:** Corte e falha
- **Prompt adaptado:** A palavra TRAP entra em fatias deslocadas e o espectro amarelo gira e freia.
- **Duração:** 600 a 1200 ms
- **Easing:** cubic-bezier(.16,1,.3,1)
- **Transição:** One take: o elemento se abre em retângulo e vira a tela
- **No celular:** Título ajusta à largura
- **Tecnologia:** clip-path

### 30. Projeto Samba Gospel

- **Conteúdo:** linhas 40 do documento
- **Objetivo:** Dar tom de samba
- **Referência:** [Bola sincronizada com a batida](https://prompt-motion.com/gorden-sun-041f56), de @Gorden_Sun
- **Técnica:** Pandeiro que balança
- **Prompt adaptado:** Com a identidade do Samba da Paz, o pandeiro balança em volta do logo, a pomba cruza a tela e as palavras gingam.
- **Duração:** 900 a 2400 ms
- **Easing:** cubic-bezier(.16,1,.3,1) e elástico leve
- **Transição:** One take: o elemento da tela anterior se abre em círculo e vira a tela
- **No celular:** Logo acima do texto
- **Tecnologia:** CSS keyframes

### 31. As verticais juntas

- **Conteúdo:** linhas 41, 12 do documento
- **Objetivo:** Somar as verticais
- **Referência:** [Formas que se transformam em estados de interface](https://prompt-motion.com/twoclipping-5cba86), de @twoclipping
- **Técnica:** Três formas, um número
- **Prompt adaptado:** O bloco infantil, o equalizador do trap e o pandeiro aparecem lado a lado e o valor somado sobe.
- **Duração:** 550 a 900 ms
- **Easing:** cubic-bezier(.16,1,.3,1)
- **Transição:** One take: no mesmo fundo só o elemento viaja; em fundo diferente, ele se abre em círculo
- **No celular:** Só textos e números
- **Tecnologia:** SVG + CSS

### 32. Mapa de receitas

- **Conteúdo:** linhas 15, 21, 22, 26, 14, 28, 38, 47, 49, 37, 16 do documento
- **Objetivo:** Mostrar todas as fontes de receita
- **Referência:** [Filme de produto Spotify](https://prompt-motion.com/brainextends-e19ac3), de @brainextends
- **Técnica:** Mapa radial
- **Prompt adaptado:** Doze raios saem do logo até doze fontes. Tocar em uma acende o raio e traz o texto original.
- **Duração:** 1200 ms, 80 ms entre pontos
- **Easing:** cubic-bezier(.42,0,.06,1)
- **Transição:** One take: o elemento da tela anterior se abre em círculo e vira a tela
- **No celular:** Vira grade de botões
- **Tecnologia:** SVG + botões

### 33. O valor é o ecossistema

- **Conteúdo:** linhas 28 do documento
- **Objetivo:** Fechar o raciocínio das receitas
- **Referência:** [Letras sincronizadas](https://prompt-motion.com/samaote-5e2fc2), de @samaote
- **Técnica:** Frase sobre o palco
- **Prompt adaptado:** Vídeo real do palco ao fundo, escurecido, e a frase sobe em duas linhas.
- **Duração:** 700 ms
- **Easing:** cubic-bezier(.16,1,.3,1)
- **Transição:** One take: o elemento se abre em retângulo e vira a tela
- **No celular:** Mesmo enquadramento
- **Tecnologia:** Vídeo sem som + máscara

### 34. Premissas

- **Conteúdo:** linhas 19, 20, 21, 22, 23, 24, 25, 26 do documento
- **Objetivo:** Abrir as premissas
- **Referência:** [Um milhão de visitantes](https://prompt-motion.com/viktoroddy-98c1d8), de @viktoroddy
- **Técnica:** Faixas de intervalo
- **Prompt adaptado:** Cada premissa vira uma barra que mostra o mínimo e o máximo do documento na mesma régua.
- **Duração:** 600 ms, 90 ms entre linhas
- **Easing:** cubic-bezier(.16,1,.3,1)
- **Transição:** One take: no mesmo fundo só o elemento viaja; em fundo diferente, ele se abre em círculo
- **No celular:** Barra abaixo do nome
- **Tecnologia:** CSS

### 35. Cenários de royalties

- **Conteúdo:** linhas 27, 50, 51 do documento
- **Objetivo:** Comparar os três cenários
- **Referência:** [Vídeo do Dub](https://prompt-motion.com/steventey-0d20e4), de @steventey
- **Técnica:** Cenários na mesma escala
- **Prompt adaptado:** Três faixas na mesma régua. Um botão alterna entre ano e mês.
- **Duração:** 600 ms
- **Easing:** cubic-bezier(.16,1,.3,1)
- **Transição:** One take: no mesmo fundo só o elemento viaja; em fundo diferente, ele se abre em círculo
- **No celular:** Uma faixa por bloco
- **Tecnologia:** CSS + botões

### 36. Simulador de royalties

- **Conteúdo:** linhas 21, 22, 24, 26, 27 do documento
- **Objetivo:** Deixar a liderança testar
- **Referência:** [Demonstração de app em HTML](https://prompt-motion.com/mengto-a7f4679), de @MengTo
- **Técnica:** Simulador de royalties
- **Prompt adaptado:** Controles deslizantes começam nos valores do documento, com a faixa colorida marcando o intervalo oficial. O resultado muda na hora.
- **Duração:** imediato; reação de 200 ms
- **Easing:** cubic-bezier(.16,1,.3,1)
- **Transição:** One take: o elemento da tela anterior se abre em círculo e vira a tela
- **No celular:** Controles acima do resultado
- **Tecnologia:** JavaScript

### 37. Simulador das verticais

- **Conteúdo:** linhas 41 do documento
- **Objetivo:** Testar as verticais
- **Referência:** [Demonstração de app em HTML](https://prompt-motion.com/mengto-a7f4679), de @MengTo
- **Técnica:** Simulador das verticais
- **Prompt adaptado:** Dois controles mostram como shows, merch e patrocínios multiplicam a receita.
- **Duração:** imediato; reação de 200 ms
- **Easing:** cubic-bezier(.16,1,.3,1)
- **Transição:** One take: no mesmo fundo só o elemento viaja; em fundo diferente, ele se abre em círculo
- **No celular:** Controles acima do resultado
- **Tecnologia:** JavaScript

### 38. Potencial do ecossistema

- **Conteúdo:** linhas 50, 51 do documento
- **Objetivo:** Mostrar o salto do ecossistema
- **Referência:** [Easing e morphing](https://prompt-motion.com/roundtablespace-d3a1be), de @RoundtableSpace
- **Técnica:** Círculo dentro do círculo
- **Prompt adaptado:** O círculo branco dos royalties fica dentro do círculo preto do ecossistema, com áreas proporcionais.
- **Duração:** 900 a 1100 ms
- **Easing:** cubic-bezier(.42,0,.06,1)
- **Transição:** One take: no mesmo fundo só o elemento viaja; em fundo diferente, ele se abre em círculo
- **No celular:** Círculos acima dos valores
- **Tecnologia:** SVG transform

### 39. Metas 2027

- **Conteúdo:** linhas 33, 17 do documento
- **Objetivo:** Fixar as metas
- **Referência:** [Showreel de site de estúdio](https://prompt-motion.com/andginja-333d32), de @andginja
- **Técnica:** Metas em régua
- **Prompt adaptado:** Três metas entram em linhas com fio e contam até o valor.
- **Duração:** 600 ms e 1400 ms
- **Easing:** cubic-bezier(.16,1,.3,1)
- **Transição:** One take: o elemento da tela anterior se abre em círculo e vira a tela
- **No celular:** Legenda abaixo do número
- **Tecnologia:** CSS + contador JS

### 40. O diferencial agora

- **Conteúdo:** linhas 52 do documento
- **Objetivo:** Resumir o diferencial
- **Referência:** [Princípios de motion](https://prompt-motion.com/tolgayhickiran-e90799), de @tolgayhickiran
- **Técnica:** Linhas em cascata
- **Prompt adaptado:** Os atributos sobem um a um por máscara e os arcos da marca fecham o canto.
- **Duração:** 700 ms, 90 ms entre linhas
- **Easing:** cubic-bezier(.16,1,.3,1)
- **Transição:** One take: o elemento se abre em retângulo e vira a tela
- **No celular:** Linhas quebram em blocos
- **Tecnologia:** CSS

### 41. O futuro é digital

- **Conteúdo:** linhas 1, 52 do documento
- **Objetivo:** Encerrar na marca
- **Referência:** [Revelação de logo TypingMind](https://prompt-motion.com/tdinh-me-815acb), de @tdinh_me
- **Técnica:** O som vira marca
- **Prompt adaptado:** O círculo cresce, se abre no espectro da primeira tela e fica pulsando enquanto o logo entra da esquerda para a direita.
- **Duração:** 900 ms por estado
- **Easing:** cubic-bezier(.42,0,.06,1)
- **Transição:** One take: o elemento da tela anterior se abre em círculo e vira a tela
- **No celular:** Elemento no canto, logo ao centro
- **Tecnologia:** CSS transform
