# UI Guidelines — Premium Demands System

Guia visual e de interação para **toda nova feature** do sistema. Derivado de
`docs/design-system/Prototipo-Sistema-Gestao-Demandas-Premium.html`, dos tokens de
`src/app/globals.css` e dos primitivos em `src/components/ui/`.

> Regra-zero: **antes de criar componente, procure o equivalente em
> `src/components/ui/`**. Se precisar criar, faça via token semântico (nunca
> cor hard-coded) e siga o padrão do protótipo.

Fontes da verdade:
- Protótipo HTML: [Prototipo-Sistema-Gestao-Demandas-Premium.html](Prototipo-Sistema-Gestao-Demandas-Premium.html)
- Tokens: [`src/app/globals.css`](https://github.com/agenciapremium/tasks/blob/main/src/app/globals.css)
- Primitivos: [`src/components/ui/`](https://github.com/agenciapremium/tasks/blob/main/src/components/ui/)
- Padrão dark mode externo: `midia.agpremium.com.br`

---

## 1. Identidade e voz

- **Marca**: PREMIUM · MARKETING 360°. Acento de marca = **amarelo Premium**
  (`--yellow #FBDA25`) sobre **preto Premium** (`--premium-ink #0A0A0A`).
- **Símbolo**: troféu (`lucide:trophy`) em amarelo sobre fundo escuro.
- **Idioma**: pt-BR formal ("você"). Strings **sempre acentuadas**. Tom direto,
  sem ironia, sem emoji em UI de produção.
- **Microcopy**: títulos curtos, sublinhas explicam o propósito da tela em
  uma linha (ex.: "To-do pessoal. Organize o que não está formalizado como
  demanda.").

---

## 2. Fundamentos

### 2.1 Tipografia

- Família: **Ubuntu** (300, 400, 500, 700). Fallback: `system-ui, sans-serif`.
  Já carregada globalmente e **servida pelo próprio app** (no Tasks,
  `next/font/google` no layout raiz): nenhuma requisição sai para o Google e não
  há troca de fonte no primeiro carregamento. Componente que precise declarar a
  família usa a utility `font-sans` ou `var(--font-ubuntu)`, **nunca** o nome
  literal `"Ubuntu"` sozinho (ver `tokens.md`). E-mails transacionais são a
  exceção: não resolvem `var()` (`email.md`).
- Escala observada no protótipo:
  - Título de página: vive na **topbar** (registrado via `PageHeader`, §3.3) em
    **16px / 600** (`text-base font-semibold tracking-tight`) — o `h1` de 32px
    do protótipo não é mais usado no shell
  - `h3` painel: **15px / 700**
  - `h4` card: **15–16px / 700**
  - Corpo: **13–14px / 400–500**
  - Subtítulo / `.sub`: 14px, cor `--premium-gray`
  - **Eyebrow** (`<span class="eyebrow">`): 10px / 700 / `letter-spacing .20em`
    / `text-transform: uppercase` / cor `--premium-gray`
  - **Label de coluna/tabela**: 10–11px / 700 / `uppercase` / `letter-spacing .04–.06em`
  - Números KPI: 22–30px / 700 / `letter-spacing -0.02em`

### 2.2 Cores — paleta Premium

Escala neutra (sempre via token, **nunca** hex direto em componente):

| Token | Hex | Uso |
|---|---|---|
| `--premium-black` | #000 | Reservado para fundo brand banner |
| `--premium-ink` | #0A0A0A | Texto principal / sidebar / botão dark |
| `--premium-coal` | #1A1A1A | Hover sobre superfícies escuras |
| `--premium-graphite` | #2A2A2A | Borda em superfícies escuras |
| `--premium-steel` | #4A4A4A | Texto secundário em superfícies claras |
| `--premium-gray` | #6B6B6B | Texto auxiliar / placeholder (AA de texto: 5,33:1 sobre o branco e 4,76:1 sobre o bone; premium-design v0.25.0) |
| `--premium-silver` | #BFBFBF | Bordas / ícones desabilitados |
| `--premium-mist` | #E5E5E5 | Borda padrão de cards/inputs |
| `--premium-bone` | #F2F2F2 | Fundo de "chip", thead, segmented control |
| `--premium-paper` | #FAFAFA | **Fundo da página** |
| `--premium-white` | #FFFFFF | Superfície de card |

Acento de marca:

| Token | Hex | Uso |
|---|---|---|
| `--yellow` | #FBDA25 | Botão primário, acento de seleção, brand |
| `--gold` | #FCD028 | Hover do amarelo |
| `--amber` | #F7BA30 | Active state / progresso |
| `--yellow-50` | #FFFBE0 | **Exclusivo** de halo de foco (`box-shadow: 0 0 0 2px var(--yellow-50)`) — claro nos dois temas; **nunca** como fundo (use `--gold-bg`) |
| `--gold-bg` | #FFFBE0 (claro) / #2E2410 (escuro) | Fundo amarelo suave: seleção de item, callout com borda `--gold`, halo atrás de ícone âmbar |
| `--timer-idle` | #FBDA25 (claro) / #846A00 (escuro) | Dígitos do cronômetro **parado** sobre o chip `--premium-ink` (par invertido); escurece no escuro (chip fica claro) para manter AA de texto pequeno. Par com a classe `.timer-pulse` (pulso 1→0.55, some sob `prefers-reduced-motion`) |

Semânticas (sempre em pares `cor` + `cor-bg` para badges/tags):

| Sentimento | Cor | BG | Uso típico |
|---|---|---|---|
| Sucesso | `--success` #1E8E4A | `--success-bg` #E6F4EA | Concluído, no prazo |
| Aviso | `--warning` #C97A0F | `--warning-bg` #FFF3DB | Fazendo, atenção |
| Erro | `--danger` #C0322B | `--danger-bg` #FBE9E7 | Atrasada, alta prioridade |
| Info | `--info` #1A6FB0 | `--info-bg` #E6F1FA | Novas, neutro positivo |
| Violeta | `--violet` #6E56CF | `--violet-bg` #EDE9FB | Aprovação interna, Criação |
| Teal | `--teal` #0E8C8C | `--teal-bg` #E2F3F3 | Redação |
| Slate | `--slate` #5B6472 | `--slate-bg` #EDF0F3 | Audiovisual, neutro |

> **Departamentos** têm cor própria por convenção — a cor vem do **cadastro**
> (`Departamento.cor` no Prisma, default `#8A8A8A`), não de um mapa fixo no
> código. Consuma sempre a cor vinda do registro.

**Cor de dado** (departamento, motivo de ausência, categoria) é a exceção à
regra de "cor só por token": ela é escolhida pelo usuário e gravada no banco,
então é hex. O que a torna segura é a **lista fechada** de dez valores, todos
espelhando token — ver [`tokens.md`](tokens.md#cor-de-dado--paleta-fechada-de-cadastro).
Uma lista por sistema, num módulo próprio, validada no servidor; seletor livre
de cor, nunca.

**E-mail** é a outra exceção, e por motivo técnico: cliente de e-mail não
resolve `var(--token)`. Regras próprias em [`email.md`](email.md).

#### Arquitetura de tokens (4 camadas)

As cores em `globals.css` são organizadas em camadas de indireção, de modo que
trocar de tema signifique sobrescrever só a camada semântica:

1. **Marca crua** (`--brand-yellow/gold/amber`, `--brand-ink`, `--brand-on-ink`)
   — cores literais da marca, **fixas** nos dois temas.
2. **Semântico** (`--c-bg`, `--c-surface`, `--c-sunken`, `--c-ink`, `--c-muted`,
   `--c-subtle`, `--c-border`, `--c-border-strong`) — a **única** camada que
   muda por tema. No claro aponta para os neutros claros; `html.dark` a
   sobrescreve com a paleta escura calibrada (§2.7, §9).
3. **`@theme inline`** expõe utilities semânticas do Tailwind apontando para os
   `--c-*`: `bg-bg`, `bg-surface`, `bg-sunken`, `text-ink`, `text-muted`,
   `text-subtle`, `border-border`, `border-border-strong`. **Prefira-as em
   código novo.**
4. **`dark:`** (variant Tailwind) — só para **exceções visuais** (logo/imagem de
   cor fixa). ~95% dos componentes resolvem o tema só pelos tokens semânticos.

> Compatibilidade: os tokens `--premium-*` continuam válidos como fachada
> semântica (claro idêntico ao atual; escuro recalibrado). Não é preciso migrar
> componentes existentes; em código novo prefira as utilities semânticas acima.

### 2.3 Raios

`--r-sm 6px` (chip, day cell, badge interno), `--r-md 8px` (botão, input,
icon-btn), `--r-lg 12px` (card, painel, slide-over), `--r-xl 18px`
(modal/destaque), `--r-pill 999px` (chip de filtro, badge, avatar).

### 2.4 Sombras

`--sh-sm` (card padrão), `--sh-md` (hover de card), `--sh-lg` (slide-over /
overlay), `--sh-gold` (somente botão primário amarelo). Nunca sombra arbitrária.

### 2.5 Espaçamento

Grid de 4px. Padrões observados:
- Padding de página: `px-[30px] py-[26px]` no `main` (respiro simétrico, §4.18);
  abaixo de 768px cai para **16px** (`px-4 py-4`), que 30px de cada lado comem
  15% de uma tela de 390px (capability `app-shell-responsivo`).
- Topbar: **min-height 88px** (carrega título + subtítulo + breadcrumb, §3.2);
  abaixo de 768px, **64px**, com o breadcrumb oculto a partir de 640px.
- Faixa da logo no topo da sidebar: **a mesma altura da topbar** (88px; 64px
  abaixo de 768px, no drawer), com a logo centralizada na vertical (§3.1).
- Sidebar width: **248px** (colapsada: 64px — ver Spec 4). Abaixo de 768px vira
  drawer, sempre com os 248px.
- Padding de card: `16–18px`.
- Gap entre cards em grade: **14–16px**.
- Painel de detalhe — grid `1fr 320px` com gap `22px`.

### 2.6 Easing & motion

- Curva padrão: `--ease: cubic-bezier(.22,.61,.36,1)`.
- **Exceção documentada** (premium-design v0.10.0): o painel de cards flutuantes e o
  botão de lido (`padroes-de-interacao.md` §"Painel de cards flutuantes") usam `--ease-mola: cubic-bezier(.3,1.35,.5,1)`
  nas **entradas** (rebote curto) e `--ease-sai: cubic-bezier(.4,0,1,1)` nas
  **saídas**. No React: `EASE_MOLA` / `EASE_SAI` de `src/lib/motion.ts`. Não usar
  fora desses padrões.
- Hover/transition de elementos clicáveis: **140ms** (`transition: all .14s var(--ease)`).
- Fade-in de tela: **300ms** + leve `translateY(8px)`.
- Hover de card sobe **2px** (`transform: translateY(-2px)`) + `--sh-md`.
- Respeitar `prefers-reduced-motion` — desativar transform/transition.

#### Biblioteca de animação — Motion

O sistema usa a biblioteca **Motion** (motion.dev, pacote `motion`, import
`motion/react`) para animações de **entrada/saída de overlays** e de **expansão de
altura** (change `animacoes-motion-overlays`). Isso **supera** a diretriz anterior
("só Tailwind + CSS vars, sem framer-motion", registrada no design do composer de
comentários) — a decisão foi tomada conscientemente para ganhar `AnimatePresence`
(saída antes do desmonte) e animação de `height: auto`, difíceis em CSS puro.

- **Modo leve, obrigatório**: usar **sempre** o componente `m` (`m.div`, …) com
  `LazyMotion features={domAnimation} strict` — nunca o componente `motion` completo
  (o `strict` faz `motion.*` lançar erro). Sem `domMax` (layout animations/drag) por
  ora. Bundle ~20 kb, carregado uma vez.
- **Provider único**: `MotionProvider` (`src/components/ui/motion-provider.tsx`) monta
  `LazyMotion` + `MotionConfig reducedMotion="user"` (respeita `prefers-reduced-motion`
  por construção) com transição default na curva `--ease`. Está nos três shells: app
  interno, portal do cliente e docs. Componente que renderiza `m.*` fora de um provider
  **quebra em dev** (efeito desejado do `strict`) — rotas sem provider (ex.: `/aprovar`,
  auth) não devem usar `m.*` (use CSS).
- **Vocabulário central** em `src/lib/motion.ts`: presets `scrim` (fade 150 ms),
  `modal` (opacity + scale .98→1, 200 ms), `slideOver` (200 ms), `menu` (120–140 ms),
  `toast` (~180 ms), via `motionPreset(nome)` sob `AnimatePresence`. Expansão de altura
  usa o componente `Expansivel` (`src/components/ui/expansivel.tsx`). **Saída sempre ≤
  entrada.**
- **Fronteira Motion × CSS**: use Motion para **entrada/saída de overlay** e **altura**;
  mantenha em **CSS** os hovers/`transition-colors` (140 ms), os skeletons de rota
  (`loading.tsx` são server components — keyframe `fadeIn` em `globals.css`) e flashes
  pontuais (ex.: comentário novo, keyframe `flashNovo`). Menus/dropdowns/popovers animam
  só a **entrada** (fechamento instantâneo é aceitável).
- **Durações**: 120–140 ms menus; 180–220 ms modais/expansão; sempre com `--ease`.

**Dados, abas e transições de tela** (change `animacoes-graficos-abas-transicoes`):

- **Gráficos**: os 3 primitivos (`bar-chart`, `line-chart`, `pie-chart`) animam na
  entrada — barras `scaleY` da base, linha `pathLength`, donut com reveal escalonado
  das fatias. Reanimam por `key` na troca de filtro. `pathLength`/`height`/`width`/
  count-up **não são transform** → guarda manual com `useReducedMotion()` (o
  `MotionConfig` só cobre transform).
- **Números (KPIs)**: `useCountUp`/`<Contador>` — conta na entrada, preserva o
  formatador (moeda/%/compacto), valor final direto sob reduced-motion. Barras de
  progresso: `<BarraProgresso>` (`scaleX` da esquerda).
- **Fade de tela**: `template.tsx` por shell (só **opacity** — um `translateY` no
  wrapper de página quebra `position: fixed` de descendentes).
- **Abas/visões**: pílula/sublinhado ativo **desliza** (indicador CSS medido por `ref`,
  sem `layoutId`/`domMax`). Conteúdo: `AnimatePresence mode="wait"` quando o ramo é
  client-side (ex.: abas do detalhe da Demanda); **View Transitions API**
  (`navegarComTransicao`) quando é navegação server (progressive enhancement —
  degrada para troca instantânea sem a API ou sob reduced-motion).
- **Entrada de item**: apenas o item que muda (highlight `.flash-novo` ou "pop" em
  lista curta). **Nunca** animar o layout de listas/tabelas grandes (Kanban, Gestão de
  Demandas) — reanimaria a cada `router.refresh` e conflita com o dnd-kit.

### 2.7 Tema escuro

O tema escuro usa uma **paleta calibrada à mão** (ref. `midia.agpremium.com.br`),
**não** a inversão dos tokens claros. Trocar de tema = sobrescrever só a camada
semântica (`--c-*`) e os pares de status; tudo que consome os tokens muda
automaticamente. Detalhes do mecanismo em §9.

- **Acento amarelo permanece** — é fixo (`--brand-*`), idêntico nos dois temas.
- Pares `*-bg` têm tons escuros próprios (nunca o claro com `opacity`).
- Sombras intensificam (`--sh-*` redefinido em `html.dark`).
- Superfícies **intencionalmente escuras** (sidebar, `btn-dark`, banner admin,
  header de aprovação, login, chip invertido) usam `--brand-ink` / tokens
  `--c-sidebar`/`--c-emphasis` para permanecerem escuras nos dois temas — não
  use como fundo os neutros que o escuro reclassifica como texto (`--premium-ink`
  E `--premium-coal` viram claros no escuro; ex.: o popover do menu de conta usa
  `--c-sidebar`, não `--premium-coal`).
- **Fundo amarelo suave usa `--gold-bg`, não `--yellow-50`** — este último é só
  halo de foco (fica claro nos dois temas). `--gold-bg` tem tom escuro próprio no
  dark (par de `--warning-bg`), então seleção, callouts e halos de ícone
  permanecem legíveis (contraste AA) no escuro.
- **Evite cores literais do Tailwind** (`bg-white`, `text-black`) em superfícies:
  elas não adaptam. Use tokens (`bg-[var(--premium-white)]`, `bg-surface`).
  `text-black` só é permitido sobre amarelo/cores fixas (avatar, badge, botão).
- **Biblioteca de terceiro com tema próprio**: mapeie as variáveis de tema dela
  para os tokens em `globals.css`, uma vez, com `var(--token)` do lado direito —
  nunca hex, nunca cor no componente. É a mesma exceção controlada do code theme.
  Caso vivo: o editor de blocos (BlockNote) mapeia `--bn-colors-*` sob
  `html .bn-root[data-color-scheme]`. Como quem troca de valor no escuro é o
  token, **um bloco só atende os dois temas** — não duplique o mapeamento em
  `html.dark`.
- Critério de aceite por feature: capturar tela em ambos os temas antes do PR.

### 2.8 Composição de classes — `cn()` não resolve conflito

> [!WARNING]
> O helper `cn()` é **join puro**: ele concatena strings, não desempata classes
> Tailwind. Não há `tailwind-merge` no caminho.

A consequência é silenciosa e cara: passar `max-h-[80vh]` a um componente cujo
default interno é `max-h-full` **não substitui** o default — as duas classes
convivem no atributo e quem vence é a que aparecer depois no CSS gerado, que
ninguém controla a partir do JSX. O componente parece funcionar até o dia em que
a ordem muda.

Enquanto for assim:

- **Elimine o conflito, não arbitre.** Se o default interno do componente já é o
  desejado, não passe classe de tamanho nenhuma; se não é, ajuste o **wrapper**,
  não o filho.
- Componente que aceita `className` **documenta quais dimensões ele já define** —
  quem consome precisa saber contra o que estaria competindo.
- Não empilhe a mesma propriedade em dois lugares esperando que a mais específica
  vença. Tailwind não tem especificidade crescente aqui.

Adotar `tailwind-merge` no `cn()` resolveria a classe inteira de bug, mas é
mudança de fundação com efeito em todo o app — fica registrada como evolução
possível do design system, não como algo a fazer no meio de um fix.

---

## 3. Layout global

```
┌──────────────┬────────────────────────────────────────────────┐
│ Logo · 88px  │ Topbar 88px: título + sub + breadcrumb │ ações │
│┄┄┄┄┄┄┄┄┄┄┄┄┄┄├────────────────────────────────────────────────┤
│   Sidebar    │ Ações da página (PageHeader `actions`)         │
│   248px      │ Barra: filtros ◄  ► contexto · views · favorito│
│   (collap-   │ Conteúdo (cards, kanban, tabela, detalhe)      │
│    sável)    │                                                │
│   Usuário    │                                                │
└──────────────┴────────────────────────────────────────────────┘
```

A faixa da logo e a topbar dividem a mesma faixa no topo da tela: mesma altura,
logo na linha do título, lista de navegação começando na linha da borda inferior
da topbar. A linha pontilhada não é desenhada: a sidebar não tem divisória ali.

### 3.1 Sidebar
- Fundo `--c-sidebar` (escura nos dois temas; eleva levemente no escuro), texto `--c-sidebar-muted`.
- Item ativo: fundo `--c-sidebar-elevated`, texto `--yellow`, **borda esquerda 3px amarela**.
- Seções via `nav-label` (10px / `letter-spacing .22em` / cor `--premium-steel`).
- Itens admin têm cadeado (`lucide:lock`) à direita.
- **Três partes, de cima para baixo**: faixa da logo, lista de navegação e rodapé.
  Só a lista rola; a logo e o rodapé ficam sempre à vista.
- **Faixa da logo com a altura da topbar** (88px; 64px abaixo de 768px) e a logo
  centralizada na vertical: logo e título da tela ficam na mesma linha, e a lista
  começa na altura da borda inferior da topbar. Não há divisória na sidebar; o
  alinhamento vem só da altura. Vale também recolhida (64px, logo em ícone).
- Rodapé com avatar + nome + papel ("Diretor · Admin"), que abre o menu de conta
  (`account-menu.tsx`). O usuário **não** fica na topbar.
- **Perfil do rodapé aberto é escuro nos dois temas** (v0.28.0): hover e aberto
  com fundo `--c-sidebar-elevated`, nome em `--brand-on-ink`, cargo e chevron em
  `--c-sidebar-muted`; nunca o `--premium-bone` dos gatilhos sobre fundo claro.
  Com o `MenuAcoes` do catálogo, é a prop `fundoGatilho="escuro"` (§4.37).

### 3.2 Topbar
- Fundo `bg-[var(--premium-white)]/80` (token — adapta ao escuro) com
  `backdrop-filter: blur(12px) saturate(140%)`; `min-h-[88px]` (64px abaixo de
  768px), sticky. A altura é a mesma da faixa da logo na sidebar (§3.1).
- Conteúdo: **[menu, só abaixo de 768px] [eyebrow + título + sub + breadcrumb] ← flex-1 → [busca pill ⌘K] [tema] [ferramentas] [sino]**.
  O avatar não fica aqui: mora no rodapé da sidebar (§3.1).
  O título/subtítulo vêm do contexto do header (registrados pela página via
  `PageHeader`, §3.3); a trilha compacta (`Breadcrumbs`) fica logo abaixo do
  subtítulo (§4.23).
- A criação **não** vive mais na topbar: o botão "Nova demanda" foi removido e a
  entrada única de criação passou a ser o **FAB** (§4.18). A busca fica adjacente
  ao alternador de tema.
- Sino com `.dot` 8px vermelho quando há não-lidas.
- Borda inferior `--premium-mist`.

### 3.3 Page-head
- Não há mais H1 de 32px no corpo: a página registra
  **título/subtítulo/eyebrow** no contexto da topbar via
  [`PageHeader`](https://github.com/agenciapremium/tasks/blob/main/src/components/ui/page-header.tsx) (props `title`,
  `subtitle`, `eyebrow`, `titleAction`, `breadcrumb`), e o componente renderiza
  no corpo **apenas** as `actions` (alinhadas à direita), quando existem.
- Os controles da tela — **botões de contexto, abas de visualização e
  favorito** — **não** vivem no page-head: ficam na **barra de ações única**
  (§3.4). A **ação primária de criação** é entrada única do **FAB** (§4.18).
- **Em vez do "Voltar"**, telas de detalhe com hierarquia usam o **Breadcrumb**
  compacto na topbar (§4.23, §5.2) — rótulos dinâmicos via prop `breadcrumb`
  do `PageHeader`.

### 3.4 Barra de ações da tela (FilterBar)
- Barra única, em uma linha, na **ordem fixa**:
  **FILTROS (esquerda) ► BOTÕES DE CONTEXTO · BOTÕES DE VIEWS · FAVORITO (direita)**.
  Implementada por `FilterBar` (`filters`, `contextActions`, `viewTabs`, `favorito`);
  zonas ausentes não renderizam, mas a ordem das presentes é sempre a mesma. Cluster
  da direita com `margin-left:auto`.
- **Lógica fixa, vale para toda tela** (operacional e de detalhe): filtros à
  esquerda; contexto → views → favorito à direita; criação **global**
  (demanda/atividade/projeto) pelo **FAB** (§4.18). Nenhuma tela dispõe esses
  controles fora da barra (no page-head, soltos no corpo) nem duplica a criação
  global na barra.
- **Botões de contexto são sempre só-ícone** via `ContextIconButton` (§4.27) —
  nunca botão com rótulo textual na barra. Criações **locais da tela** (não
  cobertas pelo FAB: novo quadro, novo lançamento, novo contrato, novo grupo)
  entram na zona de contexto na variante **destaque**, por último na zona
  (encostadas nas views).
  Em sistema com **FAB contextual por tela** (§4.18.1), essa criação local já é
  o FAB da tela, e a variante **destaque** marca a ação principal da tela
  (Salvar, Abrir painel), só-ícone e por último na zona.
- Telas de detalhe sem filtros usam a barra só com o cluster direito (ex.: projeto:
  "Novo grupo" e "Link de aprovação" como contexto só-ícone, abas
  Demandas/Pedidos/Config como views via `?tab`, e a estrela de favorito).
- Estado dos filtros sempre serializado em `searchParams` (URL compartilhável).
  A exceção é a busca com `aoBuscar`, para termo com dado pessoal (nome, e-mail):
  o termo fica no estado do componente e chega à tela pela função, com o mesmo
  atraso, sem ir para a URL, para os filtros persistidos nem para as views salvas.
- **Faixa numérica** (`type: "faixa"`, com `min`, `max` e `passo`): pílula com o
  rótulo resumido ("Nota: 40 a 80", "Nota: a partir de 40", "Nota: até 80") e
  painel com dois campos numéricos, "De" e "Até" (rótulo acessível, alvo de 40px,
  foco visível). Grava `<key>De`/`<key>Ate` ao confirmar (Enter ou Aplicar), ao sair
  dos campos ou ao fechar pelo clique fora, nunca a cada tecla; `Esc` descarta.
  Valor fora de `min`..`max` vai para o limite, e "de" maior que "até" troca os dois.
- **Ordem das opções** (v0.31.0): no filtro com campo de busca ou com divisão de
  status, as escolhidas abrem a lista, seguidas de uma divisória. O lugar é decidido
  ao abrir o painel (e refeito ao buscar ou limpar): marcar uma opção não a tira de
  baixo do ponteiro. Lista curta de ordem fixa (Prioridade, Status) não muda.
- **Ativos e depois inativos** (v0.31.0): em filtro de colaborador ou de cliente, a
  tela informa `inativo` em cada opção, e o painel separa "Ativos" e "Inativos", cada
  seção na ordem que a tela mandar (use a alfabética). Inativo nunca some do filtro. A
  escolhida inativa que está no topo leva "Inativo" à direita. Em tela pública ou de
  cliente externo, não envie o status: ele não deve saber que alguém da agência foi
  desativado.
- **Limpar um filtro só** (v0.31.0): todo filtro limpa a própria escolha sem mexer nos
  outros. `select` e `multiselect` têm "Limpar seleção" no alto do painel quando há
  escolha (alvo de 40px, 44px no celular, preso junto com a busca); o `daterange` tem um
  `X` no fim da pílula. No `select`, ela entra no lugar da linha genérica ("Todos");
  linha neutra com texto próprio ("Período anterior") é uma opção e continua. "Limpar
  filtros" segue zerando a barra inteira.
- Com `telaKey`, a zona de contexto **abre** com o menu **Views salvas** (§4.32), antes
  dos botões da tela: o recorte atual vira uma view nomeada, e a view padrão passa a
  abrir a tela quando a URL não traz filtros.
- Chip de filtro: `border-radius: var(--r-pill); border: 1px solid var(--premium-mist); padding: 8px 14px; font-size:13px; font-weight:500;` — ícone à esquerda.
- **Pílula de ação e de seleção** (premium-design v0.10.0,
  [`pilula.tsx`](https://github.com/agenciapremium/tasks/blob/main/src/components/ui/pilula.tsx)): o mesmo desenho do chip,
  fora da barra. As classes de chip (`chipBase`, `chipIdle`, `chipActive`,
  `chipOn`) moram em `pilula.tsx` e a `FilterBar` as importa de lá: fonte única.
  `Pilula` é a pílula de ação (botão ou `PilulaLink`); `PilulaSelect` é a de
  seleção única (ícone, rótulo, contagem em selo `--premium-ink`, chevron que
  gira; menu da `FilterBar` com seções, contagem por opção e setas). Pílula de
  seleção que convive com outras numa linha tem **largura fixa** (`largura`) e
  **rótulo curto** por opção (`rotuloCurto`; o menu mantém o nome completo):
  escolher uma opção não pode alargar a pílula e empurrar as vizinhas. Variante `flutuante` (sobre scrim): alvo de 40px e `--sh-md`.
  Variante `oculta`: some com fade e sai do `Tab` sem deslocar os vizinhos
  (`css/patterns/pilula.css`). Variante `soIcone` (premium-design v0.15.0):
  pílula redonda de 40px sem rótulo visível, com dica e `aria-label`; é a forma
  **obrigatória** das ações no topo do painel de cards flutuantes, que precisam
  caber na mesma linha do X em qualquer largura.
  Dentro de diálogo modal, o menu abre **dentro** do diálogo (fora, o
  `aria-modal` o tiraria da árvore de acessibilidade).
- "Ordenar automático" usa variante **invertida** (fundo `--brand-ink` fixo, ícone amarelo).
- **No computador, uma linha só** (regra do dono, 19/11/2026): filtros com rolagem
  horizontal à esquerda e abas na **mesma linha**, à direita, como no Tasks. As abas
  nunca descem para a linha de baixo; falta espaço, os filtros rolam. Só o opt-out
  `permitirQuebra` deixa quebrar.
- **No celular (abaixo de 768px), barra compacta** (v0.28.0): uma linha com o resumo
  (aba escolhida e contagem da tela, `resumoCelular`), a busca em lupa (aberta,
  ocupa a linha e tem um `X` que limpa e fecha; também com `buscaSempreAberta`, que
  só vale no computador, v0.28.1) e o botão de filtros (`ListFilter`,
  44px, com o número de filtros ativos, sem contar a busca). O botão desce um painel
  que **empurra** a lista (não sobrepõe), com as abas em cima ("Visão": segmentado
  até três, lista a partir de quatro) e os filtros embaixo, um por linha com o
  rótulo acima, "Limpar filtros" no cabeçalho do grupo e o botão "Ver N …"
  (`rotuloFecharPainel`) no rodapé. Detalhes em `componentes.md` → FilterBar.

### 3.5 Largura do conteúdo: 100% da área útil

- **O conteúdo ocupa 100% da largura disponível** ao lado da sidebar, em qualquer
  tela. O `main` não tem `max-width` nem contêiner centralizado (`mx-auto`); o
  único recuo é o respiro de página (§2.5). Faixa vazia à direita em monitor
  largo é espaço útil jogado fora.
- **O que sobra, cresce.** Grade de cards e de widgets divide a sobra entre os
  itens (`grid-template-columns: repeat(auto-fill, minmax(<mínimo>, 1fr))` ou
  `flex: 1 1 <base>`), em vez de fixar a largura de cada um e deixar o resto
  vazio. Card, tabela, gráfico (§4.29) e barra de ações acompanham a largura do
  contêiner.
- **Largura fixa só fora do fluxo da página**: overlays (slide-over 480px,
  diálogo 420px, popover, toast) e controles de tamanho próprio (botão, chip,
  avatar, calendário).
- **Duas exceções, as duas de leitura**, e nenhuma encolhe o bloco em volta:
  a linha de texto corrido pode parar numa medida de leitura (no Tasks,
  `max-w-[66ch]` nos textos de apoio do Minha conta), e a coluna do kanban para
  em 360px (§4.6), porque coluna larga demais atrapalha a leitura do quadro.
- Fora do shell (login, portal do cliente, e-mail) a página pode centralizar o
  conteúdo: ali não há área de trabalho a preencher.

---

## 4. Componentes (catálogo)

> Cada componente abaixo mapeia para a classe do protótipo e o primitivo
> equivalente em `src/components/ui/`. **Reusar** antes de criar novo.

### 4.1 Botões — [`button.tsx`](https://github.com/agenciapremium/tasks/blob/main/src/components/ui/button.tsx)

| Variante | Classe protótipo | Uso |
|---|---|---|
| Primary | `.btn .btn-primary` | Amarelo + sombra dourada. Reservado para a ação principal da tela ("Nova Demanda", "Confirmar"). |
| Dark | `.btn .btn-dark` | Preto. Ação principal **dentro** de área onde primary não cabe. |
| Ghost | `.btn .btn-ghost` | Borda `--premium-mist`. Ações secundárias. |
| Danger | `Button variant="danger"` | Fundo sólido `--alert-solid` (hover `--alert-solid-hover`) com texto `--on-alert-solid`, iguais nos dois temas (5,63:1). Nunca `--danger` como fundo: no escuro ele é tom de texto (`#e87a72`, 2,82:1 com branco). Ação destrutiva já confirmada (par do `ConfirmDialog` §4.10). |
| Icon | `.icon-btn` | 40×40, borda, hover → borda preta. Para sino, tema, atalhos. |
| Sm | `.btn-sm` | Padding reduzido para topbar / inline. |

- Variantes do primitivo: `variant: "primary" | "dark" | "ghost" | "danger"`,
  `size: "default" | "sm"`, `loading` (spinner `Loader2`).
- **Link com cara de botão**: `buttonVariantClasses(variant, size)`, exportada
  de `button.tsx`, devolve as mesmas classes do `Button` para um `<a>` (Abrir e
  Baixar do cartão de documento, §4.35). Não copie as classes à mão. O link
  soma o foco do padrão (borda `--premium-ink` + halo `--yellow-50`).

- Tipografia do botão: **uppercase**, `font-weight: 700`, `letter-spacing: .03em`,
  `font-size: 13px` (11px no `sm`).
- Ícone sempre **antes** do texto, 16px.
- Estados: hover, active (translate-y 1px), disabled (opacity .5, cursor not-allowed).

### 4.2 Tabs / Segmented control

- Container: `.tabs` (fundo `--premium-bone`, `padding: 4px`, raio `--r-md`).
- Item: `.tab` (`padding: 8px 16px`); ativo ganha fundo branco + `--sh-sm` + `font-weight: 700`.
- Pode conter ícone + label + `<span class="count">` com contagem.
- **Variante** com ícone-only para alternar Kanban/Lista/Tabela.
- Implementação: zona `viewTabs` do `FilterBar` (§3.4) ou, fora da barra, o
  primitivo [`segmented-tabs.tsx`](https://github.com/agenciapremium/tasks/blob/main/src/components/ui/segmented-tabs.tsx)
  (`SegmentedTabs` — mesmo visual, sincronizada a um parâmetro de URL, pílula
  ativa que desliza; `clearParams` zera p. ex. a paginação ao trocar de aba).

### 4.3 Chips e badges

- **Chip de filtro**: ver §3.4.
- **Badge numérico** (menu): fundo `--yellow`, texto preto, `font-size: 10px / 700`,
  `padding: 1px 7px`, `border-radius: 999px`.
- **Badge de status** (`.badge-st`): 10px / uppercase / `letter-spacing: .04em`,
  par de tokens semânticos (ex.: `st-novas` = info; `st-fazendo` = warning;
  `st-aprov` = violet; `st-final` = success).
- **Tag de departamento** (`.tag .t-*`): ícone + label, 10px / uppercase / 700,
  pill, cor por departamento.
- **Pri dot**: 8px circulo cheio. Alta = `--danger`, Média = `--warning`,
  Baixa = `--premium-silver`.

### 4.4 Cards

Todos compartilham: `background: var(--premium-white); border: 1px solid var(--premium-mist); border-radius: var(--r-lg); box-shadow: var(--sh-sm);` e hover (quando clicável) `--sh-md` + `translateY(-2px)`.

Tipos:
- **Stat card** (`.stat`): ícone (34×34 com bg colorido), número 30px, label 12px. Variante **feat** = fundo preto, ícone amarelo, label translúcido.
- **Painel** (`.panel`): header `panel-h` (15px/700) + body `panel-b`. Usado para listas como "Meu dia" e "Agenda do dia".
- **Card de favorito** (`.fav`): título 14/700 + cliente 11.5/gray + barra de progresso (gradient amarelo→âmbar) + CTA inline.
- **Card de projeto** (`.proj-card`): topo com status pill, título 16/700, cliente com ícone, barra de progresso, rodapé com responsável.
- **Kcard (kanban)** (`.kcard`): tag de departamento no topo, título 14/500, cliente, stagebar (mini barra de etapas), rodapé com avatar stack + meta (data, msgs, prioridade). Variante **locked** = listrada + opacity .62 + ícone cadeado.
- **Deliv** (`.deliv` — Entregas por colaborador): cabeçalho com avatar 44px + nome + depto + 4 KPIs em grid 2×2 + barra de ocupação. Cor da barra ≥90% vira gradient para danger.
- **Card de seção de configurações** (`CardSecao` + `GradeCardsSecao`, `card-secao.tsx`; premium-design v0.24.0, no lugar do antigo cfg card com o CTA "Gerenciar →"): o card inteiro é o link; ícone em quadrado de 40px `--premium-bone`, título 17/700 com selo "Nova" opcional e chevron à direita, texto auxiliar 14px `--premium-steel` e selo de estado opcional; grade de 1, 2 ou 3 colunas (768px e 1280px), mesma altura na linha. Anatomia, props e tokens em `componentes.md` §"Copiar pelo catálogo".
- **Meta-card** (`.meta-card`): cabeçalho com ícone amarelo + título; corpo com linhas chave/valor (`.meta-row`).

### 4.5 Tabelas

- Não há primitivo único de tabela: cada tela monta o próprio `<table>`
  seguindo o padrão abaixo. Reuse os primitivos de apoio:
  [`sort-controls.tsx`](https://github.com/agenciapremium/tasks/blob/main/src/components/ui/sort-controls.tsx) (ordenação por
  `?sort` via `useViewSort` + helper `view-sort.ts`, nos headers da tabela e no
  kanban) e [`pagination.tsx`](https://github.com/agenciapremium/tasks/blob/main/src/components/ui/pagination.tsx)
  (`Pagination` — Anterior · "Página X de Y" · Próxima, escreve `?pagina=`
  preservando filtros; oculta com ≤ 1 página; `param` permite listas
  independentes na mesma tela).
- Wrap em `.table-wrap` (mesma sombra/borda dos cards).
- `thead th`: 10.5px / uppercase / 700 / `--premium-gray` / bg `--premium-paper`.
- `tbody td`: 13.5px / `vertical-align: middle` / border-bottom `--premium-bone`.
- Linha clicável: cursor pointer, hover bg `--premium-paper`, last-child sem borda.
  A **extensão inteira da linha** navega (não só a célula do nome); controles
  internos (menus, checkbox de seleção) usam `stopPropagation` para não disparar a
  navegação. Acionável por teclado (`Enter`), foco visível.
- Tabela vem com seleção múltipla quando aplicável (Spec 10f) — checkbox primeiro coluna.

### 4.6 Kanban — board

- **Situação da Demanda (capability demanda-situacao-standby-finalizada):** além do
  status derivado das etapas, a Demanda tem uma situação explícita
  (`SituacaoDemanda`: Aberta/StandBy/Finalizada) editável, por quem tem escrita no
  módulo, no select do cabeçalho do detalhe. `STANDBY` ganha coluna própria ("StandBy", token neutro
  `--premium-gray`/badge `slate`); `FINALIZADA` cai em "Finalizadas". Finalizar fecha
  as etapas restantes e contabiliza o SLA padrão delas em
  `Etapa.tempoSlaContabilizadoMin` (separado do `tempoTrabalhadoMin` real) — reversível
  via snapshot. Finalizar o **projeto** finaliza em cascata as demandas abertas; há
  ação em lote "Mudar situação" na barra de seleção do projeto. Atividades têm o mesmo
  estado `STANDBY` (coluna + select), mas mantêm "Concluída".
- Container `.board` (`display: flex; gap: 16px; overflow-x: auto`). Mantém
  **rolagem horizontal** quando há mais colunas do que cabe na tela (§10).
- **Altura total e uniforme (desktop):** o board ocupa a altura útil disponível
  (área abaixo do page-head e da FilterBar) e estica as colunas
  (`align-items: stretch`) para que **todas tenham a mesma altura**, mesmo vazias
  ou com poucos cards — sem `min-height` fixo que encolha a coluna ao conteúdo.
  Na implementação React, a altura vem de `md:h-[calc(100dvh-140px)]` no board
  (topbar 88px + padding-top 26px + padding-bottom 26px do `main`, respiro
  simétrico — **sem reserva de FAB**, ver §4.18 / `app/(app)/layout.tsx`). No
  **mobile** (abaixo do breakpoint §10) as colunas voltam à altura natural e quem
  rola é a página (`items-start`, sem altura fixa).
- Coluna `.col` (`background: var(--premium-bone); border-radius: var(--r-lg)`)
  como **flex column**: **cabeçalho fixo** acima da área rolável + **corpo
  rolável**.
- **Largura da coluna: elástica entre 280px e 360px** (`flex-1 min-w-[280px]
  max-w-[360px]`). A coluna cresce para ocupar a largura disponível, mas **para
  em 360px**: sem o teto, um board de três colunas viraria três faixas gigantes
  de card estreito, e a leitura do quadro se perde. A sobra fica **à direita** —
  os containers são `justify-start`, então colapsar uma coluna não desloca as
  vizinhas. Board de **largura fixa por coluna** (ex.: Quadros) não se aplica.
- Header `.col-h` (`flex: none`): dot 9×9 colorido por status + título uppercase +
  contagem em pill branca. Fica fixo no topo da coluna durante a rolagem dos
  cards. **Sem botão de criação** — a criação é entrada única do FAB (§4.18).
- Corpo da coluna (`flex: 1; min-height: 0; overflow-y: auto` no desktop): rola
  verticalmente quando os cards passam da altura visível. Usa a classe
  utilitária **`.kanban-col-scroll`** (em `globals.css`) — barra fina (8px no
  webkit / `thin` no Firefox), trilho transparente e thumb em token neutro
  (`--premium-silver`, hover `--premium-steel`), cantos arredondados; adapta ao
  dark mode pela fachada semântica dos tokens (§9). Cores só por token (§2.2/§11).
- **Coluna vazia:** em altura total, exibe um hint discreto de drop ("Solte
  aqui.") com borda tracejada `--premium-mist` (empty state / drop area §4.15),
  ampliando o alvo de soltar.
- **Colunas longas** usam o
  [`coluna-infinita.tsx`](https://github.com/agenciapremium/tasks/blob/main/src/components/ui/coluna-infinita.tsx)
  (`ColunaInfinita`, capability `kanban-scroll-infinito`): renderiza o lote
  inicial e carrega incrementos quando a sentinela do fim entra na área visível
  — montada **dentro** do corpo rolável da coluna; o DnD segue operando sobre o
  array completo do pai e o estado vazio continua sendo da tela.
- Cards: `.kcard` (§4.4).
- **Chip de tempo da etapa (capability `demandas-tempo-sla-no-card`):** linha
  própria no card, entre o cliente e a stagebar, com "gasto / previsto"
  ("2h15 / 8h"; til quando o previsto é o padrão de um dia útil). As faixas
  reusam os pares do `Badge` (§4.3): abaixo de 80% `default`
  (`--premium-bone`/`--premium-steel`), de 80% a 100% `warning`, acima de 100%
  `danger`. Cronômetro rodando acrescenta o ícone `timer` com `.timer-pulse`
  na cor da própria faixa (`currentColor`) — o `--timer-idle` é calibrado para
  o chip escuro do detalhe (§4.5 do `timesheet-demanda`) e não alcança AA
  sobre estes fundos claros. O chip é focável (`tabIndex`) e traz `Tooltip`
  com os totais da demanda. Sob a janela da etapa, o **SLA restante** em horas
  úteis, 11px `--premium-gray` (ou `--danger` quando estourado), que
  complementa o realce de atraso sem substituí-lo. Na Tabela os mesmos
  elementos viram a coluna ordenável "Tempo (etapa)" e a segunda linha da
  célula "Fim da etapa".

### 4.7 Workflow timeline e builder

- **Timeline horizontal** (`.wf`): cada etapa é um **card** (fundo `--premium-white`,
  borda `--premium-mist`, raio `--r-lg`) com, em **linha única**, a pilha de avatares
  dos responsáveis (~24px, sobrepostos, §4.11) ao lado do **nome da etapa em destaque**
  (14px bold); abaixo, a **data** (início – fim) numa **pílula proeminente** na **cor da
  etapa** (que vem do setor do responsável; "Sem prazo" quando ausente); e o **estado**
  ("em andamento" / "concluída dd/mm" em `--success` / "pendente"). A **etapa atual** é
  marcada por **borda/anel amarelo** (`--yellow`) com sombra leve (sem barra de cor no
  topo); as demais ficam **esmaecidas** (opacidade reduzida, restaurada no hover/foco).
  Entre cards consecutivos há uma **seta de fluxo** (`chevron-right` 14px, neutra,
  decorativa/`aria-hidden`). **Não** se exibe o setor/departamento na etapa nem a
  legenda de destaque. Implementação em
  [`workflow-editor.tsx`](https://github.com/agenciapremium/tasks/blob/main/src/components/demandas/workflow-editor.tsx).
- **Editar a estrutura na demanda (modo estrutura).** Aberta **pelo projeto**
  (Gestão de Projetos → projeto → demanda, link `?from=projeto`) por quem tem
  permissão de editar demandas, a própria timeline vira a superfície de edição:
  - **Mover**: alça de **seis bolinhas** no topo do card, revelada **ao passar o
    mouse** (ou ao focar por teclado); arrastar e soltar com dnd-kit — acessível por
    teclado, respeitando `prefers-reduced-motion`, desabilitado < 768px.
  - **Nova etapa**: botão **`+` redondo** após o último card abre um **popover
    flutuante** com os três tipos (Produção / Aprovação Interna / Aprovação Cliente);
    ao escolher, a etapa entra **no fim** do fluxo e o usuário configura o resto pelo
    card. A **cor e o setor da etapa vêm do responsável**.
  - **Responsável**: o avatar/nome do card é clicável e abre um **popover flutuante
    minimalista** (busca + lista; equipe do projeto no topo, demais abaixo).
  - **Prazos**: a **pílula da data** é clicável e abre um popover com os campos de
    início/fim (auto-save §5.9).
  - **Concluir / Apagar**: no rodapé do card (modo estrutura), **ações largas e suaves**
    lado a lado ocupando a largura — Concluir (`--success` sobre `--success-bg`, ✓ +
    rótulo, na etapa atual) e Apagar (`--danger` sobre `--danger-bg`, lixeira + rótulo,
    nas etapas editáveis, com `ConfirmDialog` §4.10); alvo ≥ 40px, foco visível. Concluir
    uma **aprovação** abre a decisão **Aprovar** / **Pedir ajuste** (reusa
    `solicitarAjuste`).

  Pela **fila de trabalho** (Minhas/Gestão de Demandas) a timeline é somente-leitura
  — lá o responsável só anexa layouts e conclui a própria etapa. A edição **nunca**
  altera o Modelo de Workflow; reusa o `workflow-engine` (não duplicar a
  lógica de etapa, §11) e grava no Histórico (§4.14). Os campos de etapa do **builder**
  de modelos ficam em
  [`stage-fields.tsx`](https://github.com/agenciapremium/tasks/blob/main/src/components/demandas/stage-fields.tsx).
- **Builder** (`.wfb`): cards `.wfb-stage` ligados por `.wfb-arrow` (lucide:arrow-right), com `wfb-add` tracejado para adicionar etapa. Cada stage tem faixa colorida no topo, nome, tipo (Produção / Aprovação Interna / Aprovação Cliente / Ajuste / Publicação), pill de departamento.

### 4.8 Formulários

- **Input** (`<input>`): `border: 1px solid var(--premium-mist); border-radius: var(--r-md); padding: 11px 14px; font-size: 13px`. Foco: borda `--premium-ink` + `box-shadow: 0 0 0 2px var(--yellow-50)`.
- **Textarea**: idem + `min-height: 76px; resize: vertical`. **Reservado para
  texto curto multilinha** (ex.: motivo/justificativa de uma linha) e comentários
  (que têm tratamento próprio por causa das menções @).
- **Editor de texto longo** (regra): **todo campo de texto longo** (briefings,
  descrições, copy/legenda) usa o editor rico [`rich-editor.tsx`](https://github.com/agenciapremium/tasks/blob/main/src/components/ui/rich-editor.tsx) —
  salva Markdown e renderiza sanitizado. Novos campos de texto longo já nascem com
  o editor (não com `<textarea>`). Campos curtos (nome, título, e-mail, valor)
  seguem `Input`. Em formulários por `FormData`, espelhe o valor controlado em um
  `<input type="hidden" name=...>`.
- **Uma experiência, dois motores** (regra): o sistema tem **dois** editores ricos
  — o `RichEditor` (Tiptap, campos Markdown) e o `BlocoEditor` (BlockNote, páginas
  da base de conhecimento, que gravam blocos com `id` estável porque a API v1 e o
  MCP editam bloco a bloco). Os dois usam a **mesma barra, os mesmos atalhos, a
  mesma moldura, a mesma colagem limpa, a mesma menção `@` e o mesmo trecho de
  Drive**, providos por `components/ui/editor/` (detalhes em `componentes.md` →
  "Editor rico: uma experiência, dois motores"). Comando ou atalho novo entra na
  lista compartilhada e nos **dois** adaptadores, nunca em um lado só. A moldura
  (rótulo, borda, foco com halo, erro) vem do `MolduraEditor`, que é a anatomia
  deste §4.8 — não recrie a casca no componente do editor.
- **Label**: padrão eyebrow (11px / 700 / uppercase / `letter-spacing: .05em` / `--premium-gray`).
- **Escolher pessoas** (regra): campos que selecionam **colaboradores** (uma ou
  várias pessoas) usam o `PessoasPicker` [`pessoas-picker.tsx`](https://github.com/agenciapremium/tasks/blob/main/src/components/ui/pessoas-picker.tsx) —
  clicar abre busca, cada escolhido vira badge. Não use chips de toggle nem `Select`
  para pessoas. Multi com `minSelecionados={1}` para "ao menos um". Ver Design System
  → "Seletor de pessoas (busca + badges)". (Filtro por responsável na FilterBar e
  menções @ seguem padrões próprios — §4.13.)
- **Multi-select genérico** (regra): para selecionar **vários valores não-pessoa**
  (ex.: departamentos), use o `MultiSelect` [`multi-select.tsx`](https://github.com/agenciapremium/tasks/blob/main/src/components/ui/multi-select.tsx)
  — estilo react-select multi com tokens do Tasks: gatilho com badges removíveis,
  popover (portal) com busca e marcação múltipla, posicionado com flip/clamp
  ([`popover-pos.ts`](https://github.com/agenciapremium/tasks/blob/main/src/lib/popover-pos.ts)). API `value: string[]` + `onChange`,
  `options: { value, label, cor? }` (o `cor` mostra um ponto colorido), `minSelecionados`.
  Use o `MultiSelect` para **pessoas** apenas quando o `PessoasPicker` (avatares/grupos)
  não couber; para valor único, `Select`. Aplicado nos departamentos da etapa do modelo
  e na "Equipe base" do projeto.
- **Drive input** (link + botão "Adicionar"): pattern documentado em Spec 10b.
- **Caixa de seleção** (v0.28.0, `CaixaSelecao`): `input type="checkbox"` real sob o
  desenho do sistema, nunca a caixa nativa com `accent-color`. Caixa de 18px num alvo
  de 44px; marcada com fundo `--yellow` e visto `--brand-ink`, iguais nos dois temas;
  desmarcada com borda `--premium-gray`; foco com contorno `--premium-ink` e halo
  `--yellow-50`; desabilitada a 50%. Para várias escolhas num formulário com Salvar;
  estado aplicado na hora é `Switch`.
- **Matriz de permissões** (v0.28.0): tabela módulo × Leitura × Escrita com
  `CaixaSelecao`. Marcar Escrita marca Leitura e a trava enquanto a Escrita estiver
  marcada; administrador tem acesso total e não vê a matriz. Ver `componentes.md` →
  "Matriz de permissões".

### 4.9 Slide-over flutuante (Spec 8) — [`slide-over.tsx`](https://github.com/agenciapremium/tasks/blob/main/src/components/ui/slide-over.tsx)

- Painel `fixed right-4 top-4 bottom-4 w-[480px]` flutuante, fundo `bg-[var(--premium-white)]` (flipa no dark mode), cantos `rounded-[var(--r-xl)]` e sombra `shadow-[var(--sh-lg)]` — sem utilities cruas/hex.
- Scrim `bg-black/40 backdrop-blur-sm`.
- Width responsiva: `max-w-[calc(100vw-2rem)]`.
- Entrada animada (transform + opacity) com `var(--ease)`, suprimida sob `prefers-reduced-motion: reduce`. Fecha com clique no scrim e `Esc`.
- Header: título + botão fechar (icon-btn); a prop `headerActions` aceita ações
  à direita do título (ex.: toggle de status); a prop `menu` põe o "⋯" de
  **Mais ações** à esquerda do fechar (ver "Menu de ações no cabeçalho", abaixo). **Rodapé fixo** de ações (prop
  `footer` do `SlideOver`): **Cancelar (ghost) à esquerda** e a **ação primária
  (primary/dark) à direita**, fixo na base (não rola com o `children`). Todos os
  formulários em slide-over usam esse rodapé — sem botões soltos no corpo. A
  prop é opcional/retrocompatível; com `loading`, a primária reflete o estado.
- Toda criação/edição não-trivial (cliente, colaborador, departamento, projeto, atividade, contrato, lançamento, modelo) usa este padrão.
- **Rótulos do rodapé, pelo tipo de salvamento.** O mesmo caso tem sempre a
  mesma cara em todo o sistema:
  - **Salvamento explícito** (criar, ou editar com botão de salvar):
    **Cancelar** (ghost) à esquerda e a ação (**Criar**, **Salvar**,
    **Enviar**) à direita, com o submit pelo `form={id}`.
  - **Edição com auto-save** (sem submit): **Fechar** (ghost) à esquerda e
    **Concluir** (primária) à direita, os dois fechando o painel. O painel de
    edição nunca abre sem rodapé, e nenhum "Fechar" fica solto no corpo. É o
    erro que mais se copia de um cadastro para o outro: no Tasks, um teste
    (`slide-over-padrao.test.ts`) barra `footer={editando ? undefined : …}` e
    `useAutoSave` com `SlideOver` sem `footer`.
  - **Sucesso sem nada a descartar** (ex.: segredo recém-gerado, mostrado uma
    vez só): só **Concluir** à direita.
  - "Fechar" à esquerda só onde não há o que descartar. Onde parte do painel
    já gravou (itens que salvam na hora), "Cancelar" enganaria: use "Fechar".
- **Ação de seção pode ficar no corpo.** É o botão que age na hora sobre um
  bloco independente do painel, e não sobre o formulário principal: "Enviar
  foto", "Alterar senha", "Emitir agora", "Adicionar item", "Cancelar
  contrato". O rodapé é das ações do formulário principal. Ação de negócio
  não ocupa o lugar do "Fechar": no detalhe do contrato, "Cancelar contrato"
  à esquerda do rodapé se lia como "fechar o painel" e saiu para um bloco
  "Ações do contrato" no corpo. Quando o rodapé inteiro é de operações de
  domínio (concluir a atividade, recusar o pedido), o "Fechar" pode faltar:
  o X do cabeçalho fecha.
- **Formulário não mora em modal ou painel feito à mão.** Criar ou editar
  com vários campos usa o `SlideOver`, inclusive wizard (passos no corpo,
  Cancelar/Voltar e a ação do passo no rodapé). O componente já traz pilha de
  overlays, `Esc`, foco preso e tema; o modal próprio reimplementa cada um
  mal. Um overlay próprio de onde um `SlideOver` abre (ex.: o modal do card
  do kanban) se registra na mesma pilha e só trata `Esc` e foco quando é o
  topo: sem isso, o `Esc` do painel sobe pela árvore do React através do
  portal e fecha os dois.
- **A central de notificações do sino não é slide-over**: é o painel de cards
  flutuantes (`padroes-de-interacao.md`), porque é leitura e triagem rápida, sem formulário.
- **O balão de notificação espera o diálogo fechar.** Com slide-over, modal do
  card, confirmação, busca global, lightbox ou a gaveta do menu aberta, a
  notificação nova só atualiza o número do sino. O balão aparece quando o último
  diálogo fecha, com os sete segundos inteiros, e no máximo quatro por vez. Menu
  e popover não seguram o balão.
  - Ao abrir o sistema não há balão: o que chegou na ausência aparece só no
    número do sino e na lista.
  - Abrir a lista do sino descarta os balões, sem marcar nada como lido.
  - Outro aviso passageiro que cubra conteúdo segue a mesma regra, com
    `useHaDialogoAberto()` (`componentes.md`).
- **Formulário com vários campos não mora em popover.** O slide-over é o padrão;
  o popover é para **escolha atômica** — um valor, uma data, um emoji, uma
  entrada rápida de um campo (§4.24). A linha divisória é prática, não estética:
  popover não tem rodapé fixo de ações, não sobrevive a rolagem interna, briga
  com `overflow` de ancestrais, some ao clicar fora no meio do preenchimento e
  não empilha. Quando alguém constrói um formulário dentro dele, esses quatro
  problemas aparecem um a um e cada correção reimplementa mal um pedaço do
  slide-over. Já aconteceu com o construtor de coluna do kanban, que nasceu
  popover e migrou.
  **Sinais de que é slide-over**: mais de dois campos; precisa de Cancelar +
  Salvar; o conteúdo pode crescer; abriria um sub-fluxo.
- **Slide-over aninhado (empilhado).** Um sub-fluxo dentro do slide-over pode
  abrir **outro** slide-over por cima (ex.: botão "Permissões" no cadastro do
  colaborador abre a matriz de permissões). O componente suporta empilhamento
  nativamente: renderize o segundo `<SlideOver>` **como descendente** do
  conteúdo do primeiro (a ordem no DOM garante o empilhamento visual). Regras:
  `Esc` e clique no scrim fecham **apenas o painel do topo**; o painel de baixo
  permanece montado por trás do scrim; o scroll do `body` só é restaurado quando
  o **último** painel fecha; o foco vai ao painel do topo e retorna ao gatilho ao
  fechar. Ao concluir o painel aninhado, ele fecha e devolve o controle ao painel
  de baixo para finalizar a operação. Prefira o aninhamento ao **Wizard** (§5.3)
  quando o sub-fluxo é opcional/independente (não um passo obrigatório do mesmo
  formulário).

#### Menu de ações no cabeçalho

Premium-design v0.26.0 (change `almoxarifado-item-painel-layout`).

- **O que é**: a prop opcional `menu` do `SlideOver` recebe grupos de ações
  (`GrupoMenuAcoes[]`) e põe, no canto direito do cabeçalho, um botão "⋯" com
  nome acessível **"Mais ações"**, **imediatamente à esquerda do "×"**. O
  título continua à esquerda. Ao acionar, abre o `MenuAcoes` (§4.37) logo
  abaixo do botão, alinhado à direita dele.
- **Visual**: o "⋯" usa exatamente as classes do "×" (32px, sem borda,
  `--premium-gray`, hover `--premium-bone` com texto `--premium-ink`), com
  `gap-1` entre os dois, para lerem como um par. Aberto, fica com o fundo
  `--premium-bone`. O alvo de 32px acompanha o "×" existente; subir os dois
  para 40px mudaria a altura de todos os cabeçalhos e fica como pendência.
- **Quando usar**: ações sobre o registro aberto que não são a tarefa
  principal do painel e que poluiriam o corpo ou o rodapé: estoque, foto,
  arquivar, duplicar, exportar. No detalhe do item do Almoxarifado, o menu tem
  os grupos **Unidades** (manutenção, entrada, baixa) e **Item** (foto e
  arquivar, este como perigo).
- **Quando não usar**: a ação principal do painel (fica no rodapé ou no corpo,
  à vista); ação que o usuário faz quase sempre que abre o painel; formulário
  em edição (o rodapé já tem Cancelar e Salvar). Com uma ação só, prefira um
  botão com rótulo no corpo.
- **Teclado e fechamento**: os do §4.37. O ponto específico do painel: **Esc
  com o menu aberto fecha só o menu** e o foco volta ao "⋯"; um segundo Esc
  fecha o painel. O clique fora (inclusive no scrim) também fecha só o menu.
- **Permissão**: o menu é dica visual. Mostre-o só para quem pode agir (no
  Almoxarifado, `ALMOXARIFADO:escrita`) e mantenha a validação nas actions.
- **Retrocompatível**: sem `menu`, ou com grupos vazios, o cabeçalho fica
  exatamente como antes. `headerActions` continua existindo, ao lado do
  título, para controles de estado (toggle), não para menus.

### 4.10 Confirm dialog — [`confirm-dialog.tsx`](https://github.com/agenciapremium/tasks/blob/main/src/components/ui/confirm-dialog.tsx)

- Diálogo central, raio `--r-xl`, sombra `--sh-lg`.
- Título 18/700, descrição 13.5/normal `--premium-steel`.
- Ações: ghost à esquerda, ação destrutiva no `Button variant="danger"` (`--alert-solid`; não usar yellow para destrutivo).
- Teclado: `Esc` cancela em qualquer foco. `Enter` confirma, menos com o foco em outro botão do diálogo (Enter ativa o próprio botão: em "Cancelar", cancela) e num campo de várias linhas (`Textarea` ou elemento editável do `children`): ali Enter quebra a linha, e Ctrl+Enter (Cmd+Enter no macOS) confirma. Se o diálogo mostrar dica de teclado e tiver campo de várias linhas, a dica diz "Ctrl+Enter confirma".

### 4.11 Avatar e avatar stack

- Avatar: círculo, fundo colorido (por iniciais ou cor do departamento), iniciais em **preto bold**.
- Tamanhos: 20px (timeline), 26px (chip/stack), 34–36px (sidebar/comentário), 44px (Entregas).
- **Stack**: `margin-left: -7px` a partir do segundo, **borda branca 2px** para separar.
- Cor de fundo derivada de hash do nome ou explicitamente vinda do `Colaborador.cor`.

### 4.12 Calendário widget

- Cabeçalho com mês + navegação (chevrons em quadrado bordado).
- Grade 7 colunas, dias de semana em 10px / 700 / gray.
- Dia: `padding 7px`, raio `--r-sm`, hover bg bone.
- `today`: fundo preto + texto amarelo + 700.
- `has` (tem item): dot 4px âmbar abaixo do número (amarelo se também `today`).
- `muted`: dias de outro mês, cor `--premium-silver`.
- **Posicionamento (popover/portal)**: o calendário e demais popovers ancorados
  (seletor de pessoas, multi-select, dropdowns da FilterBar, prazos do workflow)
  usam o helper único
  [`popoverPos`](https://github.com/agenciapremium/tasks/blob/main/src/lib/popover-pos.ts). O painel fica **colado ao gatilho**, a 6px: abrindo
  abaixo, o topo encosta na base do gatilho; abrindo acima, a base encosta no
  topo do gatilho (ancorado por `bottom`, nunca por um topo calculado com a
  altura estimada, que deixava lista curta solta longe do campo). Abre abaixo por
  padrão e faz **flip** para cima quando falta espaço abaixo para a altura
  estimada e há mais espaço acima. Sem espaço para a altura estimada, o painel
  **não é deslocado**: ganha `maxHeight` com o espaço disponível (mín. 120px) e
  rola por dentro; com espaço de sobra vale o `max-h-*` do próprio painel.
  **Clamp** horizontal com margem mín. de 8px nas duas bordas.
- **Entrada por teclado (`variant="field"`)**: o campo de formulário tem **três
  segmentos `dd` / `mm` / `aaaa`** com **auto-avanço** (digitou o dia, o foco
  pula para o mês) — o usuário pode **digitar** a data em vez de navegar o
  calendário. O painel abre pelo **ícone de calendário** e por **`ArrowDown`**.
  Uma data completa e válida comita o valor (ISO `yyyy-mm-dd`); segmentos
  incompletos/inválidos revertem no blur; esvaziar tudo limpa. O
  `variant="inline"` (chips, ex.: período do FilterBar) permanece **somente
  clique**, sem digitação.

### 4.13 Comentários e menções

- Linha `.cmt`: avatar 34 + bloco. Header: nome bold + timestamp 11/gray.
- Corpo 13.5/1.55 / `--premium-steel`.
- Menção: chip `@Nome` em `--info` sobre `--info-bg`, raio `--r-sm` — apenas
  destaque visual, **não clicável**. Render em
  [`comentario-body.tsx`](https://github.com/agenciapremium/tasks/blob/main/src/components/demandas/comentario-body.tsx); o texto
  é persistido na forma canônica `@[colaboradorId:Nome]`.
- Caixa de input: borda mist + botão enviar à direita. Ao digitar `@`, abre
  dropdown filtrável de colaboradores elegíveis (equipe do projeto + responsáveis
  das etapas) — [`comentario-input.tsx`](https://github.com/agenciapremium/tasks/blob/main/src/components/demandas/comentario-input.tsx).
  Item ≥ 40px, foco visível, navegação ↑/↓/Enter/Esc/Tab.
- **Resolvido** (change `demandas-comentarios-novidades-resolucao`): selo pill
  `--success-bg` / `--success` com "Resolvido por Fulano" no header da linha, e
  ação Resolver/Reabrir de 40×40 sempre visível (não escondida no hover, ao
  contrário de editar/excluir): é a ação principal da aba e precisa alcançar
  teclado e toque. Sem diálogo de confirmação — toast com "Desfazer" (§4.19);
  a falha vai para `FormErrorBanner` no próprio comentário, nunca para toast
  (§5.8). Ambas em
  [`comentario-body.tsx`](https://github.com/agenciapremium/tasks/blob/main/src/components/demandas/comentario-body.tsx).
- **Seção de resolvidos**: os em aberto vêm em ordem cronológica; abaixo, um
  botão "N resolvidos" (≥40px, `aria-expanded` + `aria-controls`) abre um
  `Expansivel` fechado por padrão. O rótulo da aba conta o que está em aberto
  ("Comentários · 3 em aberto"), nunca o total.
- **Badge de comentários não vistos** no card do kanban e na célula "Demanda" da
  tabela: pílula `--danger-bg` / `--danger`, 18px de altura, "9+" acima de nove,
  `aria-label` descritivo, sem animação. Ao lado dele, o contador cinza de
  comentários em aberto (ícone `MessageSquare` + número). Ambos em
  [`demandas-kanban.tsx`](https://github.com/agenciapremium/tasks/blob/main/src/components/demandas/demandas-kanban.tsx)
  (`BadgeNovidades`). Fica no rodapé do card, e não no canto superior direito
  como em Quadros, porque ali as datas da etapa já ocupam o espaço.

### 4.14 Histórico (timeline vertical)

- Lista `.hist` com items `.hist-i`: bolinha 30px com ícone (cor semântica do tipo
  de evento) + texto + timestamp 11/gray.
- Linha vertical 2px liga as bolas (`::before`).

### 4.15 Empty state — [`empty-state.tsx`](https://github.com/agenciapremium/tasks/blob/main/src/components/ui/empty-state.tsx)

- Centralizado, ícone 38px `--premium-silver`, título 14/500, descrição 12/gray,
  CTA `btn-ghost btn-sm` (opcional).
- Para upload/drop area usar borda tracejada: `border: 2px dashed var(--premium-mist)`.

### 4.16 Callout / nota

- `.note`: fundo `--yellow-50`, borda `--gold`, ícone âmbar, texto 11.5/gray.
- Usado para dicas contextuais ("Ao solicitar, uma etapa Ajuste entra no workflow…").

### 4.17 Banner admin

- `.adm-banner`: fundo `--premium-ink`, texto branco, quadrado amarelo com
  cadeado à esquerda. Usado em telas restritas (Entregas).

### 4.18 FAB — botão de ação flutuante — [`fab.tsx`](https://github.com/agenciapremium/tasks/blob/main/src/components/ui/fab.tsx)

- **Entrada de criação** do shell autenticado, fixo no canto inferior direito
  (`fixed`, offset 1.5rem + `env(safe-area-inset-*)`), redondo 56px, no estilo do
  botão primário amarelo com `--sh-gold` e ícone `plus` (§4.1, §6). Cores de
  marca **fixas** nos dois temas; rótulos/itens sobre `--c-surface`.
- **Conjunto estático**, igual em todas as telas: principal **Criar demanda** e
  atalhos **Criar atividade**, **Criar projeto** e **Criar evento** (evento na
  agenda Google; ordem fixa em
  [`fab-actions.ts`](https://github.com/agenciapremium/tasks/blob/main/src/lib/fab-actions.ts)). A primeira ação permitida vira a
  principal; as demais ficam acima. Como o FAB é a entrada de criação, as telas
  **não** repetem botões "Nova atividade"/"Novo projeto"/"Novo evento" próprios.
- **Revelação minimalista**: por padrão mostra só o botão principal; os atalhos
  (44px + rótulo) se revelam ao **passar o mouse**/foco no desktop e ao **tocar**
  no mobile (onde a principal vira o primeiro item do dial). O `plus` não vira `x`.
- **RBAC**: a visibilidade vem da **matriz de permissões** (`fab-actions.ts` +
  `can()` de `permissoes.ts`): "Criar demanda" exige **escrita em DEMANDAS**;
  "Criar projeto", **escrita em PROJETOS**; "Criar atividade" é de qualquer
  usuário; "Criar evento" exige escrita em **AGENDA_GOOGLE** **e** a escrita da
  integração operante (organizador
  configurado + DWD), resolvida no servidor (mesmo gate do "Novo evento" do
  calendário) — sem isso a ação some. Sem nenhuma criação permitida, o FAB não
  renderiza. O FAB existe só no shell autenticado (ausente no portal `/aprovar`).
- **Acionamento**: no desktop o clique no principal cria direto; em qualquer caso
  o botão abre o slide-over de criação correspondente (§4.9). Os formulários são
  autocontidos
  ([`nova-demanda-slide-over`](https://github.com/agenciapremium/tasks/blob/main/src/components/demandas/nova-demanda-slide-over.tsx),
  [`nova-atividade-slide-over`](https://github.com/agenciapremium/tasks/blob/main/src/components/atividades/nova-atividade-slide-over.tsx),
  [`novo-projeto-slide-over`](https://github.com/agenciapremium/tasks/blob/main/src/components/projetos/novo-projeto-slide-over.tsx),
  [`evento-google-slide-over`](https://github.com/agenciapremium/tasks/blob/main/src/components/pessoas/evento-google-slide-over.tsx)),
  montados pelo [`fab-shell`](https://github.com/agenciapremium/tasks/blob/main/src/components/layout/fab-shell.tsx). O contexto
  do evento (agendas ativas + recursos do Meet + colaboradores) é resolvido no
  layout autenticado e injetado no shell.
- **Arrastável**: o usuário clica e segura o botão principal para **mover o FAB**
  pela tela (alcança algo embaixo dele). A posição persiste em `localStorage`,
  é limitada à viewport e um arraste **não** dispara a criação (clique suprimido).
  Por isso o `main` **não reserva** espaço para o FAB — usa respiro simétrico
  (`py-[26px]`), e o board do Kanban desconta só `topbar+pt+pb` (§4.6).
- Acessível: alvo ≥44px, foco visível, `aria-label`/`title` em cada botão e
  navegação por `Tab`/`Enter` na ordem do DOM.

#### 4.18.1 Variação: FAB contextual por tela (padrão próprio reconhecido)

O FAB acima é **global**: o mesmo conjunto em todas as telas, montado pelo
shell. Num sistema **sem criação global**, em que toda criação pertence ao módulo
da tela (cadastros de um painel administrativo), o FAB é **contextual**: cada
tela monta o seu. Uso de referência: o painel do **Biolink Premium**
(`agenciapremium/biolink-premium`, change `saas-08-panel-screen-patterns`), com
"Nova farmácia", "Novo serviço", "Nova oferta", "Novo banner" etc.

- **O que não muda**: anatomia, cores, revelação do dial, toque, teclado
  (`aria-haspopup="menu"`, ↑/↓, `Esc` devolvendo o foco), arraste com posição em
  `localStorage` (uma posição para todas as telas), some com o drawer aberto,
  `prefers-reduced-motion`. A entrada de criação continua **única**: a tela não
  repete "Novo X" na topbar, no `PageHeader.actions`, na `FilterBar` nem no
  estado vazio (que aponta para o botão +).
- **Montagem**: o componente cliente da tela renderiza **um** `<Fab principal
  secundarias />`, e os slide-overs de criação vivem na própria tela, ao lado da
  lista que eles atualizam. O `PageHeader` (que pode ser server) não carrega o
  FAB.
- **Conjunto**: a principal é a criação mais comum do módulo; as secundárias são
  as outras criações **da mesma tela** (ex.: na página da oferta, "Novo produto"
  com "Nova ocorrência" e "Importar planilha"; no biolink, "Novo botão" com "Nova
  rede social"). A principal pode depender do estado da tela (sem ocorrência
  selecionada, "Nova ocorrência" vira a principal), mas nunca muda de lugar.
- **RBAC**: o FAB segue a permissão de escrita do módulo da tela; sem escrita, ou
  sem nenhuma criação na tela, não renderiza. Telas sem criação (métricas,
  auditoria, configuração do sistema) não têm FAB.
- **Consequência na barra (§3.4)**: como o FAB já é a criação local da tela, a
  zona de contexto nunca tem criação. Ela guarda todas as ações da tela,
  só-ícone e lado a lado: utilidades e secundárias em `neutro` (exportar, ver no
  site, copiar link, liberar) e a ação principal da tela em `destaque` (Salvar,
  Abrir painel), por último. Não há linha de ações com botões de texto abaixo
  da topbar: tela sem filtro nem aba tem a barra só com os ícones à direita, e
  abas de seção por rota entram em pílula na zona de views, como as abas do
  detalhe de projeto.
- **Não misture** os dois modos no mesmo sistema: ou o shell monta um FAB global
  em todas as telas, ou cada tela monta o seu.

### 4.19 Toast — feedback transitório — [`toast.tsx`](https://github.com/agenciapremium/tasks/blob/main/src/components/ui/toast.tsx)

- **Feedback transitório e não bloqueante** para ações concluídas (item
  copiado, registro salvo/arquivado). **Posição fixa no topo central**, abaixo da
  topbar (offset 76px), `aria-live="polite"` + `role="status"` — anuncia sem
  roubar o foco.
- **Visual de marca**: **fundo escuro** da paleta Premium (`--premium-ink` /
  `--brand-ink`, escuro fixo nos dois temas, §2.7) com **ícone e detalhes em
  amarelo** (`--yellow`/`--gold`) e a mensagem legível sobre o escuro; **conteúdo
  centralizado na vertical**. A variante muda só o **acento/ícone**, não o fundo.
  Contraste do texto ≥ AA (§7). Cores só por token (sem hex).
- **Variantes**: `success`, `info`, `warning` (cores só por token: par
  `--success`/`--info`/`--warning` + `-bg`; ícone lucide `check-circle` / `info`
  / `alert-triangle`, §6). **Erro de submit não usa toast** — vai para banner
  inline (§5.8).
- **Comportamento**: auto-dismiss em **4s**, **pausa ao passar o mouse**/foco,
  empilha em fila (máx. 3 visíveis), dispensável pelo botão `x`. Respeita
  `prefers-reduced-motion` (sem animação de transform/opacidade).
- **Undo opcional**: ações reversíveis podem passar `action: { label: "Desfazer",
  onClick }` e executar a ação na hora, oferecendo o desfazer dentro dos 4s — em
  vez de confirmar antes. Ações destrutivas irreversíveis continuam no
  `ConfirmDialog` (§4.10).
- **Uso (não instanciar direto)**: dispare pelo hook central
  [`useToast`](https://github.com/agenciapremium/tasks/blob/main/src/lib/hooks/use-toast.ts) — `toast.success("Cliente salvo.")`.
  Requer `ToastProvider` (montado no shell autenticado).

### 4.20 Hooks de feedback central — `useToast` / `useConfirm`

- [`useToast`](https://github.com/agenciapremium/tasks/blob/main/src/lib/hooks/use-toast.ts): única forma de disparar toasts
  (§4.19), sem prop drilling.
- [`useConfirm`](https://github.com/agenciapremium/tasks/blob/main/src/lib/hooks/use-confirm.tsx): confirmação imperativa sobre o
  `ConfirmDialog` (§4.10) — `const ok = await confirm({ title, message,
  confirmLabel })`. Resolve `true`/`false`; ação destrutiva em `danger`. Para
  fluxos que precisam **exibir erro de falha e permanecer abertos**, use o
  `ConfirmDialog` controlado direto com a prop `error` (banner inline embutido).
- [`FormErrorBanner`](https://github.com/agenciapremium/tasks/blob/main/src/components/ui/form-error-banner.tsx): banner de erro
  inline padrão (§5.8).

### 4.21 Colapsável / accordion — [`accordion.tsx`](https://github.com/agenciapremium/tasks/blob/main/src/components/ui/accordion.tsx)

- Bloco expansível por seção, controlado pelo pai (`open`/`onToggle`) — permite
  regras como "só o mais recente expandido". Usado na aba Layouts (cada layout =
  um bloco).
- **Cabeçalho** é um `<button aria-expanded>` que cobre o título + chevron
  (alvo ≥ 44px, foco visível, Enter/Espaço alternam). Ícone `chevron-down`
  (§6) rotaciona 180° no estado aberto, com `transition` suprimida sob
  `prefers-reduced-motion`. Ações e metadados (links, contagem, selo de versão)
  ficam **ao lado** do gatilho — nunca aninhados dentro do `<button>` (HTML
  inválido).
- **Corpo** monta/desmonta no `open` (`aria-controls`). Cabeçalho em
  `--premium-paper`, moldura `--premium-mist`, superfície `--c-surface`; cores só
  por token (§2.2). Resolve tema claro/escuro pelos tokens (§9).

### 4.22 Visualizador em tela cheia / lightbox — [`lightbox.tsx`](https://github.com/agenciapremium/tasks/blob/main/src/components/ui/lightbox.tsx)

- Overlay full-viewport (`role="dialog"`, `aria-modal`) para ver um material em
  tela cheia. Fundo escuro **fixo** (`bg-black/90` — exceção §2.7: mídia em tela
  cheia pede fundo escuro nos dois temas); moldura/controles em `--c-surface`.
- **Documento** (PDF, Office e Google nativos) no contexto da demanda abre no
  cartão de documento (§4.35), com Abrir, Baixar e Abrir no Drive, no lugar de
  "Tipo de arquivo não suportado para preview."; formato fora da lista segue
  não suportado.
- **Imagem** com zoom (botões `zoom-in`/`zoom-out`/reset) e arrastar para deslocar
  quando ampliada; **vídeo/áudio** pelo leitor próprio
  ([`drive-media-viewer.tsx`](https://github.com/agenciapremium/tasks/blob/main/src/components/ui/drive-media-viewer.tsx));
  formato não-web cai para a rendição do Drive. Ícone `maximize` (§6) sinaliza a
  ação na miniatura.
- **Navegação** anterior/próximo por botões e setas `←`/`→`, restrita ao conjunto
  passado (na aba Layouts, só os materiais **daquele** layout). Contador
  `i / n`. Fecha por `Esc`, scrim e botão; foco gerenciado (foca o diálogo ao
  abrir, devolve ao gatilho ao fechar; alvos ≥ 40px, §7). Carregamento da grade
  com skeleton (§5.7). Respeita `prefers-reduced-motion`.
- **Fechar pelo fundo (scrim)** ([`use-fechar-pelo-fundo.ts`](https://github.com/agenciapremium/tasks/blob/main/src/lib/hooks/use-fechar-pelo-fundo.ts)).
  - **O que é fundo.** O wrapper da mídia ocupa o palco inteiro, então o fundo é **marcado** (`{...FUNDO}`): a raiz, a faixa do cabeçalho, o palco e o wrapper de cada palco. A mídia, os cartões e os controles nunca recebem a marca. O que não foi marcado não fecha, então um palco novo sem a marca só deixa de fechar ali, nunca fecha por engano.
  - **Quando fecha.** O clique fecha só quando **começa e termina** no fundo. O navegador entrega o clique ao ancestral comum quando o `pointerdown` e o `pointerup` caem em elementos diferentes. Sem essa regra, selecionar o nome arrastando até o cabeçalho, ou apertar no cartão e soltar fora dele, fecharia o visualizador.
  - **O que não fecha:** o clique no arquivo (imagem, vídeo e seus controles, PDF) e nos controles. Vale também na tela cheia do portal.
- **A mídia cabe inteira no palco — a altura mora no wrapper.** O palco é
  `flex-1` numa coluna `fixed inset-0`, e o wrapper direto da mídia leva
  `flex h-full w-full items-center justify-center overflow-hidden`. O `h-full`
  não é decorativo: `max-height` percentual contra pai de **altura indefinida**
  computa como `none` por spec CSS, e aí um vídeo vertical de 1080×1920 renderiza
  no tamanho natural e o `overflow-hidden` do palco **corta** o que sobra. Dar
  altura definida ao wrapper é o que faz o `max-h-full` interno do leitor voltar
  a significar "100% do palco".
- **Não passe classe de tamanho ao leitor de mídia.** Ele já traz
  `max-h-full max-w-full`; mandar `max-h-[80vh] max-w-[90vw]` por cima não
  substitui nada — `cn()` é join puro (§2.8) e as duas ficam, com o desempate
  na ordem do CSS gerado. Com o wrapper definido, o default interno já é o
  comportamento desejado. Vale igual no fallback de imagem que falhou.
- **Origem por URL** ([`midia-origem.ts`](https://github.com/agenciapremium/tasks/blob/main/src/lib/midia-origem.ts)). Além do contexto do proxy do Drive, o visualizador aceita URLs prontas por arquivo (`{ urls }`: original, miniatura, abrir e baixar), para arquivos fora do proxy do Drive, como os materiais de apoio da demanda, no Vercel Blob ou num proxy próprio. Os usos com contexto do Drive não mudam. Só na origem por URL:
  - **PDF no palco**: o leitor de PDF do navegador num `<iframe title="PDF: {nome}">`, no wrapper de altura definida, com largura máxima de 1100px. O PDF precisa vir do **mesmo domínio**, porque o Vercel Blob serve tudo com `x-frame-options: DENY`. Abaixo de 768px, onde o PDF embutido não funciona (Android) ou mostra só a primeira página (iOS), o palco mostra o cartão sem preview, com "Abra o PDF em nova guia para ler neste aparelho.";
  - **ações no cabeçalho**: "Abrir em nova guia" (`external-link`) e "Baixar" (`download`) antes do contador, como links de 40×40 no estilo dos controles, com `Tooltip` (§4.34) e nome acessível com o nome do arquivo;
  - **cartão sem preview**: o formato sem preview mostra, em vez do aviso, um cartão em `--c-surface` com o ícone (`file-text` no PDF, `file-question` nos demais), o nome, "Este formato não tem preview." e os botões "Abrir em nova guia" (`ghost`) e "Baixar" (`dark`), em `<a>` com `buttonVariantClasses` (§4.1), alvo de 40px e o foco do link-botão;
  - **imagem sem miniatura**: quando o original falha, vai direto ao estado de erro.

### 4.23 Breadcrumb — navegação hierárquica — [`breadcrumb.tsx`](https://github.com/agenciapremium/tasks/blob/main/src/components/ui/breadcrumb.tsx)

- **Substitui o "Voltar"** nas telas de detalhe com hierarquia (ex.: Projetos →
  nome do projeto → demanda). Renderizada **uma única vez na topbar**, logo
  abaixo do subtítulo, na variante `compact` (componente `Breadcrumbs` do
  shell, change `breadcrumbs-todas-as-telas`): a trilha deriva da rota pelo
  mapa (`src/lib/nav/breadcrumb-map.ts`) ou é sobrescrita pela prop
  `breadcrumb` do `PageHeader` (rótulos dinâmicos de detalhe); trilhas de 0–1
  item não renderizam.
- Recebe `items: { label, href? }[]`: níveis intermediários são **links**
  navegáveis; o **último** é o item atual (texto, sem link). Separador
  `chevron-right` (14px, §6). Props opcionais: `trailing` (elemento inline após
  o último item, ex.: copiar link) e `compact`.
- **Compacto e próximo do header:** variante padrão em 12px (`mb-2`); a
  `compact` da topbar em 10px, linha única com truncamento — **sem**
  `min-h-[40px]` por item (altura natural + `py` pequeno para a área de
  clique). Trilha enxuta, colada ao título.
- Cores só por token: links `--premium-steel` → hover `--premium-ink`; atual
  `--premium-ink`. Tema claro/escuro pelos tokens (§9).
- Acessível: `<nav aria-label="Trilha de navegação">`, item atual com
  `aria-current="page"`, foco visível e área de clique adequada via espaçamento
  interno (§7) — mesmo com a trilha compacta. pt-BR acentuado.

### 4.24 Entrada rápida — popover/dialog compacto de input

- Padrão para **coletar um dado curto na hora** (ex.: apontamento de horas),
  sem abrir um formulário inteiro. Pode ser **popover ancorado** ao gatilho **ou
  dialog compacto** (reusando `ConfirmDialog` §4.10 com corpo customizado).
- Campos claros e rotulados (ex.: **Horas** / **Minutos**), nos tokens da marca
  (`Input` §4.8); **rodapé de ações padrão** (Cancelar à esquerda, primária à
  direita). A **ação primária fica desabilitada enquanto o valor for inválido**.
- Foco inicial no primeiro campo, `Esc` cancela, alvo ≥ 40px, contraste AA, dark
  mode por token, respeita `prefers-reduced-motion`. Erro em banner inline (§5.8).

### 4.25 Bloco de código — [`code-block.tsx`](https://github.com/agenciapremium/tasks/blob/main/src/components/ui/code-block.tsx)

- **Bloco de código legível com realce de sintaxe e botão de copiar**, usado na
  documentação pública de integração (`/docs`, capability
  `docs-publicas-integracao`) para exemplos em `curl`, JavaScript e JSON.
- **Realce** por um tokenizador leve próprio
  ([`code-highlight.ts`](https://github.com/agenciapremium/tasks/blob/main/src/components/ui/code-highlight.ts)) — sem
  dependência externa. As cores de sintaxe vêm de **tokens de code theme**
  (`--code-bg/fg/keyword/string/number/comment/property/punct` em
  `globals.css`), calibrados claro/escuro (§9); **nenhum hex no componente**
  (§11). Linguagens: `bash`, `json`, `javascript` (`text` = sem realce).
- **Copiar**: botão (alvo 40px, foco visível, `aria-label` pt-BR) copia o
  conteúdo bruto e dispara `useToast` (§4.19/§4.20) — `toast.success("Copiado.")`;
  falha de cópia vira `toast.warning(...)` sem perder o conteúdo. Requer
  `ToastProvider` na árvore.
- Cabeçalho com rótulo da linguagem; `<pre>` com rolagem horizontal fina
  (`.code-scroll`), `whitespace-pre` preservando indentação. Respeita AA (§7).

### 4.26 Seletor de emoji — [`emoji-picker.tsx`](https://github.com/agenciapremium/tasks/blob/main/src/components/ui/emoji-picker.tsx)

- **Picker completo de emojis** (busca, categorias, tom de pele, i18n pt) para
  reações — usado nos comentários dos Quadros (interno e portal) e no mural de
  avisos. Encapsula a lib **emoji-mart** (dataset local, emojis nativos — a
  seleção devolve o **caractere unicode**); **nenhum consumidor importa
  `emoji-mart` diretamente**, só este wrapper (capability `emoji-picker`).
- API: `onSelect(emoji: string)`, `frequentes?` (linha de atalhos de 1 clique —
  padrão 👍 ❤️ 😄 🎉 👀 🚀, sempre visível e também o **fallback** se o painel
  falhar ao carregar — reagir nunca quebra), `align`, `triggerLabel`,
  `triggerClassName`.
- **Carregamento sob demanda**: o painel entra por `next/dynamic` (`ssr:false`)
  só quando o popover abre (chunk próprio, fora do bundle inicial), com skeleton
  de loading. O popover usa `w-max` (abraça a grade de 7 colunas do painel).
- **Tema**: segue a classe `dark` do documento (tema ATIVO do app, não o do
  sistema), observada por `MutationObserver`; o painel vive em shadow DOM (sem
  vazamento de estilos) com sombra/raio zerados — a moldura é do popover.
- Gatilho com alvo ≥ 40px, foco visível e `aria-label`; `Esc` fecha devolvendo o
  foco. Ao exibir o emoji em chips de reação, dar **16px próprios** ao caractere
  (`text-[16px] leading-none`) — não herdar o `text-[12px]` do botão.

### 4.27 Botão de contexto só-ícone — [`context-icon-button.tsx`](https://github.com/agenciapremium/tasks/blob/main/src/components/ui/context-icon-button.tsx)

- **Padrão único** dos botões de contexto da barra de ações (§3.4, capability
  `filter-bar`). Nenhuma tela hand-rolla o estilo nem usa `Button` textual na
  zona de contexto.
- API: `icon` (LucideIcon), `label` (obrigatório — vira a **dica** e o
  `aria-label`), `variant?: "neutro" | "destaque"`, `loading?`, `disabled?`,
  `tooltipSide?` (default `bottom`), `tooltipClassName?` (classe do wrapper da
  dica, para quando o layout depende dela), passthrough de
  `aria-haspopup`/`aria-expanded` para gatilhos de popover/menu. A dica vem
  embutida (§4.34): não envolver num `Tooltip` externo.
- **Variantes**:

| Variante | Estilo | Uso |
|---|---|---|
| `neutro` (default) | Alvo ≥40×40, `--r-md`, ícone 16px em `--premium-gray`; hover `--premium-bone` + `--premium-ink`; foco `--yellow-50` | Ações contextuais comuns (link de aprovação, exportações, configurações, novo grupo) |
| `destaque` | Mesmo alvo/raio, preenchido `--c-emphasis` / `--c-on-emphasis` (par do `Button dark`); no hover o ícone fica `--brand-yellow` sobre tinta (no escuro o chip inverte para `--brand-ink`) | **Criação principal local da tela** (novo quadro, novo lançamento, novo contrato) — repouso sem amarelo; o hover assume a assinatura amarelo-sobre-tinta da marca |

- `loading` troca o ícone por spinner (`Loader2`), desabilita e expõe
  `aria-busy` — usar em ações assíncronas (ex.: exportar CSV).
- Só tokens semânticos — claro/escuro automáticos (§9). Ícones do mapeamento §6.
- **Boundary RSC**: `icon` é função e **não atravessa** page RSC → client
  serializado (lucide-react não marca ícones com `"use client"`). Em page
  Server Component, envolver num client component próprio (ex.:
  [`cadastros-button.tsx`](https://github.com/agenciapremium/tasks/blob/main/src/components/financeiro/cadastros-button.tsx)) —
  nunca renderizar o `ContextIconButton` direto na page.
- Não usar em page-heads (`PageHeader actions` mantém botões textuais) nem no
  corpo das telas — é exclusivo da zona de contexto da barra.

### 4.28 Cabeçalho de impressão — [`print-header.tsx`](https://github.com/agenciapremium/tasks/blob/main/src/components/relatorios/print-header.tsx)

- **Padrão do "Salvar PDF"** (impressão nativa, capability `relatorios-exportacao`):
  telas de relatório imprimíveis montam um cabeçalho **visível só no print**
  (`hidden print:block`) com a marca (troféu amarelo sobre `--premium-ink`),
  o nome do relatório + aba ativa, o **período por extenso** e a linha
  "Gerado em {data} por {usuário}" — datas calculadas no servidor.
- Acompanha um bloco `@media print` escopado na página (molde:
  `financeiro/relatorios` e `/relatorios`): esconde `.sidebar-root`, `header`,
  `.filter-bar-print-hide` e `.fixed` (FAB/toasts), força superfície clara
  mesmo no tema escuro e usa `break-inside: avoid`
  (classe `relatorio-print-avoid-break`) em cards e tabelas.
- Ícones do gatilho na FilterBar: `download` (CSV) e `printer` (PDF), via
  `ContextIconButton` (§4.27).

#### Cabeçalho e rodapé corridos de PDF gerado no servidor — [`ata-reuniao-template.ts`](https://github.com/agenciapremium/tasks/blob/main/src/lib/helpers/ata-reuniao-template.ts)

Documento HTML autocontido que o Chromium imprime no servidor (`page.pdf` com
`preferCSSPageSize`), como a ata de reunião. A paginação vem de **margin boxes
de `@page`**, não do `headerTemplate` do Puppeteer: o template é desenhado também
na primeira página, por cima da capa, e não imprime o fundo.

- **Primeira página:** a capa do documento faz o papel de cabeçalho.
  `@page :first` zera a margem superior e desliga as caixas de topo
  (`content: none`). O rodapé aparece em todas as páginas, inclusive na
  primeira.
- **Geometria A4:** `@page { margin: 21mm 0 16mm }`. As margens laterais são
  zero: o conteúdo tem o próprio respiro lateral (56px) e a capa sangra até a
  borda. As caixas recebem `padding` lateral de 15mm.
- **Cabeçalho (da segunda página em diante):** faixa `#000` com borda inferior
  dourada (`#FBDA25`, 1,2mm) e `margin-bottom: 7mm` de respiro. São duas
  caixas, sem `@top-center`. A caixa do centro fica sempre centrada na página e,
  com título longo, cobre a da esquerda.
  - `@top-left`, de largura fixa: `width: 61mm` mais `padding-left: 15mm`.
    Margin box é content-box, mesmo com `box-sizing: border-box` no documento.
    Leva o eyebrow dourado em caixa alta, 7,5pt bold, `letter-spacing: .2em`
    ("Ata de Reunião · Nº 014/2026").
  - `@top-right`: o título em branco, 8pt, alinhado à esquerda logo depois do
    eyebrow, e a logo branca como `background` à direita
    (`right 15mm center / auto 5mm`), reservada por `padding-right: 49mm`. O
    título é truncado no servidor (50 caracteres, com reticências): margin box
    não tem `text-overflow`, e o recorte de `overflow` vai até a borda do
    padding, por baixo da logo.
- **Rodapé (todas as páginas):** borda superior de 0,3mm `#0A0A0A` e
  `margin-top: 5mm`. Texto de 7 a 7,5pt: a marca em caixa alta à esquerda, o
  contexto ao centro em `#8A8A8A` ("Cliente · dd/mm/aaaa") e "Página X de N" em
  negrito à direita (`counter(page)` e `counter(pages)`).
- **Cores em hex**, como no resto do documento: margin boxes não herdam
  variáveis CSS. Sem token novo.
- **Texto dinâmico em `content: "..."`:** escape `\`, `"`, quebras de linha e
  `<` (como `\3C `). Um `</style>` dentro da string fecharia o `<style>` no
  parser de HTML.
- **Fonte:** a Ubuntu entra embutida em `@font-face` base64, porque o Chromium
  serverless não a tem. Ela vale também nas margin boxes.
- **Quebras de página:**
  - o título de seção fica preso ao primeiro item, num bloco
    `break-inside: avoid`, ou por `break-after: avoid` quando o que vem depois
    é uma tabela;
  - o `thead` se repete (`display: table-header-group`) e as linhas têm
    `tr { break-inside: avoid }`;
  - no impresso saem a `min-height` de folha e o respiro final, que empurrariam
    uma página em branco.

---

### 4.29 Gráficos — [`bar-chart.tsx`](https://github.com/agenciapremium/tasks/blob/main/src/components/ui/bar-chart.tsx) · [`line-chart.tsx`](https://github.com/agenciapremium/tasks/blob/main/src/components/ui/line-chart.tsx) · [`pie-chart.tsx`](https://github.com/agenciapremium/tasks/blob/main/src/components/ui/pie-chart.tsx)

- **Barras agrupadas em SVG próprio** (sem lib externa): séries com cor por
  token semântico (ex.: `--success` entradas, `--danger` saídas), grid em
  `--c-border`/`--premium-mist`, texto em `--premium-gray` — claro/escuro
  automáticos. Usado nos relatórios financeiros (fluxo de caixa, previsão).
- **Acessibilidade**: `role="img"` com descrição; cada barra tem `<title>`
  (tooltip nativo); os dados completos devem estar numa tabela adjacente —
  o gráfico é resumo visual, nunca a única fonte (§7).
- **Responsivo** por `viewBox` com rolagem horizontal quando há muitas
  categorias. Valores do eixo formatados pelo chamador (ex.: moeda compacta
  pt-BR via `Intl.NumberFormat`; `formatarValor` no `LineChart`).
- `line-chart.tsx` e `pie-chart.tsx` seguem as mesmas regras (tokens, `role="img"`
  + `descricao`, tabela adjacente como fonte); animações de entrada em §2.6.

### 4.30 Texto expansível / "ver mais" — [`texto-expansivel.tsx`](https://github.com/agenciapremium/tasks/blob/main/src/components/ui/texto-expansivel.tsx)

- Colapsa qualquer conteúdo (`children`: texto plano ou HTML rico) a uma prévia
  de altura limitada e alterna com um botão "ver mais"/"ver menos" no canto
  inferior direito. Usado na descrição do card (leitura **e** edição) e no corpo
  dos comentários/atividade do modal de Quadros (visão interna e portal).
- **`expandirAoFocar`** (opt-in): para conteúdo **editável** (ex.: `RichEditor`
  da descrição), expande ao receber foco — clicar no campo para editar abre por
  completo, sem o clamp cortar a área de edição. O `overflow-hidden` é aplicado
  **só quando recolhido**, para não clipar o anel de foco nem o popover de link.
- **Detecção de transbordo** medindo `scrollHeight` contra `alturaRecolhida`
  (px) via `ResizeObserver` — recalcula quando a largura muda (modal/janela) e
  só exibe o botão quando o conteúdo realmente transborda. Mede em px (não
  `line-clamp`) para funcionar igual no texto plano (`whitespace-pre-wrap`) e no
  Markdown multi-bloco (`.md-view`).
- **Botão** reusa [`button.tsx`](https://github.com/agenciapremium/tasks/blob/main/src/components/ui/button.tsx) (`ghost`/`sm`,
  chevron §6, `aria-expanded` + `aria-controls`, alvo ≥ 40px, foco visível).
  Gradiente de **fade** na base recebe a cor de fundo do bloco por prop
  (`fadeColor`, token semântico — ex.: `--premium-bone` na descrição,
  `--c-surface` no comentário); sem hex, claro/escuro pelos tokens (§2.2, §9).
  A prop `acoes` renderiza ações do consumidor na mesma linha do "ver mais",
  alinhadas à direita (ex.: o "Salvar" da descrição em edição).

### 4.31 Presença "quem está vendo" e digitação — [`presenca-avatares.tsx`](https://github.com/agenciapremium/tasks/blob/main/src/components/ui/presenca-avatares.tsx) · [`digitando-indicador.tsx`](https://github.com/agenciapremium/tasks/blob/main/src/components/ui/digitando-indicador.tsx)

- **Pilha de presença ao vivo** (capability `realtime-presenca-digitacao`): mostra
  os **outros** colaboradores com a mesma entidade aberta — detalhe da Demanda e
  card modal interno dos Quadros. Compõe sobre o `Avatar` (§4.11): até um limite +
  sufixo **"+k"**, anel separador em `--c-surface` (adapta ao dark, no lugar da
  "borda branca" fixa), nomes por **tooltip acessível** (hover + foco, alvo focável
  ≥ 40px). Recebe a lista **já filtrada** (sem o próprio usuário, deduplicada por
  usuário — várias abas contam como uma). **Não renderiza nada** quando vazia ou
  quando a presença está indisponível (namespace/provedor ausentes) — sem estado
  vazio visual e sem erro de console.
- **Indicador "<nome> está digitando…"**: linha efêmera junto à thread de
  comentários (Demanda e card interno), `aria-live="polite"`, três pontos que
  pulsam respeitando `prefers-reduced-motion`. Some sozinho ~5s após o último
  sinal; **nunca** carrega o texto digitado. O composer emite o sinal por prop
  opcional `onDigitando` (throttle ~3s no `useRealtimePresenca`); o composer
  compartilhado das Atividades permanece sem sinal (prop ausente).
- **Identidade só do servidor**: nome/avatar vêm do claim `info` do JWT de conexão
  (nunca do payload publicado). Só tokens semânticos; dark mode herdado do avatar.
- **Não há presença no portal do cliente** (exceção explícita à paridade
  interno↔cliente dos Quadros — decisão de produto/privacidade).

### 4.32 Views salvas — [`views-salvas-menu.tsx`](https://github.com/agenciapremium/tasks/blob/main/src/components/ui/views-salvas-menu.tsx)

- **Menu "Views" da zona de contexto** da barra (capability `views-salvas`), presente
  em toda tela que declara `telaKey`. Uma view é o **snapshot nomeado da query
  string** da tela (filtros, visão e ordenação, sem a página); aplicar é navegar
  para ela, e o link compartilhável é a própria URL. Nenhuma tela configura nada:
  quem tem `telaKey` tem views.
- Gatilho `ContextIconButton` (§4.27) com `Bookmark` (ou `BookmarkCheck` quando há
  view ativa) e **contador** de views; painel `role="menu"` com `role="menuitem"`,
  `Esc` fecha e o foco volta ao gatilho (`useDialogoFoco` não modal). A **view ativa**
  (query igual à da tela) fica com a assinatura **amarelo sobre tinta**; a **padrão**
  leva uma estrela.
- Ações de cada view abrem na própria linha, com **rótulo escrito** (definir padrão,
  renomear, copiar link, excluir), em vez de uma fileira de ícones que dependeria de
  tooltip. Nomear e renomear usam o `ConfirmDialog` (§4.10) com campo, primária
  desabilitada enquanto o nome é vazio ou duplicado e erro do servidor em banner
  inline (§5.8). Excluir é **reversível**: executa e oferece "Desfazer" no toast
  (§4.19), sem confirmação prévia.
- **Limite de 10 views por tela**, nomes únicos (comparados sem caixa nem acento) e
  gravação validada no servidor, sempre para o próprio colaborador. Uma view que
  aponta para opção inexistente (projeto excluído) continua aplicável e ganha o aviso
  discreto "Filtro indisponível".
- Só tokens semânticos, claro/escuro automáticos (§9); alvos ≥ 40px.

### 4.33 Grupo por prazo — [`grupo-prazo.tsx`](https://github.com/agenciapremium/tasks/blob/main/src/components/ui/grupo-prazo.tsx)

- Cabeçalho de uma **seção agrupada por urgência** com a lista logo abaixo:
  título em caixa alta 12/700, contagem em pílula discreta e os itens numa `<ul>`.
  Usado em "Meus cards" (buckets Em atraso → 1 dia → 1 semana → 1 mês → Sem data)
  e no bloco "Meu dia" do Dashboard (Atrasado → Hoje → Esta semana).
- **Não sabe o que é um item**: recebe os `<li>` prontos. Cada tela mantém a sua
  linha (botão que abre o modal em Meus cards, linha clicável com ação rápida no
  Dashboard) sem duplicar o markup do grupo.
- `tom` define o par título/contagem por token: `neutro` (bone + steel),
  `atencao` (`--warning-bg` + `--warning`) e `critico` (`--danger-bg` +
  `--danger`). A cor **acompanha** o rótulo textual, nunca o substitui (§7).
- `nivel` escolhe entre `h2` e `h3`, para o grupo não quebrar a hierarquia de
  cabeçalhos da página onde entra. `rodape` recebe o que vem depois da lista
  (os links "ver tudo", por exemplo).

### 4.34 Dica contextual — [`tooltip.tsx`](https://github.com/agenciapremium/tasks/blob/main/src/components/ui/tooltip.tsx)

- **A dica é o `Tooltip`; o `title` nativo não existe mais no app.** O nativo
  não aparece no foco por teclado nem no toque, ignora o tema, tem atraso que o
  desenvolvedor não controla e cada navegador o desenha de um jeito — e era
  justamente onde morava o rótulo de que a pessoa precisa (botão só-ícone, texto
  cortado). Um lint (`no-restricted-syntax`) barra `title` em elemento do DOM,
  liberando só `iframe`, `abbr`, `svg`/`<title>` do SVG e os e-mails, onde
  `title` é nome acessível de conteúdo embutido e não dica.
- 100% CSS, sem lib e sem portal: aparece no hover com **300 ms de atraso**
  (passar rápido por uma barra de ícones não faz nada cintilar) e no **foco por
  teclado na hora** — quem navega por Tab quer a dica agora. Um contêiner com
  `data-tooltip-group` zera o atraso entre ícones vizinhos depois que o ponteiro
  já passou 300 ms dentro dele, como num menu.
- O balão tem `id` e o gatilho aponta para ele por `aria-describedby` (ids já
  existentes são somados, nunca sobrescritos): o leitor de tela lê a dica como
  descrição do controle. **Dica não é nome**: botão só-ícone continua exigindo
  `aria-label`.
- Props: `label`, `side` (`right` default, `top/bottom/left`), `className`
  (wrapper), `bubbleClassName` (balão), `delay` (ms), `disabled` (desliga o
  balão sem mexer no layout) e `bloco` (wrapper vira `div`, para gatilho que não
  é conteúdo de frase, como um `h2`).
- **Texto cortado** ganha dica só quando realmente não cabe: `useTruncado`
  (`src/lib/hooks/use-truncado.ts`) mede `scrollWidth > clientWidth` e o
  consumidor passa `disabled={!truncado}`. Em texto que cabe, a dica repetiria o
  que já está na tela.
- **Balão dentro de contêiner com `overflow: hidden`** é recortado. A saída é
  tornar o wrapper `position: static`, para o bloco-contêiner do balão passar a
  ser um ancestral fora do scroller (padrão da sidebar recolhida, ver
  `componentes.md`). Onde não há saída — miniatura arredondada, barra empilhada
  — a informação vai para o nome acessível ou para um rótulo visível ao lado, e
  a dica não entra.
- Para texto longo ou conteúdo rico, não é tooltip: é slide-over ou popover.

### 4.35 Cartão de documento — [`cartao-documento.tsx`](https://github.com/agenciapremium/tasks/blob/main/src/components/ui/cartao-documento.tsx)

- **O que é**: o documento de um layout (PDF, Word, PowerPoint, Excel e Google
  Slides, Docs e Sheets) como peça visível, no palco do portal do cliente e no
  lightbox da equipe (§4.22). Capa do Drive, nome, selo do tipo (`Badge`, §4.3)
  com o tamanho, e as ações em links. Catálogo completo em
  [`componentes.md`](componentes.md#cartaodocumento--cartao-documentotsx).
- **Capa**: miniatura do Drive sobre `--c-sunken`, `object-contain`; enquanto
  carrega e na falha, o ícone grande do tipo, sem mensagem de erro.
- **Ícone e cor por tipo**, só tokens semânticos existentes: PDF `FileText` em
  `--danger`; Word `FileText` em `--info`; PowerPoint `Presentation` em
  `--warning`; Excel `FileSpreadsheet` em `--success`. O Google nativo usa a cor
  do tipo equivalente e o rótulo "Google Docs", "Google Slides" ou "Google
  Sheets". Sem token novo.
- **Ações são links** com o visual do botão (`buttonVariantClasses`, §4.1):
  Abrir (PDF e Google nativo, nova aba) e Baixar (todos); "Abrir no Drive" só
  na equipe. A principal é `primary` (Abrir quando existe), a outra `ghost`.
  Word, PowerPoint e Excel só baixam. Alvo de pelo menos 44px; rótulos
  acessíveis "Abrir {nome} em nova aba" e "Baixar {nome}".
- **Estados**: foco com borda `--premium-ink` + halo `--yellow-50`; "Abrindo..."
  ou "Preparando..." com `aria-busy` enquanto confere a resposta, sem spinner;
  sem ações antes da aprovação do cliente, com a nota "Disponível quando a peça
  chegar para a sua aprovação."; exportação grande do Google nativo (413) com
  aviso inline em `--warning-bg`; erro genérico em toast (§4.19).
- **Quando as ações valem é do servidor**: o cartão mostra o que o payload
  manda (`acoes`) e a rota de documento reaplica a mesma regra pura.
- **Na faixa de materiais** do portal, o documento entra depois das mídias, com
  a capa, o número contínuo e um selo pequeno do tipo no canto; na aba Layouts,
  a miniatura ganha a capa e o selo do tipo no lugar do ícone genérico.

### 4.36 Cartão de mídia com selos — padrão de domínio (no Tasks, [`acervo-cartao.tsx`](https://github.com/agenciapremium/tasks/blob/main/src/components/acervo/acervo-cartao.tsx))

- **O que é**: um item de mídia (foto, vídeo, arte) numa **grade de
  miniaturas**, com selos sobrepostos à imagem. Nenhum primitivo cobria "imagem
  + selos sobre ela + texto curto embaixo": o `Card` (§4.4) não tem área de
  mídia, e o cartão de documento (§4.35) é uma peça só, não uma grade. Nasce como
  **componente de domínio** (fora de `ui/`), com o padrão visual fixado aqui.
  Uso de referência: a tela do Acervo do Tasks (change `acervo-tela-curadoria`).
  Catálogo em [`componentes.md`](componentes.md#cartão-de-mídia-com-selos--padrão-de-domínio).
- **Anatomia**: o cartão inteiro é um `<button>` (abre o detalhe), com
  `aria-label` "{tipo}: {descrição}" (sem descrição, o nome do arquivo).
  Superfície `--c-surface`, borda `--c-border`, `--r-lg`, `overflow: hidden`.
  Em cima, a miniatura em **4:3** sobre `--c-sunken`, `object-fit: cover`
  (o retrato fica centralizado); embaixo, a descrição em até **2 linhas**
  (13px/500, `--c-ink`) e uma linha de metadados em 12px `--c-muted`
  (por exemplo, cliente · cenário · data).
- **Miniatura**: `<img loading="lazy" decoding="async">` com `src`
  **versionado** pela data de modificação do arquivo (cacheável como
  imutável). Sem miniatura (erro do `<img>`), o ícone do tipo (lucide, 28px,
  `--c-subtle`) e a extensão em 11px `--c-muted`, centralizados sobre
  `--c-sunken`, sem mensagem de erro.
- **Dois tipos de selo, dois desenhos**:
  - **Selo de mídia** (informação do arquivo): fundo escuro translúcido **fixo
    nos dois temas**, `bg-black/75` (ao menos 70% de opacidade), texto branco
    11px/700, `--r-sm`, altura 20px, padding 0 6px, ícone de 12px. É a mesma
    exceção do `Lightbox` (§2.7, §4.22): sobre foto, o fundo do selo é
    decidido pela foto, não pelo tema, e só o escuro opaco o bastante garante
    AA sobre qualquer imagem. Canto **inferior esquerdo**: `Play` + duração
    `m:ss` no vídeo (`h:mm:ss` a partir de uma hora); `Image` na arte. Canto
    **superior direito**: `+N` quando o item representa um grupo de parecidas,
    com `Tooltip` "N fotos parecidas".
  - **Selo de estado** (decisão sobre o item, só para quem pode vê-la): o par
    de status **opaco**, como o `Badge` (§4.3): `--danger-bg`/`--danger`
    ("Oculto", "Vetado") e `--success-bg`/`--success` ("Aprovado"), 11px/700,
    `--r-sm`, com ícone (`EyeOff`, `Ban`, `Check`). Opaco porque é texto
    colorido: translúcido, perderia o contraste sobre a foto. Canto **superior
    esquerdo**, um selo só por cartão (o motivo vai no `Tooltip`). O vermelho
    nunca é o único portador do sentido: o selo tem rótulo e ícone.
- **Estados**: hover com `--sh-md` e borda `--c-border-strong`; foco visível
  com borda `--premium-ink` + halo `--yellow-50` (`0 0 0 2px`), o mesmo do
  sistema; carregando, `Skeleton` com a mesma proporção (4:3 + duas linhas).
  O cartão inteiro é o alvo (bem acima de 40px). Selos não são clicáveis.
- **Grade**: `role="list"`, com cada cartão em `role="listitem"`;
  `grid-template-columns: repeat(auto-fill, minmax(176px, 1fr))`, gap 12px;
  abaixo de 640px, duas colunas. Mais itens por "Carregar mais" (botão no fim
  da grade, com o carregamento no próprio botão), não por paginação numerada.
  As setas não navegam a grade: o `Tab` basta. Ao fechar o detalhe, o foco
  volta ao cartão que o abriu.
- **Tema escuro**: superfície, borda, textos e o fundo da miniatura por token
  (`--c-*`); o selo de mídia é o mesmo nos dois temas (fixo, sobre a foto); o
  selo de estado usa os pares de status, que têm tom escuro próprio. Nenhum
  token novo.

### 4.37 Menu de ações — [`menu-acoes.tsx`](https://github.com/agenciapremium/tasks/blob/main/src/components/ui/menu-acoes.tsx)

Premium-design v0.26.0 (change `almoxarifado-item-painel-layout`). Peça do
catálogo `menu-acoes`, com a lógica pura de navegação na peça `menu-acoes-nav`
([`menu-acoes-nav.ts`](https://github.com/agenciapremium/tasks/blob/main/src/lib/menu-acoes-nav.ts)).

- **O que é**: um botão "⋯" que abre uma lista de ações em grupos. É o menu
  genérico do design system: serve ao cabeçalho do `SlideOver` (prop `menu`,
  §4.9) e a linhas de lista ("⋯" por linha, como "Marcar como perdido" em
  "Com quem está" no item do Almoxarifado).
- **Anatomia**:
  - **Gatilho**: por padrão, 40×40, borda `--premium-mist`, fundo
    `--premium-white`, ícone `MoreHorizontal` 18px em `--premium-steel`;
    hover com borda e ícone `--premium-ink`. `classeGatilho` troca as classes
    (o `SlideOver` passa as do "×"); `gatilho` troca o ícone. Foco visível com
    halo `--yellow-50` (`0 0 0 2px`); aberto, fundo `--premium-bone`.
  - **Painel**: portal no `body`, `position: fixed` pelo `popoverPos`,
    alinhado à **direita** do gatilho e preso à tela (abre para cima quando
    falta espaço embaixo; com altura limitada, rola por dentro). Largura
    padrão 240px. Fundo `--premium-white`, borda `--premium-mist`, raio
    `--r-lg`, sombra `--sh-md`, padding 6px, entrada `motionPreset("menu")`.
  - **Grupos**: rótulo opcional em 10,5px, maiúsculas, `tracking-wider`,
    `--premium-gray`; grupos vizinhos separados por divisória de 1px
    `--premium-mist`. Grupo vazio não aparece; menu sem nenhum item não
    renderiza nem o gatilho.
  - **Item**: 40px de altura, ícone lucide de 16px opcional, rótulo 13px em
    `--premium-ink`, hover e foco com fundo `--premium-bone`.
    **Perigo** (`perigo: true`): texto e ícone em `--danger`.
    **Desabilitado** (`desabilitado: "motivo"`): 50% de opacidade,
    `cursor-not-allowed`, `aria-disabled`, o motivo no rótulo acessível
    ("Dar baixa (Sem unidade disponível)") e numa dica (`Tooltip`, §4.34)
    abaixo do item.
- **Gatilho sobre fundo escuro** (v0.28.0): `fundoGatilho="escuro"` troca o hover e o
  estado aberto por `--c-sidebar-elevated` com texto `--brand-on-ink`. É o perfil no
  rodapé da barra lateral (§3.1).
- **API**: `MenuAcoes({ grupos, rotulo = "Mais ações", gatilho?, classeGatilho?, largura = 240, fundoGatilho = "claro" })`,
  com `grupos: { rotulo?: string; itens: { id; rotulo; icone?: LucideIcon; onSelect; perigo?; desabilitado?: string | false }[] }[]`.
- **Teclado**:
  - no gatilho, Enter ou Espaço abrem com o foco no primeiro item
    habilitado; seta para baixo abre no primeiro e seta para cima, no último;
  - dentro do menu, *roving tabindex*: setas andam entre os itens
    **habilitados** e dão a volta nas pontas; Home e End vão ao primeiro e ao
    último; o item desabilitado é sempre pulado;
  - Enter ou Espaço acionam o item: o menu fecha, o foco volta ao gatilho e
    só então a ação roda (um painel aberto por ela devolve o foco ao "⋯");
  - **Esc** fecha só o menu, com `stopPropagation` num listener nativo do
    painel, antes de a tecla chegar ao `document` (onde o `SlideOver` escuta);
    o foco volta ao gatilho. Tab também fecha e devolve o foco ao gatilho.
- **Clique fora**: uma camada transparente sob o menu recebe o clique e fecha
  só o menu; o clique não chega ao scrim do `SlideOver` nem a outro controle.
- **ARIA**: gatilho com `aria-label`, `aria-haspopup="menu"`,
  `aria-expanded` e `aria-controls`; painel `role="menu"` com o mesmo rótulo;
  grupos `role="group"` rotulados pelo título do grupo; itens
  `role="menuitem"`; divisória `role="separator"`.
- **Quando usar**: três ou mais ações secundárias sobre o mesmo registro, ou
  ações destrutivas que não devem ficar à vista o tempo todo.
- **Quando não usar**: escolha de um valor (use `Select`, §4.8); a ação
  principal da tela; uma ou duas ações (botões com rótulo); navegação (links).
  Os menus "⋯" de Quadros (`card-menu-contexto.tsx`) e de Views salvas
  (§4.32) ainda são implementações próprias e ficam de pendência para migrar.
- **Tema escuro e acessibilidade**: só tokens semânticos, claro e escuro
  automáticos (§9); itens de 40px; o gatilho do cabeçalho do `SlideOver` é a
  exceção de 32px, explicada no §4.9. A cor do perigo nunca é o único sinal:
  o rótulo diz a ação.

## 5. Padrões de interação

### 5.1 Toggle de visualização (Kanban / Lista / Tabela / Calendário)
- Sempre via `.tabs` na zona **views** da barra (entre os botões de contexto e o
  favorito — §3.4).
- Estado em `?view=kanban|lista|tabela|calendario` (ou outro `viewParam`, ex.:
  `?tab` nas abas da tela de projeto).

### 5.2 List → detalhe
- **Breadcrumb (§4.23) no lugar do "Voltar"** nas telas de detalhe com
  hierarquia — trilha compacta na topbar, com rótulos dinâmicos via prop
  `breadcrumb` do `PageHeader`.
- Card/**linha clicável na extensão inteira** (não só no nome, §4.5) abre
  **slide-over** quando é edição/visualização rápida.
- Abre **rota dedicada** (`/demandas/[id]`) quando o detalhe tem múltiplas abas
  (Briefing, Texto, Layouts, Comentários, Ajustes, Histórico).
- Detalhe em rota: layout grid `1fr 320px` (conteúdo + meta-cards laterais).

### 5.3 Wizard
- Quando criação tem 3+ campos correlacionados (contrato, modelo de workflow,
  modelo de demanda), usar wizard com passos: **Dados → Resumo → Confirmação**.
- Cada passo dentro do slide-over flutuante. Botão Avançar à direita,
  Voltar ghost à esquerda. Indicador de passos no topo (`<Steps />`).
- Para um sub-fluxo **opcional/independente** (não um passo obrigatório), prefira
  o **slide-over aninhado** (§4.9) em vez do wizard — ex.: definir a matriz de
  permissões a partir do cadastro do colaborador.

### 5.4 Batch actions
- Quando seleção múltipla está ativa em tabela, **toolbar fixa no rodapé** da
  tela exibe contagem e ações. Confirmação por `ConfirmDialog`.

### 5.5 Aprovação / Reprovação
- Aprovar = botão `btn-primary` (amarelo).
- Reprovar = botão `btn-ghost` com texto em `--danger`.
- Após reprovar, sempre exigir comentário (etapa AJUSTE).

### 5.6 Atalhos de teclado
- Registro único em [`lib/atalhos.ts`](https://github.com/agenciapremium/tasks/blob/main/src/lib/atalhos.ts), resolvido por um
  `keydown` só no `window` (`AtalhosProvider`). Atalho novo entra no registro,
  nunca num efeito próprio.
- `⌘K` / `Ctrl+K` abre busca global; `?` abre o painel "Atalhos de teclado".
- `Esc` fecha slide-over e dialogs.
- `Enter` confirma diálogos onde a ação primária está em foco.
- Sequências de duas teclas (800ms de janela): `c` + letra cria, `g` + letra
  navega, `t` + letra abre a gaveta de ferramentas (`t` `f` alterna a gaveta;
  `t` + a letra da ferramenta a expande e foca o primeiro campo dela). Criar
  respeita a permissão da ação no FAB; navegar respeita a visibilidade do item no
  menu; a gaveta é preferência do próprio colaborador, então vale para todos.
- Nada dispara com o foco em campo, seleção ou editor rico, nem com diálogo modal
  aberto. A tabela completa está em
  [`padroes-de-interacao.md`](padroes-de-interacao.md).
- Atalho sem dica visível não existe: o `kbd` aparece no rótulo do FAB e no
  tooltip do menu, com o mesmo estilo da dica de busca da topbar
  (`CLASSE_KBD`).

### 5.6.1 Ajuda contextual da tela
- `PageHeader` aceita `ajuda={ajudaDe("/rota")}`; a topbar desenha o "?" ao lado
  do título (`ContextIconButton`, alvo 40px) e abre um popover não modal com o
  texto, o link da documentação quando houver e o painel de atalhos.
- O texto vive só em [`lib/ajuda-telas.ts`](https://github.com/agenciapremium/tasks/blob/main/src/lib/ajuda-telas.ts), por
  rota, com uma a três frases: o que a tela é e qual é o próximo passo. Um teste
  cobra que toda rota do menu tenha o seu.

### 5.7 Estado de loading
- Skeletons (cinza `--premium-bone`) para listas e cards, com os blocos de
  [`skeleton.tsx`](https://github.com/agenciapremium/tasks/blob/main/src/components/ui/skeleton.tsx) (`SkeletonLinha`,
  `SkeletonCard`, `SkeletonTabela`, `SkeletonKanban`) — todos `aria-hidden` e com
  pulso sob `motion-safe`.
- Spinner amarelo apenas em ações de botão (`btn-primary` durante submit).
- Spinner full-page **proibido**: o `loading.tsx` da rota traz o skeleton da
  estrutura. O grupo `(app)` tem um genérico; as telas de uso diário têm o seu.
  Um lint barra `animate-spin` em `**/loading.tsx`.
- Para salvamento automático (edição em detalhe), o feedback é a barra de
  progresso do painel — ver §5.9 Auto-save (não usar spinner de botão).

### 5.8 Estado de erro
- Banner de erro inline (não toast) para erros de submit/ação. Use o primitivo
  [`FormErrorBanner`](https://github.com/agenciapremium/tasks/blob/main/src/components/ui/form-error-banner.tsx); erro de **campo**
  fica associado ao campo (`Input error=`).
- Erro de **rota** (a tela inteira falhou) é outra camada:
  [`ErroRota`](https://github.com/agenciapremium/tasks/blob/main/src/components/ui/erro-rota.tsx) com "Tentar de novo" e
  "Voltar para o início", alimentando os `error.tsx` de cada shell, o
  `global-error.tsx` e as telas de "Página não encontrada". Ver
  `padroes-de-interacao.md` → Erros de rota.

> **Proibido falar com o usuário pelas janelas nativas do navegador**
> (`window.alert`/`confirm`/`prompt`) — destoam da marca, ignoram o tema e
> bloqueiam a UI. Use a camada Premium: confirmação → `useConfirm`/`ConfirmDialog`
> (§4.10); feedback transitório → `useToast` (§4.19); erro → banner inline
> (acima); coleta rápida → campo em slide-over/dialog (§4.9/§4.10). Regra
> garantida por lint (`no-alert`/`no-restricted-globals`).

### 5.9 Auto-save (edição em detalhe)

**Regra de negócio.** Editar um registro **já existente** persiste
**automaticamente** — sem botão "Salvar". Botão de confirmação fica reservado à
**criação** de um novo registro e a **ações intencionais/sensíveis** (definir
senha, gerar token, ações em lote). Nunca colocar senha ou geração de credencial
em auto-save.

**Gatilhos por tipo de campo** (sempre enviando _apenas o campo alterado_, via
action parcial com Zod `.partial()` — ver `updateAtividade` /
`atividadeUpdateSchema` como referência):
- Texto livre (input/textarea): salva ao **perder o foco** (on-blur); opcionalmente
  com **debounce** enquanto digita.
- Seleção (select, data, toggle/checkbox): salva **imediatamente** ao mudar (on-change).
- Valor igual ao último salvo **não** dispara gravação.

**Feedback visual.** Barra de progresso indeterminada no topo do painel
(`SlideOver` tem a prop `loading`; superfícies fora do slide-over devem prover um
equivalente no topo da área editada). Respeitar `prefers-reduced-motion`.

**Erro.** Em falha de gravação, **reverter** o campo para o último valor salvo e
sinalizar ao usuário — nunca perder a edição em silêncio nem deixar a tela
divergente do servidor.

**Padrão técnico (não reimplementar).** Usar o hook `useAutoSave`
(`src/lib/hooks/use-auto-save.ts`) + util `debounce` (`src/lib/debounce.ts`).
Primeiro consumidor de referência: `components/atividades/atividade-detail.tsx`.

**Inventário / ordem de migração** (do menor ao maior risco):
1. ~~Demandas › abas Briefing e Texto~~ ✅ feito (`demanda-detail.tsx`,
   `updateDemanda` parcial). Editável por qualquer usuário com acesso de
   visualização à demanda; feedback via `AutoSaveBar` (superfície full-page).
2. ~~Configurações simples em slide-over~~ ✅ feito (`grupos-clientes-list`,
   `departamento-list`, `cliente-list`, `modelo-demanda-list`). Padrão: o
   slide-over de **edição** usa auto-save (sub-componente `XEditForm` com
   `useAutoSave` + `AutoSaveBar`); o de **criação** mantém o botão "Criar". As
   actions `update*` passaram a aceitar payload parcial (`schema.partial()`).
3. ~~`colaborador-list`~~ ✅ feito. Nome, e-mail, departamento, papéis, acesso,
   celular e Discord ID auto-salvam; a **senha fica fora** do auto-save (campo +
   botão "Alterar" dedicado, por ser sensível).
4. ~~`workflow-builder`~~ ✅ feito (full-page). Na **edição**, auto-save do
   workflow inteiro com **debounce (~800ms)**, gravando apenas estados **válidos**
   (título + toda etapa com nome e departamento); estados inválidos mostram
   "Pendente". A action `updateModeloWorkflow` retorna os ids das etapas para o
   cliente sincronizar e evitar churn. **Criação** mantém o botão "Salvar"
   (ação intencional + redirect). Feedback via `AutoSaveBar` + texto de status.

Para superfícies fora do `SlideOver`, usar o componente `AutoSaveBar`
(`src/components/ui/autosave-bar.tsx`) no topo da área editada.

> **Inventário concluído** — todas as superfícies de edição previstas adotam o
> auto-save (com as exceções documentadas: criação e campos sensíveis como senha).

Mantêm botão (criação/ações sensíveis): `nova-demanda-slide-over`, `projeto-grid`
(criar), `api-tokens-manager` (tokens). Cada migração adapta a respectiva `update*`
action para aceitar payload parcial.

### 5.10 Login com dois modos (senha | link mágico)

- Toda tela de login com mais de um modo de entrada usa um **toggle segmentado**
  no topo do card: `grid grid-cols-2 gap-1 rounded-[var(--r-md)]
  bg-[var(--premium-bone)] p-1`, item ativo com fundo `--premium-white` +
  `--sh-sm` + `font-bold` (mesmo visual das tabs §4.2). Rótulos: **"Entrar com
  senha" | "Entrar com link mágico"**. Alternar troca o formulário **na própria
  página** — nunca um link para outra rota.
- O link **"Esqueci minha senha"** vive **dentro do modo senha**, alinhado à
  direita logo abaixo do campo de senha (12px, `--premium-steel` →
  `--premium-ink` no hover).
- O modo mágico confirma o envio com o estado de sucesso **no próprio card**
  (círculo `--success-bg` + mensagem genérica anti-enumeração) — sem navegar.
- Vale para o `/login` interno ([login-form.tsx](https://github.com/agenciapremium/tasks/blob/main/src/app/(auth)/login/login-form.tsx))
  e para o portal de Quadros ([portal-quadros/login-form.tsx](https://github.com/agenciapremium/tasks/blob/main/src/components/portal-quadros/login-form.tsx)),
  que embute o mesmo formulário da página `/portal-quadros/entrar` (a página
  permanece por URL). Novas superfícies de login seguem este padrão.

---

## 6. Ícones (lucide-react)

- Lib: `lucide-react@1.17`.
- Tamanho default em UI: **16px**. Em sidebar 18px. Em ícones grandes (empty state) 38px.
- Cor herda do contexto; nunca colorir o `<svg>` diretamente.
- Mapeamento sugerido (manter consistência ao adicionar telas):

| Conceito | Ícone |
|---|---|
| Dashboard | `layout-dashboard` |
| Atividades | `check-square` |
| Demandas | `kanban-square` |
| Projetos | `folder-kanban` / `folder` |
| Gestão | `layers` |
| Entregas / BI | `bar-chart-3` |
| Relatórios de produtividade | `file-bar-chart` |
| Configurações | `settings` |
| Cliente | `briefcase` |
| Colaborador | `users` / `user` |
| Departamento | `layers` |
| Workflow | `git-branch` |
| Modelo de demanda | `file-stack` |
| Etapa atual | `git-commit` |
| Prazo / data | `calendar` |
| Atraso | `alert-triangle` |
| Aprovação | `eye` / `user-check` |
| Concluído | `check-circle` |
| Notificação | `bell` |
| Busca | `search` |
| Tema | `moon` / `sun` |
| Admin restrito | `lock` |
| HERMES | `sparkles` |
| Ajuste | `wrench` |
| Comentário | `message-square` |
| Layout / arte | `image` |
| Vídeo | `video` |
| Áudio | `music` |
| Adicionar | `plus` |
| Abrir em tela cheia | `maximize` |
| Expandir / recolher | `chevron-down` |
| Abrir link externo | `external-link` |
| Link de aprovação | `link-2` |
| Novo grupo (demandas) | `folder-plus` |
| Cadastros (financeiro) | `settings-2` |
| Exportar CSV | `download` |
| Salvar PDF / imprimir | `printer` |

---

## 7. Acessibilidade

- Contraste mínimo: WCAG **AA** (4.5:1 corpo, 3:1 large). Amarelo `--yellow` **não** é acessível para texto pequeno — usar somente em fundos escuros ou para fundo com texto preto.
- Todos os elementos interativos precisam de **estado de foco visível**: borda `--premium-ink` + halo `--yellow-50` (já é o padrão de input).
- Tap target mínimo **40×40px** (`icon-btn` já cumpre).
- Labels associados a inputs (`htmlFor`); placeholders **nunca** substituem labels.
- Componentes que abrem/fecham usam `role="dialog"` e foco gerenciado.
- Suporte `prefers-reduced-motion` em todas as animações.
- Texto alternativo em avatares (`aria-label="Avatar de João Silva"`).
- **Dica é `Tooltip`, nunca `title` nativo** (§4.34): o nativo não aparece no
  foco por teclado nem no toque. E dica não substitui nome: botão só-ícone leva
  `aria-label` além do balão.

---

## 8. Voz e microcopy

- **Títulos** descrevem a tela: "Minhas Demandas", não "Demandas". Pessoa do verbo é "você".
- **Subtítulos** explicam propósito em uma frase: "Tudo em que você é responsável por alguma etapa."
- **Botões**: verbo no infinitivo curto. "Nova demanda", "Confirmar e gerar cobranças", "Solicitar ajuste". Evitar "OK" / "Sim".
- **Estados vazios**: ação positiva + próximo passo. "Nenhuma demanda hoje. Que tal revisar a fila de aprovações?".
- **Erros**: o que aconteceu + o que fazer. "Não conseguimos gerar o boleto. Verifique os dados do cliente no Asaas e tente novamente."
- **Datas**: relativas para hoje/ontem ("Hoje 14h", "Atrasada há 2 dias"); absolutas a partir de 7 dias ("12 jun", "12 jun 2026").
- **Pluralização**: "1 demanda" / "2 demandas". Nunca "1 demanda(s)".
- **Travessão (`—`) não entra no texto que o usuário lê.** Separando itens ("Fulano · Vale-day off", "Fluxo de caixa · últimos 6 meses"), use **ponto médio** (`·`); marcando pausa, use **dois-pontos** quando a segunda metade explica a primeira, e **vírgula** no resto; isolando um aposto que já contém vírgulas, use **parênteses**. Em `aria-label`/`title`, **reescreva a frase** em vez de trocar o símbolo: leitores de tela anunciam `·` de forma inconsistente. A **única** exceção é o `—` sozinho como marcador de valor ausente numa célula ("Prazo: —"), que não é pontuação e permanece. Um lint (`no-restricted-syntax`) barra o resto.

---

## 9. Dark mode

**Mecanismo:** classe `.dark` em `<html>` (variant
`@custom-variant dark (&:where(.dark, .dark *))`). Um script anti-FOUC no
`<head>` (`src/app/layout.tsx`) aplica a classe **antes da pintura**:

- escolha salva em `localStorage` (chave **`premium-theme`**: `light`|`dark`)
  tem prioridade;
- sem escolha → segue `prefers-color-scheme` do sistema;
- sem nada → claro. **Exceção**: rotas sob `/docs` sem escolha salva assumem
  **escuro** por padrão.

O `ThemeToggle` (`moon`/`sun` na topbar) sincroniza com a classe já aplicada,
alterna `classList.toggle('dark')` e grava em `localStorage`; o ícone só
renderiza após montar (evita mismatch de hidratação).

**O que muda no escuro** (paleta calibrada, ref. `midia.agpremium.com.br` — não
inversão):

| Token | Claro | Escuro |
|---|---|---|
| `--c-bg` | `#FAFAFA` | `#0a0a0a` |
| `--c-surface` | `#FFFFFF` | `#161616` |
| `--c-sunken` | `#F2F2F2` | `#202020` |
| `--c-ink` | `#0A0A0A` | `#fafafa` |
| `--c-muted` | `#6B6B6B` | `#b8b8b8` |
| `--c-subtle` | `#BFBFBF` | `#8a8a8a` |
| `--c-border` | `#E5E5E5` | `#2e2e2e` |
| `--c-border-strong` | `#2A2A2A` | `#4a4a4a` |
| `--success` / `-bg` | `#1E8E4A` / `#E6F4EA` | `#34d17d` / `#0f2e1d` |
| `--warning` / `-bg` | `#C97A0F` / `#FFF3DB` | `#e6b24a` / `#2e2410` |
| `--danger` / `-bg` | `#C0322B` / `#FBE9E7` | `#e87a72` / `#2e1513` |
| `--info` / `-bg` | `#1A6FB0` / `#E6F1FA` | `#5aa6dd` / `#102433` |

- **Amarelo permanece** (`--brand-*`, fixo) — é parte da marca.
- Sombras `--sh-*` intensificam; `color-scheme: dark` ativado.
- Critério de cada PR: **dois screenshots** (claro/escuro) anexados.

---

## 10. Responsividade

- Breakpoint principal observado no protótipo: **1100px** (transformações de
  grid para 1 coluna).
- Sidebar não vira drawer: colapsa para **64px** pelo toggle (atributo
  `data-sidebar-collapsed` em `<html>`, aplicado pré-hidratação — ver
  `globals.css`), em qualquer largura.
- Topbar: busca encolhe para ícone abaixo de **768px** (`md`).
- Barra de ações da tela: abaixo de **768px**, barra compacta com painel de abas e
  filtros (§3.4); a partir de 768px, a linha única de sempre. O Portal do Cliente e
  os Quadros usam a folha de filtros (§10.1).
- Tabelas são montadas por tela (não há primitivo `<MobileTable />`); em telas
  estreitas, mantenha a tabela rolável na horizontal dentro do próprio wrapper.
- Kanban mantém scroll horizontal sempre (colunas em altura natural no mobile,
  §4.6; nos Quadros, a coluna ocupa a altura da tela, §10.1).

### 10.1 Portal do Cliente e Quadros no celular (abaixo de 768px)

Padrões do Tasks (changes `portal-cliente-celular` e `portal-celular-ajustes`),
documentados aqui na v0.32.0. Valem no Portal do Cliente e nos links de aprovação sem
login; os filtros e a coluna valem também no quadro interno. Nas demais telas vale a
barra compacta da `FilterBar` (§3.4). A partir de 768px, nada muda. As peças citadas
são do Tasks e não estão no catálogo.

- **Barra de navegação** ([`barra-navegacao.tsx`](https://github.com/agenciapremium/tasks/blob/main/src/components/portal-cliente/barra-navegacao.tsx)):
  fixa no pé, 56px mais a área segura do aparelho, superfície `--c-surface` e borda
  `--c-border`. Até três destinos e "Mais"; o atual leva `aria-current="page"`, texto
  em `--c-ink` e um traço `--yellow` no topo. Contador em `--alert-solid`, dito também
  no nome acessível ("Aprovações, 5 aguardando").
- **Uma barra fixa por vez no pé.** Tela com barra de ação própria (Apresentação,
  seleção em lote) esconde a de navegação; no Tasks, a raiz leva
  `data-portal-sem-barra`. O que é fixo no pé desconta a altura da barra
  (`--portal-nav-h`).
- **Barra única no alto** ([`barra-topo.tsx`](https://github.com/agenciapremium/tasks/blob/main/src/components/portal-cliente/barra-topo.tsx)): tela em
  que o conteúdo é o protagonista (Quadro, Apresentação) troca o cabeçalho do portal por
  uma linha de 56px em `--brand-ink`, igual nos dois temas: voltar ou marca, o nome com
  uma linha menor de apoio e até três ícones de 44px. O nome abre a lista, quando há uma.
  No Tasks, a barra leva `data-portal-topo-proprio`, e o cabeçalho da casca some. No
  quadro interno, o topo do sistema continua, e a linha abaixo dele usa a superfície
  clara: nunca duas faixas pretas seguidas.
- **O conteúdo ocupa o que sobra.** A tela cabe em `100dvh` sem rolar a página: só a
  arte encolhe, ou a coluna do quadro rola por dentro. A coluna toma a largura da tela
  menos 34px, com encaixe no início, para a vizinha aparecer na borda. Com letra muito
  grande ou tela muito baixa, a Apresentação rola em vez de cortar.
- **Decisão na barra do pé:** botões de 46px, o secundário com borda e o principal em
  `--c-emphasis`. A barra mostra as ações do painel da tela, com a mesma regra, a mesma
  confirmação e o mesmo rascunho; nunca uma segunda versão delas. O erro do envio
  aparece acima dos botões, em `role="alert"`.
- **Orientação de gesto é transitória:** aparece sobre a arte por 2,6s, ao abrir a
  primeira peça e ao trocar de modo, e não ocupa linha fixa.
- **Folha de baixo** ([`folha-inferior.tsx`](https://github.com/agenciapremium/tasks/blob/main/src/components/portal-cliente/folha-inferior.tsx)): para
  menu, filtros e escolhas curtas. Diálogo modal com título, foco preso e devolvido a
  quem abriu, `Esc` e toque fora; até 85% da altura da tela, `--r-xl` no alto e rodapé
  fixo opcional. Com movimento reduzido, só fade. Formulário com vários campos continua
  no `SlideOver` (§4.9).
- **Folha de filtros** ([`filtros-celular.tsx`](https://github.com/agenciapremium/tasks/blob/main/src/components/layout/filtros-celular.tsx)): recebe a
  mesma `FilterConfig[]` da `FilterBar`, que fica em `max-md:hidden` ao lado dela. Difere
  da barra compacta porque as escolhas são **rascunho** até o botão do rodapé: "Ver N
  peças" quando a tela sabe contar, "Aplicar filtros" quando não.
  - Na tela: busca aberta, botão "Filtros" com a quantidade ligada e etiquetas que
    removem cada filtro. No Quadro, as etiquetas dão lugar a uma linha com o que está
    ligado e "Limpar"; no quadro do portal, a busca e "Filtros" ficam atrás da lupa.
  - Na folha: escolhidas no topo e seções "Ativos" e "Inativos" como no §3.4, "Limpar"
    ao lado do nome de cada filtro com escolha e, no rodapé, o "Limpar" que tira todas.
- **Seletor de largura total** (`SeletorCelular`, em `filtros-celular.tsx`): no lugar de
  abas que não cabem em 320px (seções do projeto, assuntos, período).
- **Alvo de toque: 44px**, acima do mínimo geral de 40px (§7), e campo de texto com 16px
  (menos que isso, o iPhone aproxima a tela ao focar). Exceção: a faixa dos traços de
  material da Apresentação tem 24px de altura, porque a arte vem logo abaixo e o toque
  nela marca o ajuste; deslizar a arte troca de material do mesmo jeito.

---

## 11. Do / Don't (rápido)

✅ Use tokens semânticos (`var(--success)`, `var(--premium-ink)`) sempre.
✅ Reuse primitivos em `src/components/ui/` antes de criar novo.
✅ Estado em `searchParams` para filtros/abas/views.
✅ Slide-over flutuante para criar/editar; rota dedicada para detalhes complexos.
✅ Acentue pt-BR. Verifique varredura `rg "Configurac|Notificac|Demand|Calendario"` antes de PR.
✅ Capture claro + escuro para o PR.

❌ Não use cores hex direto em componente.
❌ Não crie modal central novo — use slide-over flutuante.
❌ Não use amarelo para texto em fundo claro.
❌ Não use spinner full-page; prefira skeleton.
❌ Não use emoji em UI de produção.
❌ Não use shadow arbitrária — somente `--sh-sm/md/lg/gold`.
❌ Não duplique lógica do `workflow-engine` para mudar etapa.
❌ Não use `window.alert`/`confirm`/`prompt` — use `useToast`/`useConfirm`/banner inline (§5.8).
❌ Não limite a largura do conteúdo do shell (`max-width` no `main`, contêiner centralizado): ele ocupa 100% da área útil (§3.5).

---

## 12. Checklist para revisão de PR (UI)

1. Componentes vêm de `src/components/ui/`? Se novo, está documentado aqui?
2. Cores via token? Sem hex direto?
3. Tipografia conforme escala (16/15/14/13/11/10)?
4. Espaçamentos múltiplos de 4px?
5. Estados: hover, focus visível, disabled, loading, empty, error.
6. Acessibilidade: foco, labels, alvo ≥ 40px, contraste AA.
7. Dark mode validado.
8. pt-BR formal e acentuado.
9. Filtros (se houver) em searchParams + esquerda; tabs à direita.
10. Slide-over flutuante (Spec 8) onde aplicável.
11. Screenshots claro + escuro anexados.
12. Suíte de fumaça verde, no sistema que a tem (no Tasks, `npm run test:e2e`);
    baseline atualizada e no diff quando a mudança visual foi proposital
    (`npm run test:e2e:update`).
13. Campo de busca: um controle de limpar só, o do sistema (`CampoBusca` ou o
    chip do `FilterBar`). Premium-design v0.9.0.
14. Largura: numa tela de 1920px o conteúdo ocupa a área toda ao lado da
    sidebar, sem faixa vazia à direita (§3.5). Premium-design v0.14.0.

Sobre os itens 6, 7 e 11, no Tasks: a suíte ponta a ponta (change
`testes-e2e-smoke-visual`) é a fonte dos screenshots das telas que ela cobre
(login, Dashboard, Minhas Demandas, detalhe da demanda, board de Quadros, Gestão
de Projetos e Notificações). Ela fotografa as duas variantes de tema no mesmo
comando e roda axe nas regras WCAG 2 A e AA, então nessas telas o dark mode e o
contraste deixam de depender de conferência manual. Tela fora dessa lista segue
com screenshot anexado à mão, até a suíte alcançá-la. Como rodar: README, seção
"Testes ponta a ponta".
