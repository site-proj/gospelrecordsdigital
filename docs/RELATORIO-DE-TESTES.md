# Relatório de testes

Chrome em Linux, 29/12/2026. 41 telas em seis tamanhos: 1920x1080, 1366x768, 1180x820, 768x1024, 390x844 e 844x390.

## O que funcionou

- Nenhum erro no console e nenhum conteúdo cortado para os lados nos seis tamanhos. No celular e no tablet, as telas longas rolam para baixo.
- Contadores terminam exatamente nos valores do documento.
- As 51 linhas do documento estão ligadas a pelo menos uma tela (veja CONFERENCIA-DO-CONTEUDO.md).
- Filme: tocar, pausar, pular e rever (sem som).
- Setas, espaço, atalhos, menu, toque, tela cheia, texto original, janela do apresentador e 20 avanços seguidos sem travar.
- Todos os botões das telas. No mapa de receitas, 24 de 24 cliques abriram o texto certo.
- Simuladores: começam nos valores originais, recalculam e restauram. As projeções oficiais ficam fixas ao lado.
- Contraste e acessibilidade (axe, WCAG A e AA): nenhuma falha.
- Movimento reduzido: nenhuma animação roda.
- Correções de 30/12: logo aprovado em todos os slides, avisos de clique, espaço reservado para a barra, abertura de 13 segundos sem som e diagramação própria para celular. Nos tamanhos 390x844 e 412x915 todas as telas cabem sem rolar. Em telas menores e no tablet, algumas rolam, com uma seta indicando.
- Desempenho (30/12): o HTML único passou de 9,9 para 4,9 MB. Em computador de teste sem placa de vídeo, a troca de tela passou de 35 para 50 quadros por segundo em média, e o pior engasgo médio de 106 para 56 ms. A tela 30 (Samba) é a mais pesada que restou.
- PDF: 41 páginas, com capa.
- Motion Lab: 41 animações, reproduzir e reiniciar.

O robô de teste apontou dois avisos que não são defeitos, conferidos à parte: caixas invisíveis que se cruzam na tela 27 e a forma como ele tentava clicar no mapa.

## O que precisa de ajuste

- **Renascer Praise XI:** a capa original e as fotos e vídeos da época não foram encontrados no computador. A cena "Legado" do filme usa imagens reais do Remember.
- **História da Gospel Records:** o briefing pede, mas o documento só diz que a gravadora tem marca, história e base. Nada foi inventado.

## O que ficou sem teste

- Safari, Firefox, iPhone e Android reais, telão e projetor.
- Fluidez em computador antigo.

## Sugestões, para sua aprovação

1. Trocar a cena "Legado" pelo acervo do Renascer Praise XI, quando houver.
2. Usar no Projeto Infantil a submarca "kids" que está no seu manual, no lugar do título em texto.
3. Ensaiar uma vez no telão do evento antes da reunião.

## Capturas

Em `docs/capturas`, uma pasta por tamanho, 246 imagens.
