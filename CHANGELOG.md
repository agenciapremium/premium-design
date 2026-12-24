# Changelog

## v0.32.0 · 2026-12-24

Só documentação: o Portal do Cliente e os Quadros no celular, abaixo de 768px, como o Tasks publicou em 15/12/2026. Nenhum token, CSS do pacote nem peça do catálogo mudou, então consumir esta versão não altera nenhum app existente.

- **Portal do Cliente e Quadros no celular (`docs/ui-guidelines.md` §10.1, nova).** Barra de navegação no pé com até três destinos e "Mais"; uma barra fixa por vez; barra única de 56px no alto, no lugar do cabeçalho, em tela cujo conteúdo é o protagonista; conteúdo que ocupa o que sobra, sem rolar a página; decisão na barra do pé com as ações do painel; orientação de gesto transitória; folha de baixo; folha de filtros com rascunho; seletor de largura total; alvo de 44px e campo com 16px.
- **Qual padrão de filtros usar no celular (§10 e §10.1).** A barra compacta da `FilterBar` (v0.28.0) continua valendo para as telas em geral. A folha de filtros, que só aplica as escolhas no botão do rodapé, é do Portal do Cliente e dos Quadros.
- **Coluna do kanban no celular (§10).** O texto dizia que ela tem sempre altura natural; nos Quadros, ocupa a altura da tela.
- No Tasks, os padrões vêm das changes `portal-cliente-celular` e `portal-celular-ajustes`. As peças citadas são de lá e não estão no catálogo.
- **Catálogo ressincronizado**, com as URLs das dependências fixadas na `v0.32.0`: nenhum arquivo de peça mudou.
- **README, `AGENTS.md` (regra 6) e `docs/componentes.md`:** os comandos e o `components.json` apontam para a `v0.32.0`.
- **`package.json`**: `version` 0.32.0.

## v0.31.0 · 2026-12-23

Filtros que mostram primeiro o que está escolhido, separam ativos de inativos e limpam um de cada vez. Pedido do dono, que veio do Tasks (change `filtros-selecionados-ativos-limpar`). Nenhum token mudou, nenhuma prop foi removida, e quem não informa `inativo` só ganha a ordem e o botão de limpar.

- **Escolhidas no topo (`filter-bar-opcoes.tsx`, `filtros-opcoes.ts`; `docs/componentes.md` §FilterBar, `docs/ui-guidelines.md` §3.4).** No filtro com busca ou com divisão, as opções escolhidas abrem a lista, seguidas de uma divisória, e o corte de seis itens não as esconde mais. O lugar é decidido ao abrir, ao buscar e ao limpar: marcar uma opção não a move. Lista curta de ordem fixa (Prioridade, Status) fica como estava.
- **Ativos e inativos (`FilterOption.inativo`).** Com ao menos uma opção `inativo: true`, o painel separa "Ativos" e "Inativos" (`role="group"`). A inativa que está no topo leva "Inativo" à direita. Lista dividida não recebe o corte padrão.
- **"Limpar seleção" em cada filtro.** `select` e `multiselect` ganham o botão no alto do painel quando há escolha. No `select`, ele entra no lugar da linha genérica ("Todos"); linha neutra com texto próprio ("Período anterior") continua. O período ganha um `X` na pílula (`filter-bar-periodo.tsx`), com alvo de 40px, e 44px no celular.
  - **Para quem atualiza:** com escolha feita, a opção "Todos" do `select` deixa de existir: teste que clica nela passa a clicar em "Limpar seleção de <rótulo>". Teste que lê a ordem das opções com algo escolhido precisa contar com as escolhidas no topo.
- **Peça nova `filtros-opcoes`.** Função pura com a ordem, o corte e a divisão, para quem monta outra tela com as mesmas opções. O `filter-bar` a importa, e o comando de cópia traz as duas.
- **`SingleSelectItem` (`pilula-dropdown.tsx`):** prop nova e opcional `apoio`, um texto curto à direita.
- **Ajustes refeitos:** `filter-bar` e `pilula` em `ajustes/`, sobre os arquivos novos do Tasks. A `filter-bar` ganha dois arquivos, `filter-bar-opcoes.tsx` e `filter-bar-periodo.tsx`, para caber no limite de linhas.
- **Prova:** no Tasks, 7530 testes, `tsc`, `eslint` e `next build` passam, e o roteiro no navegador confere as telas com filtro de colaborador e de cliente, no computador e no celular, nos dois temas. No modelo do `premium-stack`, sem edição depois de copiadas, as peças passam em lint, lint tipado, formatação, tipos e código clonado, e a barra foi conferida no navegador a 1440px e a 375px.
- **Catálogo ressincronizado**, com as URLs das dependências fixadas na `v0.31.0`.
- **README, `AGENTS.md` (regra 6) e `docs/componentes.md`:** os comandos e o `components.json` apontam para a `v0.31.0`.
- **`package.json`**: `version` 0.31.0.

## v0.30.0 · 2026-12-23

Saber que há um diálogo aberto, para um aviso passageiro esperar a pessoa terminar. Veio do Tasks (change `notificacoes-balao-com-painel-aberto`): os balões de notificação cobriam o painel aberto, e o X deles não respondia porque o resto da página fica inerte. Nenhum token mudou, nenhum desenho mudou e nada foi removido.

- **`useHaDialogoAberto()` (`use-dialogo-foco.ts`; `docs/componentes.md` §useDialogoFoco).** Devolve `true` enquanto algum diálogo prende o foco: slide-over, painel de cards, confirmação, lightbox e o que mais usar o `useDialogoFoco`. Popover com `prender: false` não conta. No servidor, sempre `false`.
- **Pilha de foco observável (`overlay-pilha.ts`).** A pilha que o `useDialogoFoco` guardava para si passa a morar aqui, com `prenderFoco`, `prendeOFoco`, `haFocoPreso` e `assinarFocoPreso`. O comportamento do foco é o mesmo.
  - **Para quem atualiza:** o `use-dialogo-foco` novo importa a `overlay-pilha` nova. O comando de cópia traz as duas; quem copia à mão leva as duas.
- **Regra de uso (`docs/ui-guidelines.md`, `docs/acessibilidade.md`).** O balão de notificação espera o último diálogo fechar, e o contêiner dele é `aria-live`, para ficar fora do `inert`.
- **Ajuste refeito:** `use-dialogo-foco` em `ajustes/`, sobre o arquivo novo do Tasks (só a formatação difere).
- **Veio junto na sincronização:** `formatDataHoraAgencia` (`format.ts`), que mostra data e hora no fuso da agência. Já estava no Tasks.
- **Prova:** no Tasks, 7502 testes, `tsc`, `eslint` e `next build` passam, e o roteiro no navegador confere slide-over, confirmação, modal do card, busca global, lightbox e gaveta do menu. No modelo do `premium-stack`, sem edição depois de copiadas, `use-dialogo-foco` e `overlay-pilha` passam em lint, lint tipado, formatação, tipos e código clonado.
- **Catálogo ressincronizado**, com as URLs das dependências fixadas na `v0.30.0`.
- **README, `AGENTS.md` (regra 6) e `docs/componentes.md`:** os comandos e o `components.json` apontam para a `v0.30.0`.
- **`package.json`**: `version` 0.30.0.

## v0.29.2 · 2026-12-23

Três correções de acessibilidade e de teclado, achadas no premium-leads. Nenhum token mudou, nenhuma prop foi criada ou removida, e o único desenho que muda é o foco do `DatePicker`.

- **Nome dos botões do período na `FilterBar` (`filter-bar-controle.tsx`; `docs/componentes.md` §FilterBar).** Os botões mostram "Início" e "Fim", ou a data escolhida, mas o nome acessível era "Período: data inicial" e "Período: data final", sem o texto à vista, e o axe reprovava a regra `label-content-name-mismatch` (WCAG 2.5.3) com o painel aberto no celular. Agora: "Período: Início" e "Período: Fim" sem data; "Período: início 01/12/2026" e "Período: fim 31/12/2026" com data. O nome não depende do tamanho da tela.
  - **Para quem atualiza:** teste que procura "data inicial" ou "data final" passa a usar os nomes novos.
- **Contorno único no `DatePicker`, variante `field` (`date-picker-segmentos.tsx`; `docs/acessibilidade.md` §Foco visível).** Os segmentos dia, mês e ano ganham `shadow-none`: o halo da regra global `:focus-visible` aparecia dentro da moldura que já desenha o foco. É o defeito registrado na v0.29.1.
- **Enter em outro botão do `ConfirmDialog` não confirma (`confirm-dialog.tsx`; `docs/componentes.md` §ConfirmDialog, `docs/ui-guidelines.md` §4.10, `docs/acessibilidade.md`).** Com o foco em "Cancelar", Enter executava a ação primária. Agora, em "Cancelar", na ação secundária ou num botão do `children`, Enter ativa o próprio botão; em campo de uma linha e na primária, continua confirmando. A correção veio do premium-leads (`36a884a6`), e a peça do catálogo fica idêntica à de lá.
- **Pendência: levar ao Tasks.** As três correções moram em `ajustes/` e precisam ser feitas também no Tasks, a origem das peças (`src/components/ui/filter-bar.tsx`, `date-picker.tsx` e `confirm-dialog.tsx`), junto com as da v0.29.1 e a pendência de portar os ajustes da v0.27.0.
- **Prova:** numa cópia do premium-leads, com as peças sem edição, os testes dos nomes, do `shadow-none` e do Enter falham com as peças da v0.29.1 e passam com as novas. No navegador, a 375px e a 1280px, nos dois temas, as listas de Notificações e de Campanhas, com dados fictícios, sem e com datas e com o painel "Filtros" aberto no celular, não têm violação do axe (WCAG 2 A e AA e 2.1 A e AA); Enter em "Cancelar" cancela; e cada segmento da data tem um contorno só. As peças passam em `pnpm lint`, `pnpm lint:typed`, `pnpm format:check`, `pnpm typecheck`, `pnpm test` (sem os testes que exigem banco) e `pnpm dry`.
- **Catálogo ressincronizado**, com as URLs das dependências fixadas na `v0.29.2`, a partir do mesmo commit do Tasks (`4e35978a`): só mudam os três arquivos acima.
- **README, `AGENTS.md` (regra 6) e `docs/componentes.md`:** os comandos e o `components.json` apontam para a `v0.29.2`.
- **`package.json`**: `version` 0.29.2.

## v0.29.1 · 2026-12-23

Duas correções de foco e de acessibilidade, achadas no premium-leads (change `refinos-de-campos-e-entrada`, decisão 1 do dono, de 23/12/2026, que autorizou corrigir na camada `ajustes/`). Nenhum token mudou, nenhuma prop pública foi criada ou removida, e o desenho dos menus é o mesmo.

- **Contorno único no `Input` com `prefixo` (`input.tsx`; `docs/componentes.md` §Input, `docs/acessibilidade.md` §Foco visível).** A moldura desenha o foco, mas o campo interno só tinha `outline-none`: o halo da regra global `:focus-visible` aparecia dentro da moldura, como um segundo contorno entre o prefixo e o valor. O campo interno ganha `shadow-none`.
- **`listbox` só com opções nos filtros de seleção da `FilterBar` (`filter-bar-selecao.tsx`, `filter-bar-painel.tsx`; `docs/componentes.md` §FilterBar, `docs/acessibilidade.md` §ARIA).** O painel inteiro era o `listbox` e continha o campo de busca, e o axe reprovava a regra `aria-required-children` (WCAG 1.3.1, impacto crítico) em todo filtro com oito opções ou mais. Agora o `listbox` é uma lista dentro do painel, só com as opções, na seleção única e na múltipla (com `aria-multiselectable`); a busca e "Nenhum resultado." ficam fora dela, como no `Select`. No `PainelFiltro`, interno da barra, `role` e `rotulo` passam a ser opcionais e `multiselecionavel` sai; a faixa continua `dialog`.
  - **Para quem atualiza:** o elemento `role="listbox"` deixa de ser o painel animado. Teste que espera a opacidade do `listbox` passa a olhar o painel (o pai dele).
- **Mesmo defeito do foco em outra peça, não corrigido aqui:** `DatePicker` na variante `field` (`date-picker-segmentos.tsx`): os segmentos dia, mês e ano têm só `outline-none` dentro da moldura que desenha o foco. A busca da `FilterBar` no celular já anula o halo.
- **Pendência: levar ao Tasks.** As duas correções moram em `ajustes/` e precisam ser feitas também no Tasks, a origem das peças (`src/components/ui/input.tsx` e `src/components/ui/filter-bar.tsx`), junto com a pendência de portar os ajustes da v0.27.0.
- **Prova:** numa cópia do premium-leads, com as peças sem edição, os testes de estrutura do `listbox` e do `shadow-none` falham com as peças anteriores e passam com as novas. No navegador, a 375px e a 1280px, nos dois temas, o axe (WCAG 2 A e AA e 2.1 A e AA) acusava `aria-required-children` nos filtros de oito opções abertos, com e sem resultado, e não acusa mais nenhuma violação; o foco do campo com prefixo, com e sem erro, tem um contorno só. As peças passam em `pnpm lint`, `pnpm lint:typed`, `pnpm format:check`, `pnpm typecheck`, `pnpm test` (sem os testes que exigem banco) e `pnpm dry`.
- **Catálogo ressincronizado**, com as URLs das dependências fixadas na `v0.29.1`, a partir do mesmo commit do Tasks da v0.29.0 (`4e35978a`): só mudam os três arquivos acima.
- **README, `AGENTS.md` (regra 6) e `docs/componentes.md`:** os comandos e o `components.json` apontam para a `v0.29.1`; o README também dizia que a peça copiada era a da v0.28.1.
- **`package.json`**: `version` 0.29.1.

## v0.29.0 · 2026-12-01

O `LineChart` aceita dia sem dado e não força largura em séries longas. Pedido do dono na aprovação do mockup da aba Insights do QG do Tasks (change `qg-insights`, decisão 1 da Validação visual, 01/12/2026). Nenhum token mudou e nenhuma prop foi criada ou removida.

- **Lacuna (`line-chart.tsx`; `docs/componentes.md` §LineChart).** `LineChartPonto.valor` passa a ser `number | null`. `null` é dia sem dado, nunca zero: a linha se interrompe ali, a fatia do eixo vira uma faixa em `--premium-bone` com tooltip "<rótulo>: sem dado", o eixo Y considera só os valores presentes e a descrição acessível termina com "Sem dado em 4/11, 5/11 e 9/11.". Quem lê `valor` como `number` ao copiar a peça nova passa a ver o erro de tipo.
- **Séries longas.** A largura mínima passa a ser `max(480, min(pontos, 12) × 56)`, então para de crescer em 672 px acima de 12 pontos, e os rótulos do eixo X são espaçados para caber pelo menos 46 px cada, com o primeiro e o último sempre visíveis. Todos os pontos mantêm o tooltip.
- **Compatibilidade.** Até 12 pontos e sem `null`, o HTML gerado é idêntico ao da v0.28.1 (conferido byte a byte de 1 a 12 pontos, em duas alturas).
- **Prova (no Tasks, `df7d8798` e `4e35978a`):** 21 testes do LineChart e do BarChart renderizados com `renderToStaticMarkup` (lacunas, rótulos do eixo X e região de rolagem focável só quando há rolagem) e a guarda do catálogo passam; `tsc` e `eslint` sem erro.
- **Rolagem acessível (`line-chart.tsx`, `bar-chart.tsx`; `docs/componentes.md`).** O contêiner com rolagem horizontal passa a ser `role="region"` focável (`tabIndex=0`) com `aria-label` da descrição do gráfico e anel de foco `--yellow-50`, só quando há rolagem (largura medida abaixo do mínimo, como a 375 px); sem rolagem não há parada de Tab. Corrige o axe `scrollable-region-focusable`. Nenhuma prop nova; sai `propsRegiaoRolavel` como export auxiliar das duas peças.
- **Catálogo ressincronizado**, com as URLs das dependências fixadas na `v0.29.0`.
- **README, `AGENTS.md` (regra 6) e `docs/componentes.md`:** os comandos e o `components.json` apontam para a `v0.29.0`.
- **`package.json`**: `version` 0.29.0.

## v0.28.1 · 2026-11-19

Duas correções na barra compacta da `FilterBar`, achadas ao aplicar a v0.28.0 no premium-leads. Nenhum token mudou e nenhuma prop foi criada ou removida.

- **Nome acessível dos gatilhos no painel do celular (`filter-bar-selecao.tsx`, `filter-bar-faixa.tsx`, `filter-bar-painel.tsx`; `docs/componentes.md` §FilterBar).** No painel, o gatilho mostra só o valor ("Todas", "Desativadas", "Qualquer valor"), mas o `aria-label` era só o rótulo do filtro ("Situação"), e o axe reprovava a regra `label-content-name-mismatch` (WCAG 2.5.3, "rótulo no nome") com o painel aberto. Agora o nome contém o texto à vista no computador e no celular: seleção única "Situação: Todas" ou "Situação: Desativadas"; várias escolhas "Origem: Todos" ou "Origem, 2 opções: Site, Evento"; faixa "Nota: Qualquer valor" ou "Nota: 10 a 80".
  - **Várias escolhas:** o contador ao lado do rótulo fica só no computador; no celular, o gatilho já lista as opções escolhidas, e o número junto delas entrava no texto à vista.
- **`buscaSempreAberta` só no computador (`filter-bar-busca.tsx`, `filter-bar.tsx`; `docs/componentes.md` §FilterBar, `docs/padroes-de-interacao.md`, `docs/ui-guidelines.md` §3.4).** Com a prop, a barra compacta perdia a lupa no celular: o campo ficava aberto na linha, sem resumo. Agora a prop vale a partir de 768px, onde o campo fica sempre aberto, com a lupa como ícone; no celular, a busca é sempre a lupa, que abre o campo na linha com um `X` que limpa e fecha, como sem a prop. A troca é só por CSS (`md:`), sem medir a tela. Sem a prop, nada muda.
- **Prova:** num worktree do premium-leads, as peças passam em `pnpm lint`, `pnpm lint:typed`, `pnpm format:check`, `pnpm typecheck` e `pnpm dry`, sem edição. Numa página de teste com seleção única, várias escolhas, faixa, busca e abas, o axe (WCAG 2 A e AA e 2.1 A e AA) não acusa violação a 375px e a 1280px, nos dois temas, sem valor e com valor, com o painel fechado e aberto e com a lista de cada filtro aberta; com `buscaSempreAberta`, o campo fica aberto a 1280px e a lupa aparece a 375px.
- **Catálogo ressincronizado**, com as URLs das dependências fixadas na `v0.28.1`: 77 peças, 103 arquivos.
- **README, `AGENTS.md` (regra 6) e `docs/componentes.md`:** os comandos e o `components.json` apontam para a `v0.28.1`.
- **`package.json`**: `version` 0.28.1.

## v0.28.0 · 2026-11-19

Três padrões novos, pedidos pelo dono na revisão das capturas do premium-leads (change `fundacao`, tarefas 4.4.1 a 4.4.3), a partir do mockup aprovado em 19/11/2026: a barra de filtros compacta no celular, a caixa de seleção com a matriz de permissões e o perfil do rodapé escuro quando aberto. Nenhum token mudou. Por decisão do dono (18/11/2026), o código mora na camada `ajustes/`, que antes recebia só o ajuste estrito: é comportamento que o Tasks ainda não tem, e entra na mesma pendência de levar ao Tasks.

- **Barra compacta no celular (`filter-bar`; `docs/componentes.md` §FilterBar, `docs/ui-guidelines.md` §3.4 e §10, `docs/padroes-de-interacao.md`).** Abaixo de 768px, a barra vira uma linha com o resumo (a aba escolhida e o texto da tela), a busca em lupa e o botão de filtros (`ListFilter`, 44px, com o número de filtros ativos, sem contar a busca). O botão desce um painel que empurra a lista, com as abas em cima ("Visão": segmentado até três, lista a partir de quatro) e os filtros embaixo, um por linha com o rótulo acima, "Limpar filtros" no cabeçalho do grupo e um botão no rodapé que fecha. `Esc` e o mesmo botão também fecham, com o foco de volta ao botão. Cada controle continua renderizado uma vez: no computador, os invólucros do painel ficam `display: contents`.
  - **Props novas da `FilterBar`:** `resumoCelular?: string` (ex.: "4 contas") e `rotuloFecharPainel?: string` (ex.: "Ver 2 contas"; padrão "Fechar").
  - **`ViewTabsPill`:** prop nova `compacta?: boolean`, que a `FilterBar` passa no painel; sem ela, nada muda.
  - **Busca:** no celular, aberta, ocupa a linha e sempre tem um `X` ("Fechar a busca" sem termo, que devolve o foco à lupa); o foco aparece no chip inteiro.
  - **Nomes acessíveis:** o gatilho de várias escolhas ganha `aria-label` ("Origem", ou "Origem: 2 opções") e o da faixa, o rótulo resumido; antes, o nome vinha do texto do botão.
  - **Arquivo novo:** `filter-bar-compacta.tsx` (resumo, botão, painel e "Limpar filtros" responsivo). `filtros-ativos.ts` ganha `contarFiltrosAtivos` e `resumoFaixa` (o `mostrarLimparFiltros` passa a usar a primeira, com o mesmo resultado).
  - **Computador:** a regra fica escrita: uma linha só, filtros com rolagem horizontal e abas na mesma linha, como no Tasks; a peça já fazia isso, e o layout não muda. A busca deixa de rolar junto com os filtros e fica fixa no começo da linha.
- **Peça nova `caixa-selecao` (`CaixaSelecao`; `docs/componentes.md` §CaixaSelecao e "Matriz de permissões", `docs/formularios.md`, `docs/ui-guidelines.md` §4.8).** `input type="checkbox"` real sob o desenho do sistema, nunca a caixa nativa com `accent-color`: caixa de 18px num alvo de 44px, marcada com fundo `--yellow` e visto `--brand-ink`, iguais nos dois temas (decisão do dono), desmarcada com borda `--premium-gray`, foco com contorno `--premium-ink` e halo `--yellow-50`, desabilitada a 50%. API: `checked`, `onCheckedChange`, `children?` (texto visível) e os atributos do `input`. O padrão da matriz de permissões: módulo × Leitura × Escrita, e marcar Escrita marca Leitura e a trava.
  - **Pendência registrada:** a caixa da lista de várias escolhas da `FilterBar` e do `MultiSelect` continua preta.
- **Perfil do rodapé escuro (`menu-acoes`; `docs/componentes.md` §MenuAcoes, `docs/ui-guidelines.md` §3.1 e §4.37).** Prop nova `fundoGatilho?: "claro" | "escuro"` (padrão `claro`, sem mudança). `escuro`: hover e aberto com `--c-sidebar-elevated` e texto `--brand-on-ink`, para o gatilho na barra lateral, que é escura nos dois temas. Antes, o gatilho aberto ficava com `--premium-bone`, branco no tema claro.
- **Prova:** num worktree do premium-leads, as peças alteradas e a nova passam em `eslint` (as duas configurações), `prettier --check`, `tsc --noEmit`, `vitest run` e `pnpm dry` do sistema, sem edição; a barra, a caixa e o gatilho foram conferidos no navegador a 375px e 1280px, nos dois temas.
- **Catálogo ressincronizado**, com as URLs das dependências fixadas na `v0.28.0`: 77 peças (74 do Tasks, 31 delas ajustadas, as novas `use-painel-ancorado` e `caixa-selecao` e a `premium-base`), 103 arquivos.
- **README e `docs/componentes.md`:** os comandos e o `components.json` apontam para a `v0.28.0`.
- **`package.json`**: `version` 0.28.0.

## v0.27.0 · 2026-11-18

As peças do catálogo passam, sem nenhuma edição depois de copiadas, nas verificações de um sistema criado pelo modelo Premium. Nenhum token mudou. Vem do premium-leads, o primeiro sistema do `premium-stack` a copiar as peças: `button`, `input`, `select`, `switch`, `confirm-dialog`, `slide-over`, `menu-acoes`, `campo-busca`, `filter-bar`, `empty-state`, `skeleton`, `badge`, `avatar`, `form-error-banner` e `toast`, com as dependências, reprovavam no `max-lines` (cinco arquivos), no `tsc` com `noUncheckedIndexedAccess` (24 erros) e no Prettier (31 arquivos). Decisão do dono: corrigir no catálogo, sem afrouxar regra no sistema.

- **Camada provisória.** `ajustes/` é uma solução temporária, decidida pelo dono: o destino é levar os ajustes ao Tasks e esvaziar a pasta. **Pendência aberta:** portar para o Tasks as 31 peças ajustadas, os arquivos novos e a peça `use-painel-ancorado`, ressincronizar e apagar o manifesto dos ajustes.
- **Ajustes estritos (`ajustes/`, `ajustes/catalogo-ajustes.json`, nova; README §"Padrão estrito dos sistemas", nova; `AGENTS.md` regra 9, nova).** 31 peças do Tasks reescritas aqui, com a mesma API, e publicadas no lugar dos arquivos do Tasks: `avatar`, `badge`, `busca-filtro-url`, `button`, `campo-busca`, `confirm-dialog`, `context-icon-button`, `date-picker`, `debounce`, `empty-state`, `filter-bar`, `filtros-ativos`, `filtros-persistencia`, `foco`, `form-error-banner`, `input`, `menu-acoes`, `menu-acoes-nav`, `motion`, `pilula`, `select`, `skeleton`, `slide-over`, `switch`, `toast`, `tooltip`, `use-busca-local`, `use-dialogo-foco`, `use-filtros-persistidos`, `views-salvas` e `views-salvas-menu`. O manifesto guarda o sha256 do arquivo do Tasks de que cada ajuste partiu, e a sincronização e a verificação param quando o Tasks muda um deles.
  - **Formatação:** Prettier com `printWidth` 100, `trailingComma: "all"` e `prettier-plugin-tailwindcss` (ordem das classes).
  - **Tipos estritos, sem `!` nem `any`:** `foco.ts` e `menu-acoes-nav.ts` tratam o índice fora da lista; `filtros-ativos.ts` ganha `chavesDaFaixa` (as duas chaves `<key>De` e `<key>Ate` como tupla), usada pela `FilterBar` e por `escritaDaFaixa`; `date-picker`, `menu-acoes` e `pilula` deixam de supor o índice presente.
  - **Arquivos divididos por responsabilidade (no máximo 350 linhas):** `filter-bar.tsx` (1.090 linhas) vira `filter-bar.tsx` (227), `filter-bar-config.ts` (tipos e regras das opções), `filter-bar-controle.tsx`, `filter-bar-busca.tsx`, `filter-bar-faixa.tsx`, `filter-bar-selecao.tsx` e `filter-bar-abas.tsx` (`ViewTabsPill`); `date-picker.tsx` (482) vira `date-picker.tsx` (304), `date-picker-datas.ts`, `date-picker-segmentos.tsx` e `date-picker-calendario.tsx`; `views-salvas-menu.tsx` (491) vira `views-salvas-menu.tsx` (291), `views-salvas-painel.tsx` e `views-salvas-item.tsx`; `select.tsx` (378) vira `select.tsx` (298) e `select-painel.tsx`; `pilula.tsx` (360) vira `pilula.tsx` (314) e `pilula-dropdown.tsx`. Os arquivos principais reexportam o que exportavam.
  - **Sem código clonado (`pnpm dry`):** a posição do painel em portal e o clique fora, repetidos no `Select` e no `DatePicker`, viram o hook `usePainelAncorado` (peça nova `use-painel-ancorado`, `src/lib/hooks/use-painel-ancorado.ts`, de que as duas passam a depender); o gatilho em pílula e o painel em portal dos filtros com menu da `FilterBar` viram `GatilhoFiltro` e `PainelFiltro` (`filter-bar-painel.tsx`), e o estado comum da seleção única e múltipla, o `useMenuOpcoes`; o atraso da cascata do `motion.ts` vira `atrasoCascata`. O `DatePicker` reconhece o segmento em foco pela marca `data-segmento-de` dos campos, em vez de ler os refs durante o render.
  - **Cor só por token:** `text-black` → `text-[var(--premium-black)]`, `bg-black/30` e `bg-black/40` (fundo do `ConfirmDialog` e do `SlideOver`) → `bg-[var(--premium-black)]/30` e `/40`, `bg-white` (botão do `Switch`) e `text-white` (pílula ligada) → `--brand-on-ink`, `border-white/10` e `hover:bg-white/10` (`Tooltip` e `Toast`) → `--brand-on-ink` a 10%. Os valores são os mesmos nos dois temas. Num sistema que zera a paleta do Tailwind, as classes antigas não geravam CSS.
- **`utils` fora das `registryDependencies` (`scripts/sincronizar-catalogo.mjs`).** As peças só usam o `cn` de `@/lib/utils`, que todo sistema tem; copiar uma peça não grava mais a `utils` do Tasks por cima do `utils.ts` do sistema. O `Avatar` calcula as iniciais dentro dele, em vez de importar o `getInitials`. A sincronização falha se uma peça importar de `@/lib/utils` outro nome. Pré-requisito novo no README: `src/lib/utils.ts` com `cn`. A peça `utils` continua no catálogo, para quem a quiser copiar.
- **Sincronização (`scripts/sincronizar-catalogo.mjs`).** Aceita nos ajustes uma peça nova (`nova: true`, com `tipo`), que o Tasks ainda não tem, e falha se o Tasks passar a ter uma peça com o mesmo nome. Lê `ajustes/catalogo-ajustes.json`, publica os arquivos ajustados no lugar dos do Tasks, deriva as dependências deles, grava o sha256 de cada um em `registry/origem.json` (`ajustes`) e confere, na sincronização e na verificação, que o Tasks não mudou os arquivos de partida. A verificação também acusa arquivo em `ajustes/` que nenhuma peça usa.
- **Prova:** num worktree do premium-leads, as 15 peças copiadas por `shadcn add` a partir deste catálogo (52 arquivos) passam em `pnpm lint`, `pnpm lint:typed`, `pnpm format:check`, `pnpm typecheck`, `pnpm test` e `pnpm dry`, sem edição.
- **Fora desta versão:** as outras peças do catálogo continuam byte a byte iguais ao Tasks e podem reprovar nessas verificações; o `pnpm crap` do premium-leads não passa com as peças, que chegam sem testes no sistema (a decisão sobre os testes é do dono); os ajustes ainda não voltaram para o Tasks.
- **Catálogo ressincronizado**, com as URLs das dependências fixadas na `v0.27.0`: 76 peças (74 do Tasks, 31 delas ajustadas, a nova `use-painel-ancorado` e a `premium-base`), 101 arquivos.
- **README:** os comandos e o `components.json` apontam para a `v0.27.0`.
- **`package.json`**: `version` 0.27.0.
## v0.26.0 · 2026-11-17

Um padrão novo: o menu de ações no cabeçalho do `SlideOver`, com a peça genérica `MenuAcoes`. Nenhum token mudou. Vem da change `almoxarifado-item-painel-layout` do Tasks, em que o painel do item do Almoxarifado ganhou o layout novo, aprovado pelo dono do produto.

- **Menu de ações no cabeçalho do `SlideOver` (`docs/ui-guidelines.md` §4.9, `docs/componentes.md` §SlideOver).** A prop opcional `menu` (`GrupoMenuAcoes[]`) põe um botão "⋯" ("Mais ações") **imediatamente à esquerda do "×"**, com as mesmas classes dele, para os dois formarem um par. Esc com o menu aberto fecha só o menu; o segundo Esc fecha o painel. Sem a prop, ou com grupos vazios, o cabeçalho é o mesmo de antes, e o `headerActions` não muda.
- **Peça nova `menu-acoes` (`MenuAcoes`, `docs/ui-guidelines.md` §4.37, nova; `docs/componentes.md` §MenuAcoes, nova).** Menu genérico, que serve também fora do `SlideOver` (por exemplo, o "⋯" de uma linha de lista):
  - grupos com rótulo opcional e divisória entre eles;
  - itens com ícone, item de perigo (`--danger`) e item desabilitado com o motivo na dica;
  - posição pelo `popover-pos`, alinhada à direita do gatilho e presa à tela;
  - teclado: setas, Home e End, *roving tabindex* que pula os desabilitados, Enter e Espaço;
  - fechar: Esc e clique fora fecham só o menu, e o foco volta ao gatilho;
  - itens de 40px e foco visível, só com tokens semânticos nos dois temas.
- **Peça nova `menu-acoes-nav`.** A navegação pura do menu (próximo item habilitado, Home e End, âncora à direita), testada em `node --test` no Tasks.
- **Pendência registrada:** os menus "⋯" próprios do Tasks (cartão de Quadros e Views salvas) ainda não usam o `MenuAcoes`, e a migração fica para depois. O gatilho do cabeçalho segue os 32px do "×". Levar os dois a 40px mudaria a altura de todos os cabeçalhos e fica para uma versão própria.
- **Catálogo ressincronizado do Tasks**, com as URLs das dependências fixadas na `v0.26.0`: 75 peças (74 do Tasks e a `premium-base`), com as duas peças novas e o `slide-over` alterado.
- **README:** os comandos e o `components.json` apontam para a `v0.26.0`.
- **`package.json`**: `version` 0.26.0.

## v0.25.0 · 2026-11-13

Dois recursos na `FilterBar`, quatro correções nas peças e nos tokens e a base fora das dependências do catálogo. Um valor de token mudou: `--premium-gray` no claro. Vem da change `catalogo-filterbar-faixa-busca-correcoes` do Tasks, com o retorno do Diagnóstico Premium, o primeiro sistema montado com o catálogo.

- **`--premium-gray` claro em `#6B6B6B` (`css/tokens.css`, `docs/tokens.md`, `docs/acessibilidade.md`, showroom).** O `#8A8A8A` dava 3,45:1 sobre `--premium-white` e cerca de 3,1:1 sobre `--premium-bone`. O valor novo dá 5,33:1 sobre o branco, 5,11:1 sobre o paper e 4,76:1 sobre o bone, e passa AA de texto. Continua distinto de `--premium-steel` (`#4A4A4A`). O escuro (`#b8b8b8`) não muda. Quem importa o pacote recebe o valor novo ao trocar a tag; o texto auxiliar fica um pouco mais escuro no tema claro.
- **Botão `danger` com o vermelho sólido (`docs/componentes.md`, `docs/ui-guidelines.md` §Botões, showroom).** Fundo `--alert-solid`, hover `--alert-solid-hover` e texto `--on-alert-solid`, iguais nos dois temas (5,63:1). Antes, o texto branco sobre `--danger` do escuro (`#e87a72`) dava 2,82:1. `--danger` continua sendo a cor de texto e de ícone de erro sobre superfície. Nenhum token novo: o trio já existia desde a v0.8.0.
- **ConfirmDialog: Enter respeita campo de várias linhas (`docs/componentes.md`, `docs/ui-guidelines.md` §4.10).** Num `Textarea` ou elemento editável, Enter quebra a linha e Ctrl+Enter (Cmd+Enter no macOS) confirma. Fora deles, Enter confirma como antes, e `Esc` cancela em qualquer foco. A regra é a peça nova `tecla-confirmacao`.
- **FilterBar: faixa numérica (`type: "faixa"`).** Dois campos, "De" e "Até", com `min` e `max` obrigatórios e `passo` opcional, gravados na URL como `<key>De` e `<key>Ate`, no desenho de pílula da barra com rótulo resumido ("Nota: 40 a 80"). Valor fora dos limites vai para o mais próximo e os invertidos são trocados. Conta para o "Limpar filtros", os filtros persistidos e as views salvas.
- **FilterBar: busca fora da URL (`aoBuscar` no filtro `search`).** O termo fica no estado do componente e chega à função com o mesmo atraso; não vai para a URL, para os filtros persistidos nem para as views salvas. Para busca com dado pessoal (nome, e-mail). O hook é a peça nova `use-busca-local`.
- **Sidebar sem `transition-all` (Tasks).** Os itens e subitens animam só cor, fundo e borda. O `css/patterns/sidebar.css` e o showroom já usavam propriedades nomeadas.
- **Catálogo: a `premium-base` saiu das `registryDependencies` (`scripts/sincronizar-catalogo.mjs`).** Copiar uma peça não traz mais a base. Quem usa o pacote importa os tokens e os padrões dele; quem não usa copia a base uma vez (`npx shadcn@latest add .../v0.25.0/public/r/premium-base.json`). O README lista os dois caminhos e os padrões de CSS de cada peça.
- **README: `@source` do Tailwind.** Quando o CSS de entrada não está numa pasta que contém as peças, o Tailwind v4 precisa de `@source` apontando para elas (por exemplo, `@source "../components";` num `src/app/globals.css`), senão as classes das peças não são geradas.
- **Catálogo ressincronizado do Tasks**, com as URLs das dependências fixadas na `v0.25.0`: 73 peças (72 do Tasks e a `premium-base`), com as duas peças novas.
- **E-mail com o cinza novo (`docs/email.md`, `docs/email-modelo.html`).** O `GRAY` dos modelos de e-mail passa de `#8A8A8A` a `#6B6B6B`, junto com o token. Ele sempre fica sobre fundo claro.
- **Migração de quem copiou peças na v0.24.0.** Cada peça trazia a `premium-base`, e quem já importava o pacote ficou com `src/styles/premium/` e os tokens duplicados. Escolha um caminho: apague `src/styles/premium/` e os imports dela, mantendo o pacote; ou mantenha a base copiada e tire o pacote e os imports dele. Não fique com os dois. Para atualizar as peças copiadas, troque a tag para `v0.25.0` e copie de novo com `--overwrite`.
- **`package.json`**: `version` 0.25.0.

## v0.24.0 · 2026-11-13

O catálogo de componentes copiáveis. Nenhum token nem CSS do pacote mudou.

- **Catálogo no formato de registry do shadcn (`registry.json`, `registry/`, `public/r/`; README §"Catálogo de componentes", nova).** 71 peças: 70 vindas do Tasks, byte a byte (os primitivos genéricos de `src/components/ui/`, a `FilterBar`, o `Fab`, o card de seção de configurações, os hooks e as funções de apoio), e a peça base `premium-base`, que grava em `src/styles/premium/` os tokens, o tema, a base, o motion e os padrões de `css/patterns/` que as peças usam. Um comando copia a peça com as dependências: `npx shadcn@latest add https://raw.githubusercontent.com/agenciapremium/premium-design/v0.24.0/public/r/<peca>.json`, ou `npx shadcn@latest add @premium/<peca>` com o namespace no `components.json`. As dependências entre peças são URLs fixadas na tag. Pré-requisitos: Next.js App Router com `src/`, Tailwind v4 e alias `@/*` para `src/*`. Ficam fora o shell e as peças de domínio do Tasks (Drive, `Lightbox`, editor rico, presença, `ErroRota`, `PageHeader`).
- **Card de seção de configurações (`docs/componentes.md` §"Copiar pelo catálogo", nova; `docs/ui-guidelines.md` §4.4, no lugar do cfg card).** `CardSecao` e `GradeCardsSecao` (`card-secao.tsx`), com a anatomia do card de configurações do Diagnóstico Premium e os tokens do Tasks: ícone num quadrado de 40px em `--premium-bone`, título de 17px, selo "Nova" opcional em `--brand-yellow`/`--brand-ink`, chevron, texto auxiliar de 14px em `--premium-steel` e selo de estado opcional; foco com outline `--premium-ink` e anel `--yellow-50`; grade de 1, 2 ou 3 colunas (768px e 1280px), com a mesma altura na linha.
- **FilterBar com persistência injetável (`docs/componentes.md` §FilterBar).** A gravação dos filtros por tela e as views salvas vêm do `FiltrosPersistenciaProvider`. Sem provedor, a barra filtra pela URL, mas não grava os filtros nem mostra o menu de views salvas. No Tasks, o provedor é ligado às actions de preferências e o comportamento não muda.
- **Regra nova (`AGENTS.md`, README):** sistema novo nunca reescreve componente do catálogo, copia pelo comando. Ajuste numa peça nasce no Tasks, a origem, e chega aqui pela sincronização.
- **Sincronia com o Tasks (`scripts/sincronizar-catalogo.mjs`).** `npm run catalogo:sincronizar` copia as peças do manifesto do Tasks (`src/components/ui/catalogo.json`), deriva pelos imports as `registryDependencies` e as `dependencies`, roda `shadcn build` e grava em `registry/origem.json` o commit do Tasks e o sha256 de cada arquivo. `npm run catalogo:verificar` não escreve nada e sai com código 1 quando o catálogo diverge do Tasks, listando os arquivos. Vem da change `catalogo-componentes-premium-design` do Tasks.
- **`package.json`**: `version` 0.24.0, scripts `catalogo:sincronizar` e `catalogo:verificar` e `shadcn` 4.23.0 como `devDependency`, só para o build do registry.

## v0.23.0 · 2026-10-29

Um padrão novo de domínio. Nenhum token nem CSS do pacote mudou.

- **Cartão de mídia com selos (`docs/ui-guidelines.md` §4.36, nova; `docs/componentes.md` §"Cartão de mídia com selos").** Item de mídia (foto, vídeo, arte) numa grade de miniaturas: o cartão inteiro é um botão, miniatura 4:3 com `object-fit: cover` sobre `--c-sunken`, descrição em duas linhas e metadados em `--c-muted`. Dois desenhos de selo: o **de mídia** (`+N` parecidas, duração com `Play`, `Image` na arte) em escuro translúcido fixo a 75% (`bg-black/75`, a mesma exceção do `Lightbox`, que garante AA sobre qualquer foto); o **de estado** (Oculto, Vetado, Aprovado) no par de status opaco do `Badge`, só para quem pode ver a decisão. Hover `--sh-md` + borda `--c-border-strong`, foco borda `--premium-ink` + halo `--yellow-50`, esqueleto 4:3, sem miniatura com o ícone do tipo e a extensão. Grade `repeat(auto-fill, minmax(176px, 1fr))` com gap 12px, duas colunas abaixo de 640px e "Carregar mais". Exemplo estático no showroom (seção Cards). Vem da change `acervo-tela-curadoria` do Tasks (tela do Acervo).
- **`package.json`**: `version` 0.23.0.

## v0.22.0 · 2026-10-28

Um padrão próprio reconhecido. Nenhum token nem CSS do pacote mudou.

- **FAB contextual por tela (`docs/ui-guidelines.md` §4.18.1, nova).** Variação do FAB para sistema sem criação global, em que toda criação pertence ao módulo da tela: cada tela monta o seu `Fab` (principal + secundárias da mesma tela) e os slide-overs de criação vivem nela. Anatomia, revelação, toque, teclado, arraste e RBAC continuam os do FAB; sem escrita no módulo ou sem criação na tela, não renderiza. Como o FAB já é a criação local, a zona de contexto da `FilterBar` nunca tem criação: ela guarda todas as ações da tela, só-ícone e lado a lado, e o `ContextIconButton` `destaque` marca a ação principal (Salvar, Abrir painel), por último; não há linha de ações com texto, e abas de seção por rota entram em pílula na zona de views (§3.4). Um sistema usa um modo só (global ou contextual). Registrado a pedido do dono do produto do Biolink Premium (change `saas-08-panel-screen-patterns`, 28/10/2026), que é o uso de referência. Também em `docs/componentes.md` (§Fab e "Padrões próprios reconhecidos"), `docs/padroes-de-interacao.md` §Layout global e `docs/index.md` §Como começar.
- **`package.json`**: `version` 0.22.0.
## v0.21.1 · 2026-10-20

Uma regra de comportamento documentada. Nenhum token nem CSS do pacote mudou.

- **Fechar pelo fundo no visualizador em tela cheia (`docs/ui-guidelines.md` §4.22).** Antes a seção dizia só "fecha por scrim". Agora explica que o fundo é marcado explicitamente (`{...FUNDO}`), porque o wrapper da mídia ocupa o palco, e que o clique só fecha quando começa e termina no fundo. O clique no arquivo, nos controles e os gestos que terminam fora (selecionar o nome, apertar no cartão) não fecham.
- No Tasks, a regra vem da change `preview-fechar-clique-fora`: o `Lightbox` e a tela cheia do portal nunca tinham fechado pelo fundo, embora as specs pedissem.
- **`package.json`**: `version` 0.21.1.

## v0.21.0 · 2026-10-20

Um padrão novo num componente. Nenhum token nem CSS do pacote mudou.

- **Origem por URL no visualizador em tela cheia (`docs/ui-guidelines.md` §4.22).** O `Lightbox` aceita URLs prontas por arquivo, além do contexto do proxy do Drive. Os usos com o contexto do Drive não mudam. Só nessa origem aparecem:
  - o PDF no palco, num `iframe` do mesmo domínio, e no celular o cartão;
  - as ações "Abrir em nova guia" e "Baixar" no cabeçalho;
  - o cartão sem preview, com ícone, nome, motivo e os dois botões.
  
  A seção registra por que o PDF precisa vir do mesmo domínio: o Vercel Blob serve tudo com `x-frame-options: DENY`.
- No Tasks, o padrão vem da change `materiais-apoio-preview` (preview dos arquivos da aba Materiais de apoio).
- **`package.json`**: `version` 0.21.0.

## v0.20.0 · 2026-10-20

Um padrão novo de impressão. Nenhum token nem CSS do pacote mudou.

- **Cabeçalho e rodapé corridos de PDF gerado no servidor (`docs/ui-guidelines.md` §4.28).** O documento impresso pelo Chromium no servidor pagina por margin boxes de `@page`:
  - a capa fica na primeira página, sem cabeçalho corrido;
  - da segunda página em diante, uma faixa preta com o eyebrow dourado, o título truncado e a logo branca;
  - em todas as páginas, um rodapé com a marca, o contexto e "Página X de N".
  
  A seção documenta a geometria (21mm/0/16mm, caixa da esquerda de largura fixa e sem `@top-center`), as cores em hex, o escape do texto em `content`, a fonte embutida e as regras de quebra.
- No Tasks, o padrão vem da change `ata-pdf-cabecalho-rodape-abrir` (PDF da ata de reunião).
- **`package.json`**: `version` 0.20.0.

## v0.19.0 · 2026-10-20

Duas props novas num componente. Nenhum token nem CSS do pacote mudou.

- **`recorteLocal` na `FilterBar` (`docs/componentes.md` §FilterBar).** Para a tela que recorta no navegador o que já carregou, e cujo servidor não lê os filtros: a barra escreve a URL pela History API nativa (`history.replaceState`, e `pushState` ao aplicar uma view), que o Next sincroniza com `useSearchParams` sem refazer a página. Vale para a mudança de filtro, a restauração do filtro salvo e a aplicação de view. `useSetParams` aceita `{ local: true }`. Sem a prop, nada muda: `router.replace`, como nas telas que filtram no servidor.
- **`paramsDeNavegacao` na `FilterBar` (`docs/componentes.md` §FilterBar; `docs/padroes-de-interacao.md`, Views salvas).** Parâmetros que dizem onde a tela está, e não o recorte, como o mês exibido: ficam fora da query da view salva e da detecção da view ativa, e seguem na URL ao aplicar uma view (aplicar em dezembro continua em dezembro). O link copiado leva só a query da view.
- No Tasks, as duas vêm da change `calendario-time-filtros` (filtros Tipo, Pessoa, Departamento, Agenda e Cliente no calendário do time, com `paramsDeNavegacao={["ano", "mes", "dia"]}`).
- **`package.json`**: `version` 0.19.0.

## v0.18.0 · 2026-10-17

Um componente novo e um helper exportado. Nenhum token nem CSS do pacote mudou.

- **Cartão de documento (`docs/ui-guidelines.md` §4.35, nova; `docs/componentes.md` §CartaoDocumento).** O documento de um layout (PDF, Word, PowerPoint, Excel e Google Slides, Docs e Sheets) vira peça visível no palco do portal do cliente e no lightbox da equipe: capa do Drive com o ícone do tipo como reserva, nome, selo do tipo (`Badge`) e tamanho, e as ações em links (Abrir, Baixar e, na equipe, Abrir no Drive). Ícone e cor por tipo só com tokens semânticos existentes (PDF `--danger`, Word e Docs `--info`, PowerPoint e Slides `--warning`, Excel e Sheets `--success`). Estados: foco com borda `--premium-ink` + halo `--yellow-50`, "Abrindo..." e "Preparando..." com `aria-busy` (sem spinner), sem ações antes da aprovação do cliente, aviso inline de exportação grande e erro em toast. Vem da change `portal-documentos-pdf-office` do Tasks.
- **Link com cara de botão (`docs/ui-guidelines.md` §4.1; `docs/componentes.md` §Button).** `buttonVariantClasses(variant, size)`, exportada de `button.tsx`, devolve as classes do `Button` para um `<a>`, sem copiar à mão.
- **Lightbox (`docs/ui-guidelines.md` §4.22; `docs/componentes.md` §Lightbox).** O documento no contexto da demanda abre no cartão de documento, no lugar de "Tipo de arquivo não suportado para preview.".
- **`package.json`**: `version` 0.18.0.

## v0.17.0 · 2026-10-17

Uma prop nova num componente. Nenhum token nem CSS do pacote mudou.

- **Selo no `PessoasPicker` (`docs/componentes.md` §PessoasPicker).** `PessoaOption` ganha `selo?`, um nó opcional exibido ao lado do nome, na lista do popover e no badge da pessoa escolhida, para marcar a pessoa com um primitivo que já existe. No Tasks, o `Badge variant="violet"` "IA" identifica o Colaborador IA (change `colaborador-ia`) nos seletores de responsável e de equipe. O selo não entra na busca.
- **`package.json`**: `version` 0.17.0.

## v0.16.0 · 2026-10-17

Uma prop nova num componente. Nenhum token nem CSS do pacote mudou.

- **Marco vertical no `BarChart` (`docs/componentes.md` §BarChart).** Prop opcional `marco: { antesDe, rotulo }`: linha tracejada em `--premium-steel` entre a categoria `antesDe - 1` e a `antesDe`, com o rótulo no topo, para marcar um acontecimento na série (no Tasks, "preferências adotadas" no gráfico de ajustes por mês do QG do Cliente, change `ajustes-analise-cliente`). O marco é decorativo (`aria-hidden`); quem chama menciona o marco na `descricao`, que é o texto alternativo do gráfico. Sem token novo: reaproveita a cor de texto secundário.
- **`package.json`**: `version` 0.16.0.

## v0.15.2 · 2026-09-24

Correção de uma regra de posicionamento. Nenhum token nem CSS do pacote mudou.

- **Popover colado ao gatilho (`docs/ui-guidelines.md`, posicionamento do DatePicker; `docs/componentes.md`, convenções).** O `popoverPos` posicionava o painel pelo topo calculado com a altura **estimada**: aberto acima, uma lista curta (3 opções num multi-select com estimativa de 360px) ficava cerca de 200px acima do campo; aberto abaixo perto da base da janela, o clamp final empurrava o painel para cima. A regra passa a ser: o painel encosta no gatilho a 6px (abrindo acima, ancorado por `bottom`); o flip continua decidido pela estimativa; sem espaço, o painel ganha `maxHeight` com o espaço disponível (mín. 120px) e rola por dentro em vez de ser deslocado; com espaço de sobra vale o `max-h-*` do próprio painel. Corrigido no Tasks no mesmo dia (change `popover-colado-ao-gatilho`), com teste do helper.
- **`package.json`**: `version` 0.15.2.

## v0.15.1 · 2026-09-24

Regra de uso do slide-over explicitada. Nenhum token nem CSS do pacote mudou.

- **Rodapé do slide-over pelo tipo de salvamento (`docs/ui-guidelines.md` §4.9).** Salvamento explícito: Cancelar + a ação. Edição com auto-save: Fechar + Concluir, os dois fechando, e o painel de edição nunca abre sem rodapé nem com "Fechar" solto no corpo. Sucesso sem nada a descartar: só Concluir. A regra já existia em linhas gerais; uma auditoria do Tasks (24/09/2026) achou 12 painéis fora dela, a maioria copiada do mesmo cadastro antigo (grupos de clientes, categorias, portadores, fornecedores, QA), corrigidos no Tasks no mesmo dia, com um teste que barra o erro.
- **Ação de seção no corpo (§4.9).** Botão que age na hora sobre um bloco independente ("Enviar foto", "Alterar senha", "Emitir agora", "Adicionar item", "Cancelar contrato") fica no corpo; o rodapé é do formulário principal. Ação de negócio não ocupa o lugar do "Fechar".
- **Formulário não mora em modal feito à mão (§4.9).** Criar ou editar com vários campos, wizard incluído, usa o `SlideOver`. Overlay próprio de onde um slide-over abre entra na pilha de overlays e só trata `Esc` e foco no topo.
- **`package.json`**: `version` 0.15.1.

## v0.15.0 · 2026-09-21

Uma regra nova no painel de cards flutuantes e a documentação das variantes white-label do Premium Assets. Nenhum token nem CSS do pacote mudou.

- **Ação do topo do painel só com ícone (`docs/padroes-de-interacao.md` §"Painel de cards flutuantes", `docs/componentes.md` §Pilula e §PainelCards, `docs/ui-guidelines.md` §3.4).** As ações no topo do painel (na central de notificações, "Marcar todas como lidas") passam a ser pílulas redondas de 40px **só com ícone** (`Pilula soIcone`), com o nome no `aria-label` e na dica. Com rótulo escrito, a linha quebrava no celular e a ação caía para baixo da pílula de seleção, longe do X; só com ícone ela fica ao lado do X em qualquer largura. O showroom segue a regra e deixa de quebrar a linha do topo abaixo de 768px. Pedido na validação do Pacote O do Premium Assets (21/09/2026); no Tasks, a pílula "Marcar todas como lidas" da central do sino passa a usar a variante.
- **Variantes white-label (`docs/componentes.md` §ErroRota e §BotaoLido).** `ErroRota` ganha `portal` (identidade do cliente pela camada de tokens do portal, sem a marca da agência, com o contato de atendimento) e `neutra` (sem marca alguma, para link público e falha do layout raiz em endereço de portal). No portal, o `BotaoLido` e a borda de chegada usam o acento do cliente (`--portal-accent`/`--portal-on-accent`) no lugar do amarelo. Sem token novo.
- **Busca em pílula do cabeçalho do portal** entra na tabela "Padrões próprios reconhecidos" de `docs/componentes.md`, com um só controle de limpar.
- **`docs/index.md`** deixa de chamar o DS de "Premium Demands System": ele serve o Premium Tasks e o Premium Assets.
- **`package.json`**: o `version` passa a acompanhar a tag (estava em `0.4.0` desde a v0.4.0).

## v0.14.0 · 2026-09-19

Uma regra de layout nova. Nenhum token nem CSS do pacote mudou.

- **Conteúdo com 100% da largura (`docs/ui-guidelines.md` §3.5, nova).** O conteúdo do shell ocupa a largura toda ao lado da sidebar: o `main` não tem `max-width` nem contêiner centralizado, e grade de cards e de widgets divide a sobra entre os itens (`auto-fill` com `minmax` ou `flex: 1 1 <base>`) em vez de deixar faixa vazia à direita. Largura fixa só em overlay e em controle de tamanho próprio. Ficam as duas exceções que já existiam, ambas de leitura: a medida do texto corrido (no Tasks, `max-w-[66ch]`) e o teto de 360px da coluna do kanban (§4.6). Fora do shell (login, portal do cliente, e-mail) a página pode centralizar. A regra entra também no Do/Don't (§11), no checklist de PR (§12, item 14), em `docs/padroes-de-interacao.md` §Layout global e na tabela de layout de `docs/tokens.md`.
- **`docs/showroom.html` segue a regra.** Sai o `max-width:1180px` do conteúdo (em 1920px sobravam 490px vazios à direita); stat cards e cards de painel crescem para dividir a linha; as colunas do kanban passam a ser elásticas entre 280 e 360px, como na §4.6; os gráficos de barras e de linha são redesenhados na largura do contêiner, com altura fixa e rolagem abaixo do mínimo legível, como o `ResizeObserver` da implementação React.

## v0.13.0 · 2026-09-19

Uma regra de shell nova, a logo oficial dentro do pacote e o showroom alinhado ao shell do Tasks. Nenhum token nem CSS do pacote mudou.

- **Logo oficial em `brand/` (novo).** Os dez arquivos de `public/brand/` do Tasks, idênticos: logo horizontal e vertical em branco e preto (WebP), a horizontal branca em PNG para e-mail, o ícone e os favicons. O `package.json` passa a publicar a pasta e a exportá-la em `@agenciapremium/premium-design/brand/*`. `docs/index.md` ganha a seção "Logo" (arquivo, pixels, onde cada um é usado no Tasks, e as regras: só a altura é fixa, branca sobre escuro e preta sobre claro, nunca recriar com o `lucide:trophy`) e o símbolo da marca deixa de ser descrito como o ícone do lucide. O showroom troca o troféu do lucide com o texto "PREMIUM / DESIGN SYSTEM" pela logo horizontal branca de 36px, como a sidebar do Tasks, e passa a usar o favicon da marca.
- **Faixa da logo com a altura da topbar (`docs/ui-guidelines.md` §2.5, §3, §3.1 e §3.2).** A faixa da logo, no topo da sidebar, tem a mesma altura da topbar: 88px, e 64px abaixo de 768px, no drawer. A logo fica centralizada na vertical, na linha do título da tela, e a lista de navegação começa na altura da borda inferior da topbar. Não há divisória na sidebar: o alinhamento vem só da altura. A sidebar passa a ser descrita em três partes (logo, lista que rola, rodapé com o usuário) e a topbar deixa de listar o avatar. `docs/tokens.md` troca o "Topbar 68px" pela medida real (`min-h-[88px]`; 64px abaixo de 768px) e ganha a linha da faixa da logo; os diagramas de `docs/ui-guidelines.md` §3 e `docs/padroes-de-interacao.md` §Layout global ganham a faixa da logo e o usuário no rodapé; o menu de conta passa a ter os quatro itens do Tasks. No Tasks a faixa hoje termina em 82px (22px de respiro + logo de 36px + 18px + 6px de gap), 6px antes da borda da topbar: para seguir a regra, a `sidebar.tsx` troca `py-[22px]` e `pb-[18px]` do topo por uma faixa de 88px com a logo centralizada.
- **`docs/showroom.html`: topbar de 88px e faixa da logo na mesma altura.** A topbar sai de 68px para `min-height` 88px (64px abaixo de 768px) e a faixa da logo usa a mesma medida, uma variável só para as duas; o clique no menu para a seção 16px abaixo da topbar nas duas larguras.
- **`docs/showroom.html`: menu lateral fixo, como no dashboard.** O menu era `sticky` dentro de um `body` com `height:100%` e, passada a primeira tela, subia junto com a página. Agora é `position:fixed`, rola por conta própria e só o conteúdo rola. O clique leva a página até a seção com rolagem suave (salto direto sob `prefers-reduced-motion`); o item ativo acompanha a rolagem, recebe `aria-current` e continua à vista dentro da lista. Abaixo de 768px o menu vira gaveta, como em `docs/padroes-de-interacao.md` §Responsividade: botão de menu na topbar, scrim, `Esc`, foco que entra no item ativo e volta ao botão. Em 390px a página deixa de abrir rolagem horizontal.
- **Usuário no rodapé do menu lateral, como no Tasks.** O avatar sai da topbar e vai para o rodapé fixo da sidebar, com nome e papel; o clique abre para cima o menu de conta (Minha conta, Trocar de senha, Atalhos de teclado, Sair), escuro nos dois temas. A sidebar passa a ter três partes: logo e usuário sempre à vista, só a lista do meio rola. O botão de menu da topbar continua existindo só abaixo de 768px, que é onde a sidebar vira gaveta. `docs/componentes.md` acerta a linha da `topbar.tsx`, que ainda listava o avatar, e ganha a linha do `account-menu.tsx`.
- **Travessões fora do texto do showroom**, pela regra de `docs/ui-guidelines.md` §8: `·` separando itens, dois-pontos ou vírgula nas pausas, parênteses no aposto e `aria-label` reescrito ("Ordenar por prazo em ordem crescente"). Intervalos com meia-risca viram "a" ("13 a 14px", "02 jun a 03 jun").

## v0.12.0 — 2026-09-19

Regras de shell, navegação e edição, e um padrão de CSS novo. Nenhum token de cor mudou de valor. Também vindas do Tasks (05/09 a 18/09/2026).

- **Editor rico: uma experiência, dois motores (`docs/componentes.md`, `docs/ui-guidelines.md` §4.8) e `css/patterns/blocknote.css` (novo)** — quando o sistema tem dois editores (Markdown e blocos), barra, atalhos, moldura, colagem limpa, menção `@` e trecho de Drive são os mesmos, e comando novo entra nos dois. O padrão novo liga o tema do BlockNote (`--bn-colors-*`) aos tokens, com um bloco só para os dois temas, e alinha a tipografia dos blocos à do modo de leitura. `drive-link.css` passa a valer também dentro de `.bn-editor`. Regra geral nova em `docs/ui-guidelines.md` §2.7: biblioteca de terceiro com tema próprio é mapeada **uma vez** para os tokens, com `var(--token)`, nunca hex.
- **Atalhos de teclado (`docs/padroes-de-interacao.md`, `docs/ui-guidelines.md` §5.6)** — registro único resolvido por um só `keydown`; sequências de duas teclas com até 800ms entre elas (`c` cria, `g` navega, `t` abre a gaveta de ferramentas); painel `?`; nada dispara com o foco onde se digita nem com diálogo aberto; a permissão é a mesma da interface; atalho sem dica visível não existe.
- **Ajuda contextual da tela (`docs/ui-guidelines.md` §5.6.1, novo)** — "?" ao lado do título abre um texto de uma a três frases por rota, com link para a documentação e o painel de atalhos; e o card "Primeiros passos" para quem entrou há menos de 14 dias, sem balão algum sobre a interface.
- **Shell responsivo (`docs/padroes-de-interacao.md` §Responsividade, `docs/ui-guidelines.md` §2.5)** — abaixo de 768px o menu lateral vira gaveta por cima do conteúdo (sempre com os 248px), o respiro do `main` cai para 16px e a topbar para 64px; abaixo de 640px o breadcrumb da topbar some.
- **Minha conta** — tudo o que é da pessoa (foto, dados, senha, notificações, preferências) vive numa tela só, em seções ancoráveis.
- **`DatePicker` é o único controle de data (`docs/formularios.md`)** — o `<input type="date">` nativo não é usado; no Tasks, lint o barra. A troca é um para um, com o mesmo valor `aaaa-mm-dd`.
- **Fonte servida pelo próprio app (`docs/tokens.md`, `docs/ui-guidelines.md` §2.1)** — nenhuma requisição ao Google em tempo de execução. `css/base.css` e `css/theme.css` passam a usar `var(--font-ubuntu, "Ubuntu")`: o sistema que carrega a fonte por `next/font` declara a variável (o nome de família que ele gera não casa com o literal `"Ubuntu"`); o que carrega por `@font-face` ou `<link>` não muda nada. Componente usa `font-sans` ou `var(--font-ubuntu)`, nunca o literal sozinho.
- **Demandas (`docs/ui-guidelines.md` §4.6 e §4.13)** — chip de tempo da etapa ("gasto / previsto") com as faixas do `Badge`, SLA restante em horas úteis com vocabulário fechado, comentários resolvidos (selo, seção recolhida, contagem do que está em aberto) e badge de comentários não vistos no card.
- **Checklist de PR de UI (`docs/ui-guidelines.md` §12)** — suíte de fumaça verde, no sistema que tem uma.

Implementado primeiro no Tasks (changes `editor-rico-convergencia`, `atalhos-teclado-e-ajuda`, `app-shell-responsivo`, `shell-tipografia-e-navegacao`, `minha-conta-e-configuracoes-secoes`, `demandas-tempo-sla-no-card`, `demandas-comentarios-novidades-resolucao` e `testes-e2e-smoke-visual`).

## v0.11.0 — 2026-09-19

Componentes novos e um padrão de CSS novo. Nenhum token mudou de valor. Tudo já vivia no Tasks desde a onda de 05/09/2026 e ainda não tinha subido para cá.

- **Dica contextual (`Tooltip`) e `css/patterns/tooltip.css` (novo)** — a dica passa a ser o **único** mecanismo de dica da interface. O `title` nativo não aparece no foco por teclado nem no toque, ignora o tema e cada navegador o desenha de um jeito; no Tasks ele é barrado por lint em elemento do DOM (ficam `iframe`, `abbr`, `svg`/`<title>` e os e-mails, onde é nome acessível e não dica). A dica aparece no hover com 300 ms de atraso e no foco por teclado na hora; um contêiner com `data-tooltip-group` zera o atraso entre ícones vizinhos (a custom property registrada `--tt-delay` mora no padrão novo); o balão se liga ao gatilho por `aria-describedby`; texto cortado só ganha dica quando não cabe (`useTruncado`). `docs/ui-guidelines.md` §4.34 (novo) e `docs/componentes.md` §Tooltip. `ContextIconButton`, `Switch` e `Avatar` deixam o `title`; o checklist de acessibilidade (`docs/ui-guidelines.md` §7) ganha a linha correspondente.
- **Gestão de foco em overlays (`useDialogoFoco`)** — fecha as duas pendências conhecidas de `docs/acessibilidade.md` (o `SlideOver` não levava o foco ao painel nem o devolvia, e nenhum overlay prendia o `Tab`). Todo overlay modal faz o foco **entrar** (primeiro campo, ou o título em painel de leitura e em viewport estreita, para não abrir o teclado virtual), **ficar** (`Tab` cicla no overlay do topo da pilha) e **voltar** ao gatilho, com `inert` no resto da página como reforço. Overlay com `aria-modal` sem o hook passa a ser defeito de revisão; nome acessível por `aria-labelledby` no título, nunca `aria-label` junto.
- **Skeleton e ErroRota (novos)** — blocos de carregamento `SkeletonLinha`, `SkeletonCard`, `SkeletonTabela` e `SkeletonKanban` (`aria-hidden`, pulso só sob `motion-safe`) e uma tela única de erro de rota: "Algo deu errado", "Tentar de novo", "Voltar para o início" e a referência do erro, **nunca** a mensagem da exceção em produção. Spinner de página inteira passa a ser proibido; "página não encontrada" segue a anatomia do estado vazio com o título em `h1`. `docs/padroes-de-interacao.md` §"Estados de carregamento" e §"Erros de rota".
- **Views salvas (`docs/ui-guidelines.md` §4.32, novo)** — o recorte da tela (filtros, visão e ordenação) vira uma view nomeada no menu da zona de contexto da `FilterBar`: aplicar, definir como padrão, renomear, copiar link e excluir com "Desfazer". Até 10 por tela; a view padrão abre a tela quando a URL não traz filtros.
- **Grupo por prazo (`docs/ui-guidelines.md` §4.33, novo)** — cabeçalho de seção agrupada por urgência (Em atraso, Hoje, Esta semana...), com os tons `neutro`, `atencao` e `critico` por token; a cor acompanha o rótulo, nunca o substitui.

Implementado primeiro no Tasks (changes `overlays-gestao-de-foco`, `tooltip-no-lugar-de-title`, `rotas-erro-e-carregamento`, `views-salvas-nomeadas` e `dashboard-meu-dia`).

## v0.10.1 — 2026-09-19

Só documentação — nenhum valor de token mudou.

- **`docs/padroes-de-interacao.md` §"Alerta fixo" e §"Painel de cards flutuantes"** — a cópia dos docs no Tasks tinha detalhado os dois padrões em outro lugar (`ui-guidelines.md` §4.35 a §4.37, que não existem aqui). Os detalhes voltam para as seções canônicas, e a cópia do Tasks passa a seguir esta estrutura. Alerta fixo: 320px de largura, a 16px da sidebar e a 20px da base; ícone de 18px num quadrado de 36px; `--sh-md`; ciclo do piscar de 1,1s; anel de foco `0 0 0 3px var(--yellow)` no card e no contador; estado vazio sem desenho, com a região `aria-live` montada. Painel: folga de 20px em volta da lista (clicar nela não fecha), rótulo de dia em 10px/700 caixa alta, pesos do título do card (700 não lido, 500 lido), mensagem e data em `--premium-gray` (o `--premium-silver` não passa AA no escuro), foco pintado por `:has(a:focus-visible)`, 900ms de verde antes de recolher e 55ms entre os botões no "Marcar todas".
- **Correção**: o quadrado do ícone do alerta fixo é `--on-alert-solid` a **15%**, como na implementação de referência (o texto dizia 16%).
- **Painel de cards: esqueleto só quando não há nada em memória** — trocar de recorte mostra na hora a última lista daquele recorte (ou, na primeira vez, os itens já em memória que caem nele, que o servidor só completa) e remonta a lista em cascata, em vez de piscar esqueleto. Ajuste pedido no Tasks depois da v0.10.0.
- **`docs/componentes.md`** — seção `NotificacaoCard` (o card das três superfícies de notificação, com variantes `flutuante` e `pagina` e os estados em card) e as props que faltavam em `PainelCards`, `BotaoLido` (`dica`, `rotuloLido`, `icone`) e `PilulaSelect` (`rotulo` como prefixo do nome do gatilho, `Esc` que não fecha o overlay hospedeiro).
- **README** — a lista de padrões opt-in ganha `pilha-rolagem.css` e `pilula.css`, publicados na v0.10.0 sem entrar nela.

Implementado primeiro no Tasks (change `central-notificacoes-cards`).

## v0.10.0 — 2026-09-18

Padrões novos e duas curvas de movimento. Nenhum token existente mudou de valor.

- **Tokens `--ease-mola` e `--ease-sai` (novos, `css/tokens.css`)** — `cubic-bezier(.3,1.35,.5,1)` e `cubic-bezier(.4,0,1,1)`, iguais nos dois temas. Exceção documentada à curva única: a mola dá um rebote curto só nas **entradas** do painel de cards flutuantes e no pulso do botão de lido; a saída acelera e é sempre mais curta. Fora desses padrões, continua valendo `--ease`.
- **`docs/padroes-de-interacao.md` §"Painel de cards flutuantes" (novo)** — lista aberta de propósito para ler e triar (primeiro uso: central de notificações do Tasks, na topbar e no portal do cliente) vira diálogo modal **sem moldura**: topo com pílula de seleção, pílulas de ação e o X exatamente sobre o gatilho; cards soltos agrupados por dia com rótulo em pílula; base com "Ver todas". Abre em cascata a partir do gatilho e fecha de baixo para cima em até 260ms; só opacidade sob movimento reduzido. Tabela completa das variantes em `docs/motion.md`.
- **Botão de lido (novo; `docs/componentes.md`, `css/motion.css`)** — só ícone (`CheckCheck`): **amarelo** da marca (igual nos dois temas) enquanto não lido, **verde** tonal (`--success-bg`/`--success`, sem foco) depois. A troca pulsa, solta uma onda verde e desenha o ícone (`.lido-vira`, keyframes `lidoPop`, `lidoOnda`, `lidoTraco`). Item que chega com o painel aberto ganha a borda amarela por um instante (`.flash-borda`).
- **Pílula de ação e de seleção (`docs/ui-guidelines.md` §3.4, `css/patterns/pilula.css`)** — o desenho do chip de filtro fora da barra, com uma fonte única de classes para os dois usos; variante flutuante (alvo de 40px, `--sh-md`) e pílula de ação que some com fade sem deslocar os vizinhos. Dentro de diálogo modal, o menu da pílula de seleção abre dentro do diálogo.
- **Pílula de seleção de largura fixa e esqueleto só na primeira carga** — ajustes pedidos depois da primeira publicação no Tasks: a pílula de seleção mantém a largura entre opções (rótulo curto na pílula, nome completo no menu) e o painel reaberto mostra a última lista na hora, atualizando em silêncio, em vez de piscar esqueleto.
- **`css/patterns/pilha-rolagem.css` (novo)** — a rolagem sem barra com degradê por máscara (`data-mais`) que o "Alerta fixo" usava sai do componente e vira padrão compartilhado com o painel de cards.
- **`docs/componentes.md` §ConfirmDialog** — passa a abrir em portal no `body`, montado só ao abrir: fica por cima de qualquer overlay já aberto e fora do `inert` que ele aplicou à página.
- **`docs/showroom.html`** — seção "Painel de cards & botão de lido" com a troca amarelo → verde ao vivo; curvas novas nos tokens do showroom.

Implementado primeiro no Tasks (change `central-notificacoes-cards`).

## v0.9.0 — 2026-09-18

Regra nova e CSS base novo. Nenhum token mudou de valor.

- **`css/base.css`: o "x" nativo do campo de busca sai** — Chrome e Safari desenham um "x" de limpar em todo `input[type="search"]` (o Firefox não desenha nenhum), que se somava ao `X` do sistema: dois controles para a mesma coisa, diferentes em cada navegador. A regra base esconde `::-webkit-search-cancel-button` e as decorações nativas. O campo continua `type="search"`: teclado "Buscar" no celular, `Esc` limpa, papel `searchbox`.
- **`docs/componentes.md` §"Campo de busca" (novo)** — primitivo `CampoBusca` para busca solta na tela, fora da barra de filtros: lupa, campo e um `X` "Limpar busca" (só com texto, alvo 28×28px, foco volta ao campo). A regra: **um controle de limpar por campo, sempre o do sistema**; campo de busca novo usa o `CampoBusca` ou o chip do `FilterBar`. A busca da árvore de Docs deixa a tabela "Padrões próprios reconhecidos", porque passa a usar o primitivo. O checklist de PR de UI (`docs/ui-guidelines.md` §12) ganha a linha correspondente.
- **`docs/componentes.md` §FilterBar e `docs/padroes-de-interacao.md` §"Barra de ações da tela"** — o botão amarelo **Limpar filtros** só aparece com algum filtro ativo além da busca (só com a busca, o `X` dela basta, e a barra deixava três "x" lado a lado) e troca o ícone `X` pelo funil com x (`FunnelX`), para não se ler como mais um limpar de campo. O `X` da busca colapsável ganha alvo de 24×24px. Implementado primeiro no Tasks (change `busca-um-x-por-campo`).

## v0.8.1 — 2026-09-18

Só documentação — nenhum valor de token mudou.

- **`docs/padroes-de-interacao.md` §"Alerta fixo"** — o ícone do **contador** também pisca, aberto ou minimizado, enquanto houver alerta pendente (pedido de quem usa o primeiro caso, o novo ajuste na peça no Tasks). Minimizar deixa de ser a pausa do piscar; a pausa passa a ser resolver o aviso, e `prefers-reduced-motion` continua parando tudo.

## v0.8.0 — 2026-09-18

- **Tokens `--alert-solid`, `--alert-solid-hover` e `--on-alert-solid` (novos)** — vermelho sólido **igual nos dois temas** (`#C0322B` / `#A82A24` / `#FFFFFF`, 5,6:1), com os utilitários Tailwind `bg-alert-solid`, `hover:bg-alert-solid-hover` e `text-on-alert-solid`. Existe porque o `--danger` do escuro (`#E87A72`) é tom de texto e perde a urgência como fundo. Regra: `--alert-solid` é fundo; vermelho como texto sobre superfície continua `--danger`. Nenhum token existente mudou de valor.
- **`docs/padroes-de-interacao.md` §"Alerta fixo" (novo)** — aviso que fica na tela até a pessoa abrir o item: card enxuto (ícone piscando, título, etiqueta do papel, card inteiro clicável, sem botão de fechar), pilha no canto inferior esquerdo com contador fixo que minimiza, rolagem sem barra aparente com degradê, minimizar como pausa do piscar (WCAG 2.2.2). Linha nova na tabela "Feedback — qual camada usar". Implementado primeiro no Tasks (novo ajuste na peça).

## v0.7.0 — 2026-09-14

Só documentação — nenhum valor de token mudou.

- **`docs/padroes-de-interacao.md` §"Gaveta de ferramentas e cartão de ferramenta" (novo)** — utilitário de apoio (conta, conversão, contagem) não vira tela no menu: vira card numa gaveta lateral **não modal** que abre de qualquer lugar (botão "Ferramentas" na topbar ou `t` `f`), convive com o slide-over por cima e continua montada quando fechada para preservar o que a pessoa digitou. O **cartão de ferramenta** é composição sobre `Card` (alça de arrastar, recolher, menu com mover e ocultar), sem token novo; a personalização (ordem, recolhido, oculto) é da pessoa e o catálogo é declarativo, para ferramenta nova não tocar na gaveta. Tabela de atalhos ganha o prefixo `t`.

## v0.6.0 — 2026-09-03

Só documentação — nenhum valor de token mudou.

- **`docs/ui-guidelines.md` §11 (voz e tom)** — o travessão (`—`) sai do texto que o usuário lê. Ele estava sendo usado para duas intenções diferentes (separar itens e marcar pausa), e um símbolo só para as duas achata a leitura. A regra: **ponto médio** (`·`) para separar itens; **dois-pontos** quando a segunda metade explica a primeira, **vírgula** no resto; **parênteses** para aposto que já contém vírgulas. Em `aria-label`/`title`, **reescrever a frase** em vez de trocar o símbolo — leitores de tela anunciam `·` de forma inconsistente. Uma exceção: o `—` sozinho como marcador de valor ausente numa célula ("Prazo: —"), que não é pontuação e permanece. No Tasks a regra é sustentada por lint (`no-restricted-syntax`), que não alcança comentário de código.

## v0.5.0 — 2026-09-03

Só documentação — **nenhum valor de token mudou**, então consumir esta versão não altera pixel de app existente.

- **`docs/padroes-de-interacao.md` §"Seletor de pessoas"** — nova opção **grupo revelado por busca** (`revelarSoComBusca`): o grupo só é desenhado quando há termo digitado, com uma dica no lugar dele. Existe para o caso em que a lista curta é o comum e a longa é exceção — o seletor de responsáveis do ajuste abria com a agência inteira e enterrava a equipe do projeto. Duas regras acompanham o padrão, e são o que o torna seguro: **quem já está selecionado continua visível** mesmo sem busca (em hosts que usam o painel inline, sem badges, a lista é a única superfície da seleção — um selecionado escondido fica impossível de desmarcar), e o **estado vazio orienta a digitar** em vez de afirmar que não há ninguém.

## v0.4.0 — 2026-08-25

- **`Switch` (novo primitivo)** — interruptor liga/desliga do catálogo: `button role="switch"` com trilho e polegar, nunca `<input type="checkbox">` com `accent-color`. Documentado em `docs/componentes.md` e na tabela "Escolha do campo" de `docs/formularios.md`, com a regra que faltava: quando a mudança precisa ser entendida antes, o switch **não vira sozinho** — o consumidor confirma primeiro. Já existiam duas implementações divergentes espalhadas pelo Tasks (uma com trilho, duas com checkbox nativo); esta é a canônica.

## v0.3.0 — 2026-08-22

Diretivas que já valiam no Tasks e não estavam escritas em lugar nenhum. Só documentação — **nenhum valor de token mudou**, então consumir esta versão não altera pixel de app existente.

- **`docs/email.md` (novo)** — e-mail transacional, a superfície de marca que não roda dentro do app. As quatro regras invariantes (hex literal, logo PNG por URL absoluta, `display:block`+`margin:0 auto` para centralizar, recuo por tabela interna de 520px), o esqueleto canônico com todas as medidas, os cinco tons da pílula de contexto e o checklist de envio. Cada regra existe porque um e-mail chegou quebrado a um cliente real.
- **`docs/email-modelo.html` (novo)** — modelo canônico em HTML standalone, para aprovar layout antes de escrever componente. E-mail não tem hot reload.
- **`docs/tokens.md`** — nova camada **cor de dado**: paleta fechada de dez hex para cor escolhida pelo usuário e gravada no banco (departamento, motivo de ausência). Segunda e última exceção ao "cor só por token", com as regras que a tornam segura (lista fechada, validação no servidor, escolha por amostras, nunca texto sobre fundo claro).
- **`docs/ui-guidelines.md` §2.8 (novo)** — `cn()` é join puro, sem `tailwind-merge`: classes conflitantes não são desempatadas e quem vence depende da ordem do CSS gerado. Elimine o conflito, não o arbitre.
- **`docs/ui-guidelines.md` §4.9 / `docs/formularios.md`** — popover é para **escolha atômica**; formulário com mais de dois campos é slide-over. A metade da regra que faltava, e a que mais era violada.
- **`docs/ui-guidelines.md` §4.6** — largura da coluna do kanban: elástica entre **280px e 360px**, sobra à direita (`justify-start`).
- **`docs/ui-guidelines.md` §4.22 / `componentes.md` / `padroes-de-interacao.md`** — contrato de dimensionamento de mídia em overlay: altura definida no wrapper (`h-full`), nenhuma classe de tamanho no leitor. `max-height` percentual contra pai indefinido computa como `none`.
- **`docs/ui-guidelines.md` §4.6** — removida menção a `GESTOR`/`ADMIN`: o modelo de autorização por papéis não existe mais nos sistemas da agência.

## v0.2.0 — 2026-08-04

Padrões de projeto opt-in em `css/patterns/` (export `./patterns/*`): CSS de recursos que nem todo sistema tem — quem implementa o recurso importa o padrão em vez de recriar o visual. Cada arquivo documenta o contrato de marcação com o app.

- `patterns/sidebar.css` — sidebar colapsável 248↔64px (`data-sidebar-collapsed` pré-hidratação, troca de logo, tooltips, toggle no hover).
- `patterns/editor-rico.css` — tipografia do editor rico (`.rich-editor-content`) e da leitura de Markdown (`.md-view`), chip de menção, placeholder, tabela GFM com seleção `--gold-bg`.
- `patterns/drive-link.css` — chip `drive://` "clique para copiar" com ícone de pasta via mask e feedback "Copiado".
- `patterns/kanban.css` — scrollbar fina da coluna do kanban (`.kanban-col-scroll`).
- `patterns/code-block.css` — classes `.tok-*` do realce de sintaxe (completa os tokens `--code-*`) e rolagem horizontal fina.
- `patterns/autosave.css` — barra de progresso indeterminada do auto-save, estática sob `prefers-reduced-motion`.

## v0.1.0 — 2026-08-04

Extração inicial da identidade visual a partir do Tasks (`src/app/globals.css` + `docs/design-system/`, sincronizados com o código em 04/08/2026).

- `css/tokens.css` — camadas 1A/1B, escala neutra `--premium-*`, status, auxiliares, raios, sombras, `--ease`, code theme; tema claro e escuro (`html.dark`), incluindo os pares temáticos `--gold-bg` e `--timer-idle`.
- `css/theme.css` — `@custom-variant dark` + `@theme inline` para Tailwind v4.
- `css/base.css` — `body`, `::selection` amarela, scrollbar, `.eyebrow`.
- `css/motion.css` — `fadeIn`, crossfade de View Transitions, `flash-novo`, `timer-pulse` (todos sob `prefers-reduced-motion`).
- `docs/` — documentação completa do design system (tokens, componentes, formulários, interação, motion, iconografia, dark mode, acessibilidade, ui-guidelines, showroom interativo e protótipo histórico).
