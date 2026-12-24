# Catálogo de componentes

Documentação técnica dos primitivos de [`src/components/ui/`](https://github.com/agenciapremium/tasks/blob/main/src/components/ui/) e dos padrões compostos do shell ([`src/components/layout/`](https://github.com/agenciapremium/tasks/blob/main/src/components/layout/)). Todos estão demonstrados ao vivo no [showroom](showroom.html).

> [!IMPORTANT]
> **Regra-zero**: antes de criar componente, procure o equivalente aqui. Se realmente precisar criar, faça via token semântico (nunca cor hard-coded), siga o padrão do protótipo e **documente nesta página**.

Convenções comuns a todos:
- Cores **somente por token** — claro/escuro resolvem sozinhos.
- Composição de classe via `cn()` (`src/lib/utils`), com `className` opcional para ajustes do chamador.
- pt-BR acentuado em todo texto e `aria-label`.
- Animações via Motion (`m.*` + presets de `src/lib/motion`), habilitadas pelo [`MotionProvider`](#motionprovider--motion-providertsx); `prefers-reduced-motion` é respeitado por construção.
- Popovers em portal usam `popoverPos()` (`src/lib/popover-pos`): colados ao gatilho (acima, ancorados por `bottom`), com flip vertical, altura limitada ao espaço disponível com rolagem interna e clamp horizontal; reposicionam em scroll/resize.

---

## Copiar pelo catálogo

Desde a premium-design **v0.24.0**, as peças desta página que não dependem do domínio do Tasks são copiáveis por um comando, no formato de registry do shadcn. **Sistema novo nunca reescreve componente do catálogo: copia pelo comando.** A peça chega byte a byte igual ao arquivo do Tasks (ou, desde a v0.27.0, ao ajuste dela ao padrão estrito dos sistemas, em `ajustes/`), com as peças e funções de apoio de que depende e os pacotes npm declarados. Desde a v0.25.0, a peça base (tokens, tema, base, motion e os padrões de CSS que as peças usam) não vem junto: o sistema importa os tokens do pacote `@agenciapremium/premium-design` ou copia a `premium-base` uma vez, antes da primeira peça.

```bash
npx shadcn@latest add https://raw.githubusercontent.com/agenciapremium/premium-design/v0.31.0/public/r/filter-bar.json
# ou, com "@premium" em "registries" no components.json do sistema:
npx shadcn@latest add @premium/filter-bar
```

Pré-requisitos (Next.js App Router com `src/`, Tailwind v4, alias `@/*` → `src/*`), os dois caminhos da base, o `@source` do Tailwind, o `components.json` recomendado e os imports de CSS estão no [README](../README.md#catálogo-de-componentes). A origem é o manifesto [`src/components/ui/catalogo.json`](https://github.com/agenciapremium/tasks/blob/main/src/components/ui/catalogo.json) do Tasks: ajuste numa peça copiada nasce no Tasks e chega ao catálogo pela sincronização (`npm run catalogo:sincronizar` no premium-design), nunca por edição local divergente.

**Peças do catálogo** (a lista com arquivos e dependências está no [`registry.json`](../registry.json)):

- **Ações e formulários:** `button`, `context-icon-button`, `input`, `textarea`, `select`, `multi-select`, `switch`, `date-picker`, `pessoas-picker`, `campo-busca`, `emoji-picker`, `form-error-banner`, `autosave-bar`, `copiar-link`.
- **Barra e navegação:** `filter-bar`, `filtros-persistencia`, `views-salvas-menu`, `menu-acoes`, `pilula`, `segmented-tabs`, `sort-controls`, `pagination`, `breadcrumb`, `coluna-infinita`.
- **Superfícies e overlays:** `card`, `card-secao`, `slide-over`, `confirm-dialog`, `painel-cards`, `tooltip`, `toast`, `fab`, `accordion`, `expansivel`, `texto-expansivel`.
- **Estado e conteúdo:** `badge`, `avatar`, `empty-state`, `skeleton`, `code-block`, `digitando-indicador`, `botao-lido`, `grupo-prazo`, `contador`, `barra-progresso`.
- **Gráficos e motion:** `bar-chart`, `line-chart`, `pie-chart`, `motion-provider`.
- **Hooks:** `use-dialogo-foco`, `use-toast`, `use-count-up`, `use-infinite-window`, `use-set-params`, `use-filtros-persistidos`, `use-busca-local`.
- **Funções de apoio:** `utils`, `format`, `motion`, `constants`, `popover-pos`, `overlay-pilha`, `foco`, `view-transition`, `painel-cards-pos`, `kbd`, `debounce`, `link-markdown`, `view-sort`, `filtros-ativos`, `filtros-opcoes`, `tecla-confirmacao`, `busca-filtro-url`, `views-salvas`, `menu-acoes-nav`.
- **Base:** `premium-base`, copiada uma vez por quem não usa o pacote (as peças não a declaram como dependência).

Ficam fora, por dependerem do domínio ou do shell do Tasks: `PageHeader`, `PresencaAvatares`, `Lightbox`, `DriveMediaViewer`, `CartaoDocumento`, `ErroRota`, o editor rico (`RichEditor`, `MarkdownView`, `editor/`), o Drive (`DriveLinkActions`, `DrivePrefsProvider`) e os padrões de `components/layout/`.

**FilterBar fora do Tasks.** Sem `FiltrosPersistenciaProvider`, a barra filtra pela URL normalmente, mas não grava os filtros da tela nem mostra o menu de views salvas, mesmo com `telaKey`. Quem quer os dois declara o provedor num layout, com um objeto estável que implementa o contrato `FiltrosPersistencia` (ver [FilterBar](#filterbar--filter-bartsx)).

### Card de seção de configurações: `CardSecao` e `GradeCardsSecao` (`card-secao.tsx`)

Card de navegação para uma seção (landing de Configurações). A anatomia vem do card de configurações do Diagnóstico Premium, com os tokens do Tasks. No Tasks, é o card da landing `/configuracoes` (`configuracoes-busca.tsx`).

**Anatomia**, de cima para baixo, dentro de um `<li>` com um `next/link` que é o próprio card:

1. Linha do título: o ícone num quadrado de 40px, o título ocupando a linha, o selo "Nova" (opcional) e o chevron (`ChevronRight` 18px) à direita.
2. O texto auxiliar.
3. O selo de estado (opcional), por último.

| Prop | Tipo | Descrição |
|---|---|---|
| `href` | `string` | Destino do card inteiro (`next/link`) |
| `icone` | `ReactNode` | Ícone já renderizado (ex.: `<Users size={20} />`). É nó, e não componente, para a página de servidor renderizar o ícone e passá-lo a um componente cliente |
| `titulo` | `string` | Título da seção |
| `texto` | `string` | Texto auxiliar |
| `selo?` | `ReactNode` | Situação da seção (ex.: um `Badge` "Ligado"), abaixo do texto |
| `nova?` | `boolean` | Mostra o selo "Nova" entre o título e o chevron. Padrão `false` |

`GradeCardsSecao({ children, className? })` é o `<ul>` da grade: `grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3`, ou seja, **1 coluna** em telas estreitas, **2 a partir de 768px** e **3 a partir de 1280px**. O `<li>` estica na célula e o link tem `h-full`, então os cards de uma linha têm a mesma altura.

**Tokens** (nenhum token novo):

| Elemento | Tokens |
|---|---|
| Superfície, borda, raio, sombra | `CLASSE_CARD` de `card.tsx`: `--premium-white`, borda `--premium-mist`, `--r-lg`, `--sh-sm` (a mesma do `Card`) |
| Texto e chevron | `--premium-ink` |
| Borda no hover | `--premium-gray`, transição de 150ms com `--ease` |
| Foco (`:focus-visible`) | outline 2px `--premium-ink` com offset 2px e anel `0 0 0 2px var(--yellow-50)` |
| Quadrado do ícone | 40px, `--r-md`, fundo `--premium-bone`, ícone em `--premium-ink` |
| Título | 17px, bold, `--premium-ink` |
| Selo "Nova" | `--brand-yellow` com texto `--brand-ink`, `--r-pill`, 10px bold uppercase; os dois tokens não mudam no tema escuro (contraste de cerca de 14:1) |
| Texto auxiliar | 14px, `leading-relaxed`, `--premium-steel` (AA nos dois temas) |

A superfície vem de `CLASSE_CARD`, e não do componente `Card`, porque o elemento com a superfície é o próprio link: um `Card` dentro do link deixaria o foco no link e a borda num `div`.

---

## Button — `button.tsx`

Botão de ação. Tipografia própria: **uppercase, 700, `tracking-wider`**, fonte Ubuntu, ícone lucide 16px **antes** do texto.

**Props**

| Prop | Tipo | Default | Descrição |
|---|---|---|---|
| `variant` | `"primary" \| "dark" \| "ghost" \| "danger"` | `primary` | Ver tabela abaixo |
| `size` | `"default" \| "sm"` | `default` | `default` = 18×11px / 13px; `sm` = 12×8px / 11px |
| `loading` | `boolean` | `false` | Crossfade CSS (~150ms) do rótulo para um spinner **sem mudar a largura**; desabilita o botão e marca `aria-busy`. CSS puro de propósito — o Button roda em rotas sem `MotionProvider` (ex.: login) |
| `ref` | `Ref<HTMLButtonElement>` | — | Encaminhada ao `<button>` |
| …rest | `ButtonHTMLAttributes` | — | `disabled`, `onClick`, `type`, etc. |

**Variantes**

| Variante | Visual | Quando usar |
|---|---|---|
| `primary` | Amarelo + `--sh-gold`; hover `--gold`; active `--amber` + `translate-y-px` | **Uma** por tela — a ação principal ("Criar demanda", "Confirmar") |
| `dark` | `--c-emphasis`/`--c-on-emphasis` (preto no claro, **inverte para claro no escuro**), hover `--c-emphasis-hover` | Ação principal onde o amarelo não cabe |
| `ghost` | Transparente, borda `--premium-mist` → hover borda ink | Ações secundárias, "Cancelar" |
| `danger` | `--alert-solid` (hover `--alert-solid-hover`) + texto `--on-alert-solid`, iguais nos dois temas (5,63:1) | Destrutivo, **nunca amarelo**. `--danger` não é fundo de botão: no escuro dá 2,82:1 com texto branco |

**Estados**: hover (tom), active (`translateY(1px)`), `disabled` (`opacity-50` + `cursor-not-allowed`), `loading` (spinner no lugar do rótulo — nunca full-page).

**Boas práticas**
- Verbo no infinitivo curto: "Nova demanda", "Solicitar ajuste". Evitar "OK"/"Sim".
- Ação de contexto só-ícone na barra de ações usa o **`ContextIconButton`** (abaixo); o icon button 40×40 da topbar (sino/tema) segue como padrão do shell, sem primitivo dedicado.

**`buttonVariantClasses(variant, size)`** (exportada do mesmo arquivo): devolve exatamente as classes do `Button` (base + variante + tamanho), para um **link** (`<a>`) com o mesmo visual, como Abrir e Baixar do [`CartaoDocumento`](#cartaodocumento--cartao-documentotsx). O `Button` usa a mesma função, então os dois não divergem. Não traz anel de foco: o link soma o foco do padrão (borda `--premium-ink` + halo `--yellow-50`) e, se precisar, `min-h-[44px]`. Copiar as classes à mão não vale.

## ContextIconButton — `context-icon-button.tsx`

Botão de contexto **só-ícone** da barra de ações (zona `contextActions` da FilterBar): alvo ≥ 40×40, dica (`Tooltip` embutido) + `aria-label` obrigatórios via `label`, foco visível. Como a dica já vem por dentro, **não** envolver o componente num `Tooltip` externo: sairiam dois balões.

| Prop | Tipo | Default | Descrição |
|---|---|---|---|
| `icon` | `LucideIcon` | — | Ícone 16px |
| `label` | `string` | — | Rótulo da ação — vira a dica (`Tooltip`) e o `aria-label` |
| `variant` | `"neutro" \| "destaque"` | `neutro` | `neutro` = ícone cinza, hover bone; `destaque` = par `--c-emphasis` (espelho só-ícone do `Button variant="dark"`), reservado à criação principal da tela — repouso sem amarelo; **no hover o ícone fica amarelo sobre tinta** (assinatura da marca) nos dois temas: no claro só o ícone muda, no escuro o chip inverte para `--brand-ink` |
| `loading` | `boolean` | `false` | Spinner + `disabled` + `aria-busy` |
| `ref` / …rest | — | — | `ButtonHTMLAttributes` (sem `children`) |

---

## Badge — `badge.tsx`

Selo de status/categoria. 10px / 700 / uppercase / `tracking-wider` / pill (`px-[10px] py-[3px]`).

| Prop | Tipo | Default |
|---|---|---|
| `variant` | `"default" \| "success" \| "warning" \| "danger" \| "info" \| "violet" \| "teal" \| "slate" \| "gold"` | `default` |

Cada variante usa o par `--{cor}-bg` (fundo) + `--{cor}` (texto); exceções: `default` = bone + steel e `gold` = `--gold-bg` + texto `--amber`. Convenção de status de demanda: Novas = `info` · Fazendo = `warning` · Aprovação = `violet` · Finalizadas = `success` · Atrasada = `danger`.

Variações relacionadas (padrões, não props):
- **Badge numérico de menu**: fundo `--yellow`, texto preto, `1px 7px`, pill.
- **Tag de departamento**: ícone + label, 10px/700/uppercase, pill, par de cor do departamento.
- **Pri-dot**: círculo 8px — Alta `--danger`, Média `--warning`, Baixa `--premium-silver`.

---

## Card — `card.tsx` (+ `CardHeader`, `CardBody`)

Superfície base: `bg-[--premium-white]` + borda `--premium-mist` + `--r-lg` + `--sh-sm`.

| Prop | Tipo | Descrição |
|---|---|---|
| `hover` | `boolean` | Liga o comportamento clicável: `cursor-pointer`, hover `--sh-md` + `-translate-y-[2px]` |
| …rest | `HTMLAttributes<HTMLDivElement>` | `onClick`, `role`, etc. |

`CardHeader`: flex space-between, `px-[18px] py-4`, borda inferior. `CardBody`: `p-2` (ajuste com `className`).

**Tipos compostos** (padrões sobre o Card, ver showroom): stat card (ícone 34px com bg de status + número 30px + label 12px; variante **feat** com fundo `--brand-ink` e ícone amarelo), painel com header, card de projeto (status pill + progresso), card de favorito, meta-card (linhas chave/valor). O card de seção de configurações é peça própria, `CardSecao` (ver [Copiar pelo catálogo](#copiar-pelo-catálogo)).

---

## Input — `input.tsx`

Campo de texto com label (eyebrow 11px) e erro embutidos.

| Prop | Tipo | Descrição |
|---|---|---|
| `label` | `string` | Renderiza `<label htmlFor>` acima |
| `error` | `string` | Borda `--danger` + mensagem 11px abaixo |
| `prefixo` | `string` | Texto fixo dentro do campo, antes do valor (ex.: DDI "+55") — não editável, o caret nunca entra nele; a moldura vira um wrapper `focus-within`, que desenha o foco sozinha: o campo interno anula o contorno e o halo da regra global `:focus-visible` (`outline-none shadow-none`, v0.29.1) |
| `ref` | `Ref<HTMLInputElement>` | — |
| …rest | `InputHTMLAttributes` | — |

Visual: borda `--premium-mist`, `--r-md`, `px-[14px] py-[11px]`, 13px. **Foco**: borda `--premium-ink` + halo `shadow-[0_0_0_2px_var(--yellow-50)]`. Placeholder em `--premium-gray` (nunca substitui o label).

> [!NOTE]
> `<Input type="date">` **delega automaticamente para o `DatePicker`** custom (repassa `value`, `defaultValue`, `onChange`, `onBlur`, `name`, `min`, `max`, `disabled`, `placeholder`) — o date picker nativo do navegador **não é usado em lugar nenhum** (formulários, FilterBar, popover de prazos do workflow).

## Campo de busca — `campo-busca.tsx`

Primitivo `CampoBusca`: campo de busca solto na tela, fora da barra de filtros (ex.: árvore de Docs, Base de conhecimento, Configurações). A busca **da** barra é o chip colapsável do [FilterBar](#filterbar--filter-bartsx); a busca **dentro** de picker ou dropdown segue o padrão compacto próprio (ver "Padrões próprios reconhecidos"). Padrão do premium-design **v0.9.0**.

| Prop | Tipo | Descrição |
|---|---|---|
| `id` | `string` | Liga o rótulo ao campo |
| `value` / `onValueChange` | `string` / `(v: string) => void` | Controlado |
| `label` | `string` | Rótulo visível acima (eyebrow 11px, o mesmo do `Input`) |
| `ariaLabel` | `string` | Nome acessível; obrigatório quando não há `label` |
| `placeholder` | `string` | Exemplo do que buscar (nunca substitui o nome) |
| `tamanho` | `"md" \| "sm"` | `md` 44px (padrão) · `sm` 36px, para colunas estreitas |
| `onClear` | `() => void` | Efeito extra ao limpar (ex.: descartar um debounce pendente) |
| `autoFocus` / `className` | — | — |

Anatomia: lupa (`search`, `--premium-gray`) à esquerda; `input type="search"` com a moldura do `Input` (borda `--premium-mist`, `--r-md`, foco com borda `--premium-ink` + halo `--yellow-50`); com texto, o `X` de limpar à direita (ícone 14px `--premium-gray`, hover `--premium-ink`, alvo 28×28px `rounded-full`, foco com anel `--yellow-50`, nome acessível "Limpar busca"). Limpar esvazia o valor, chama `onClear` e devolve o foco ao campo. Não tem estado de erro nem de carregamento: o vazio de resultado é da tela.

> [!IMPORTANT]
> **Um controle de limpar por campo, sempre o do sistema.** Chrome e Safari desenham um "x" nativo em todo `input[type="search"]`, e o Firefox não desenha nenhum. Somado ao `X` do sistema, o campo mostrava dois "x" que fazem a mesma coisa, diferentes de navegador para navegador. Por isso a regra CSS base esconde o nativo (`::-webkit-search-cancel-button` e as decorações), e o campo continua `type="search"`: teclado "Buscar" no celular, `Esc` limpa, papel `searchbox` para leitor de tela. Campo de busca novo usa o `CampoBusca` ou o chip do `FilterBar`, nunca um `<input>` feito à mão.

## Textarea — `textarea.tsx`

Mesmo visual do Input + `min-h-[76px]`, `resize-vertical`. **Reservado a texto curto multilinha** (motivo/justificativa) e comentários. Texto longo (briefing, descrição, copy) usa o **RichEditor** — regra de produto. Aceita `ref`, como o `Input`: quem monta o campo às vezes precisa levar o foco até ele (é o caso dos atalhos da gaveta de ferramentas).

## Switch — `switch.tsx`

Interruptor liga/desliga: `button role="switch"` com trilho 20×36 e polegar branco de 16px que desliza. **Não** é `<input type="checkbox">` com `accent-color` — controle nativo não estiliza igual entre navegadores, e o sistema não usa nativos. Ligado = `--success`; desligado = `--premium-mist`; foco = halo `--yellow-50`; deslize suprimido sob `prefers-reduced-motion`.

| Prop | Tipo | Descrição |
|---|---|---|
| `checked` | `boolean` | Estado atual (controlado) |
| `onCheckedChange` | `(proximo: boolean) => void` | Recebe o estado desejado, não um "inverta" |
| `label` | `string` | Vira o `aria-label` — **obrigatório**, o switch não tem texto próprio |
| `dica` | `string` | Texto do balão (`Tooltip`) sobre o trilho — opcional, para explicar o estado |
| `disabled` / `className` | — | Desabilitado usa `opacity-50` + `cursor-not-allowed` |

**Quando usar**: estado binário que vale por si e é aplicado na hora (ativo/inativo, ligado/desligado) — é auto-save, não tem botão Salvar. Escolher entre várias opções é `Select` ou chips; disparar uma ação é `Button`.

**Confirmação**: o switch **não muda sozinho** quando a mudança precisa ser entendida antes. O consumidor confirma no `onCheckedChange` e só troca o estado se a pessoa seguir — interruptor que se mexe e volta atrás mente sobre o que aconteceu. Ver o bloco "QA do HERMES" das Configurações do projeto, que confirma ao desligar e não confirma ao religar.

**Rótulo ao lado, não dentro**: o switch é só o controle. O texto que diz o que ele controla fica à direita, em 13px, e muda com o estado.

## Select — `select.tsx`

Select **custom** do DS (o `<select>` nativo não é usado) — mesmo padrão dos popovers flutuantes do workflow (responsável/nova etapa): painel portal com `--sh-lg` e entrada `motionPreset("menu")`, itens de 40px com hover bone e **busca filtrável** (ignora acentos) quando a lista tem **8+ opções**.

| Prop | Tipo | Descrição |
|---|---|---|
| `options` | `{ value, label }[]` | Lista de opções |
| `placeholder` | `string` | Item de valor vazio no topo (equivale à option vazia do nativo); também é o texto do gatilho sem seleção |
| `value` / `defaultValue` | `string` | Controlado / não controlado |
| `onChange` | `(e: SelectChangeEvent) => void` | Evento sintético `{ target: { value, name } }` — compatível com call sites do nativo |
| `name` | `string` | Espelha o valor em `<input type="hidden">` (suporte a FormData) |
| `required` | `boolean` | Advisory (`aria-required`) — a validação obrigatória é a do servidor/Zod |
| `variant` | `"field" \| "inline"` | `field` (padrão) = campo com moldura de input; `inline` = gatilho compacto sem moldura, estilizado pelo chamador via `className`/`style` (ex.: pílula de status na tabela de atividades) |
| `ariaLabel` | `string` | Rótulo acessível do gatilho quando não há `label` visível |
| `style` | `CSSProperties` | Estilo inline do gatilho (ex.: cor do texto da pílula de status) |
| `label`, `error`, `disabled`, `className`, `id` | — | Como no Input (`label`/`error` ignorados no `inline`) |

Anatomia: gatilho com visual de input (rótulo longo trunca com reticências; chevron rotaciona 180° aberto; foco/aberto = borda ink + halo); popover portal ancorado com largura do gatilho (mín. 200px no `inline`), reposiciona em scroll/resize (funciona dentro do SlideOver); item selecionado = `font-medium` + ícone `check`; painel com `data-select-pop` para hospedeiros ignorarem cliques (ver DatePicker). Acessível: `role="combobox"` + `role="listbox"`/`option`, navegação ↑/↓/Enter/Esc (+ Home/End sem busca; Esc fecha só o select, não o SlideOver), foco devolvido ao gatilho, lista vazia mostra "Nenhuma opção encontrada.". Em linha de tabela clicável, envolva com `onClick={(e) => e.stopPropagation()}` para o gatilho não navegar a linha.

## MultiSelect — `multi-select.tsx`

Multi-select genérico do DS (estilo react-select multi) para **valores arbitrários** (ex.: departamentos) — para **pessoas** use o `PessoasPicker`. Controlado por `value: string[]`; os itens escolhidos viram badges removíveis no campo; o popover (portal, `popoverPos` com flip/clamp, `data-multiselect-pop`) tem busca acento-insensível e item ativo com fundo `--gold-bg` + `check`.

| Prop | Tipo | Descrição |
|---|---|---|
| `value` / `onChange` | `string[]` / `(ids) => void` | Seleção controlada |
| `options` | `MultiSelectOption[]` | `{ value, label, cor? }` — `cor` mostra um ponto colorido (útil para departamentos) |
| `minSelecionados` | `number` | Impede remover abaixo do mínimo (ex.: `1`) |
| `searchable` | `boolean` | Força (ou oculta) a busca; default automático a partir de 8 opções |
| `label`, `placeholder`, `ariaLabel`, `disabled`, `className` | — | Como nos demais campos |

Gatilho `role="button"` operável por teclado (Enter/Espaço), `Esc` fecha, badges com `aria-label="Remover <label>"`.

## PessoasPicker — `pessoas-picker.tsx`

Seletor de **pessoas com busca + badges** — mesmo motor de busca dos popovers de responsável do workflow, generalizado. Clicar abre um popover (portal, `--sh-lg`) com busca acento-insensível e a lista de colaboradores (opcionalmente em seções "Equipe do projeto" / "Outros"); cada escolhido vira um **badge** (avatar + nome + remover) no campo. Use-o sempre que o usuário escolhe **uma ou várias pessoas** — é o padrão preferido ao multi-select (substitui chips de toggle) e aos selects de responsável.

| Prop | Tipo | Descrição |
|---|---|---|
| `value` / `onChange` | `string[]` / `(ids) => void` | Ids selecionados (controlado). Em `single`, sempre 0–1 id |
| `multiple` | `boolean` | Mantém o popover aberto, marca itens com `check` e acumula badges; sem ela, escolhe um e fecha |
| `minSelecionados` | `number` | Impede remover abaixo do mínimo (ex.: `1` para "ao menos um responsável") |
| `colaboradores` | `PessoaOption[]` | Lista simples (sem seções) |
| `grupos` | `PessoaGrupo[]` | Lista em seções (`label?` + `itens`) — ex.: equipe/outros |
| `loading` / `erro` | `boolean` / `string` | Skeleton no popover / erro inline (sem toast) |
| `disabled`, `placeholder`, `label`, `ariaLabel` | — | Campo desabilitado / texto sem seleção / rótulo / rótulo acessível do popover |

`PessoaOption`: `{ id, nome, cor?, descricao?, src?, selo? }` — sem `cor`, deriva uma cor de avatar estável do `id` (`corPorChave`, exportada); `descricao` é subtítulo (ex.: departamento); `src` é a foto; `selo` é um nó opcional ao lado do nome, na lista e no badge escolhido, para marcar a pessoa sem padrão novo (ex.: o `Badge variant="violet"` "IA" do Colaborador IA). O selo não entra na busca.

Anatomia: gatilho com visual de input (foco/aberto = borda ink) que mostra os badges ou o placeholder + chevron; popover portal ancorado via `popoverPos` (largura do gatilho, mín. 280px), reposiciona/convive dentro do SlideOver. Painel marcado com `data-pessoas-pop`; o próprio dismiss ignora cliques dentro de painéis `data-select-pop`/`data-datepicker-pop` (convive com Select/DatePicker no mesmo formulário). Acessível: gatilho `role="button"` operável por teclado, alvos ≥ 40px, `Esc` fecha só o popover, badges com `aria-label="Remover <nome>"`. Item ativo = fundo `--gold-bg` + borda `--gold`.

Subexport **`PessoasSearchPanel`**: só o conteúdo do dropdown (busca + lista, com `searchPlaceholder` opcional), para hosts que já têm o próprio gatilho/popover — é o que o `colaborador-picker.tsx` (responsável de etapa/ajuste do workflow) consome.

## DatePicker — `date-picker.tsx`

Calendário custom alinhado ao DS, exposto via `Input type="date"` ou direto. **Único** seletor de data do sistema — o nativo não aparece em lugar nenhum (FilterBar e popover de prazos do workflow inclusos).

| Prop | Tipo | Descrição |
|---|---|---|
| `value` / `defaultValue` | `string` | ISO `yyyy-mm-dd` (igual ao nativo) |
| `onChange` | `(e: DateChangeEvent) => void` | Evento sintético `{ target: { value, name } }` — compatível com call sites do input nativo |
| `onBlur` | `() => void` | Dispara ao fechar o calendário e ao sair de verdade dos segmentos |
| `min` / `max` | `string` | Datas fora do intervalo ficam desabilitadas (ranges usam um espelhando o outro) |
| `name` | `string` | Espelha o valor em `<input type="hidden">` (suporte a FormData) |
| `variant` | `"field" \| "inline"` | `field` (padrão) = campo com moldura de input e **digitação por segmentos**; `inline` = gatilho compacto sem moldura para embutir em chips/células (ex.: período do FilterBar) — só clique abre o calendário, sem digitação |
| `ariaLabel` | `string` | Rótulo acessível do gatilho quando não há `label` visível (obrigatório no `inline`) |
| `label`, `error`, `disabled`, `placeholder`, `className`, `id` | — | Como no Input (`label` ignorado no `inline`) |

Anatomia do `field`: três inputs de segmento `dd / mm / aaaa` (numéricos, `tabular-nums`) com **auto-avanço** ao completar, Backspace em segmento vazio volta ao anterior, ↓ abre o calendário; o valor é comitado assim que dia+mês+ano formam data válida dentro de `min`/`max` (esvaziar tudo limpa; blur real reverte segmentos inválidos); à direita, botão-ícone `calendar` 40px abre/fecha o painel. No `inline`, o gatilho mostra a data `dd/mm/aaaa` (ou o placeholder), sem ícone. Popover portal (`motionPreset("menu")`, posição via `popoverPos` com flip/clamp) com navegação de mês, grade 7 colunas, rodapé "Hoje" / "Limpar" (Limpar só aparece com valor). Estados de dia: selecionado = amarelo + preto 700; hoje = anel `--premium-silver`; desabilitado = `opacity-30`. Fecha por clique fora; `Esc` fecha **só o calendário** (`stopPropagation` — o SlideOver/popover hospedeiro fica aberto); reposiciona em scroll/resize.

> [!NOTE]
> O painel do calendário leva o atributo `data-datepicker-pop` (e o do Select, `data-select-pop`; o do MultiSelect, `data-multiselect-pop`): popovers hospedeiros com dismiss próprio (ex.: prazos do workflow) devem **ignorar cliques dentro desses painéis**, pois eles vivem em portal fora da árvore DOM do hospedeiro — ver `useDismiss` no `workflow-editor.tsx`.

## FormErrorBanner — `form-error-banner.tsx`

Banner de erro inline (`role="alert"`): borda + ícone `alert-circle` em `--danger`, fundo `--danger-bg`, 12.5px. **Padrão único de erro geral de formulário** — erro de campo fica no próprio campo (`Input error=`); erro **nunca** usa toast nem janela nativa. Renderiza `null` sem `message`.

## AutoSaveBar — `autosave-bar.tsx`

Barra de progresso indeterminada de 2px (`role="progressbar"`, `aria-label="Salvando"`) para feedback de auto-save em superfícies **fora** do SlideOver (que tem o próprio indicador via `loading`). `active: boolean` controla a visibilidade (via `visibility`, sem reflow). Sob `prefers-reduced-motion`, vira barra cheia estática (estilo `.autosave-bar` em `globals.css`).

---

## Avatar — `avatar.tsx`

Círculo com iniciais **pretas em bold** sobre a cor do colaborador, ou foto (`src`).

| Prop | Tipo | Default | Descrição |
|---|---|---|---|
| `name` | `string` | — | Gera as iniciais (`getInitials`) e o nome acessível (`alt` na foto, `role="img"` + `aria-label` nas iniciais) |
| `color` | `string` | `var(--yellow)` | Cor de fundo (vinda de `Colaborador.cor`) |
| `size` | `"sm" \| "md" \| "lg"` | `md` | 26px / 36px / 44px (20px existe em timelines, via classe) |
| `src` | `string \| null` | — | Foto (Blob); com ela as iniciais não aparecem |

Foto que falha ao carregar (ex.: blob de store excluída) **cai para as iniciais** em vez do ícone de imagem quebrada; a URL com erro fica memorizada e uma nova `src` tenta de novo.

**Sem dica própria**: o avatar aparece empilhado (a sobreposição negativa depende de ele ser o próprio item do flex) e muitas vezes já vive dentro de um `Tooltip` do chamador, que sairia duplicado. Quem precisa do nome no hover põe a dica no gatilho ao redor (ver `presenca-avatares.tsx` e o editor de workflow).

**Stack**: a partir do segundo avatar, `margin-left: -7px` + anel de 2px na cor da superfície. Excedente vira chip "+N" — para presença em tempo real, use o `PresencaAvatares` pronto.

## PresencaAvatares — `presenca-avatares.tsx`

Pilha de avatares "quem está vendo" da presença em tempo real. **Não renderiza nada** quando a lista está vazia ou a presença está indisponível (o chamador passa a lista já filtrada, sem o próprio usuário e deduplicada) — ausência total, sem estado de erro.

| Prop | Tipo | Default | Descrição |
|---|---|---|---|
| `presentes` | `PresenteRealtime[]` | — | Vem do `realtime-connection-provider` (`userId`, `nome`, `avatarUrl`) |
| `max` | `number` | `4` | Máximo de avatares antes do sufixo "+k" |
| `className` | `string` | — | — |

Reusa o `Avatar` (`size="sm"`, sobreposição `-7px`, anel `ring-2` em `--c-surface`). O conjunto é um alvo focável ≥ 40px com `Tooltip` (hover + foco) e `aria-label` listando os nomes via `Intl.ListFormat` pt-BR ("A, B e C estão vendo esta tela").

## Tooltip — `tooltip.tsx`

**Único mecanismo de dica da interface**: o `title` nativo está barrado por lint em elemento do DOM (só `iframe`, `abbr`, `svg`/`<title>` e os e-mails seguem usando, onde ele é nome acessível de conteúdo embutido, não dica). Motivo: o nativo não aparece no foco por teclado nem no toque, ignora o tema e cada navegador o desenha de um jeito.

Tooltip 100% CSS (sem lib, sem portal): balão escuro fixo nos dois temas (`--brand-ink` + texto `--brand-on-ink`, 12px/500) que aparece no **hover, com 300 ms de atraso**, e no **foco por teclado, sem atraso** (`group-focus-within`) — quem navega por Tab quer a dica na hora. O balão recebe `id` e o gatilho passa a apontar para ele por `aria-describedby` (ids existentes são somados), então o leitor de tela lê a dica como descrição do controle. Dica **não** é nome: botão só-ícone continua exigindo `aria-label`.

| Prop | Tipo | Default | Descrição |
|---|---|---|---|
| `label` | `string` | — | Texto do balão |
| `side` | `"right" \| "top" \| "bottom" \| "left"` | `right` | Lado do balão |
| `className` | `string` | — | Classe do wrapper (largura, posição, `min-w-0` em texto que trunca) |
| `bubbleClassName` | `string` | — | Classe do balão (gating por estado) |
| `delay` | `number` | 300 (herdado) | Atraso do hover em ms; com valor explícito a instância ignora o grupo |
| `disabled` | `boolean` | `false` | Desliga o balão sem mexer no layout |
| `bloco` | `boolean` | `false` | Wrapper vira `div`, para gatilho que não é conteúdo de frase (um `h2`) |

**Barra de ícones**: marque o contêiner com `data-tooltip-group`. Depois de 300 ms com o ponteiro dentro do grupo, mudar de um ícone para o vizinho mostra a dica na hora; sair do grupo devolve o atraso. O atraso vive numa custom property registrada (`--tt-delay`, em `globals.css`).

**Texto cortado**: dica só quando o texto realmente não cabe. `useTruncado` (`src/lib/hooks/use-truncado.ts`) mede `scrollWidth > clientWidth` por `ResizeObserver` e o consumidor passa `disabled={!truncado}`. Desestruture o retorno (`const { ref, truncado } = useTruncado()`): o `react-hooks/refs` acusa leitura de ref durante o render se o objeto inteiro ficar numa variável só.

**Balão dentro de `overflow: hidden`**: o contêiner recorta o balão. A saída conhecida é tornar o **wrapper `position: static`** — o bloco-contêiner do balão passa a ser um ancestral fora do scroller, que por spec não recorta nem entra na largura rolável. É o que a sidebar recolhida faz (`.sidebar-tt-wrap` + `.sidebar-tooltip` em `globals.css`). Quando o wrapper já é posicionado pelo chamador (`absolute`, `fixed`, `sticky`), o componente não impõe `relative` — esse wrapper já serve de âncora. Onde não há saída (miniatura arredondada, barra empilhada), a informação vai para o nome acessível ou para um rótulo visível ao lado, e a dica não entra.

Para textos longos ou conteúdo rico, não usar tooltip — preferir slide-over/popover.

---

## CaixaSelecao — `caixa-selecao.tsx`

Caixa de seleção do design system (premium-design **v0.28.0**, peça nova do catálogo `caixa-selecao`, em `ajustes/` até chegar ao Tasks). `<input type="checkbox">` de verdade (teclado, leitor de tela, `FormData`), invisível sobre o desenho do sistema. **Nunca** a caixa nativa com `accent-color` (a do Tasks hoje), que não estiliza igual entre navegadores.

| Prop | Tipo | Descrição |
|---|---|---|
| `checked` | `boolean` | Marcada (controlada) |
| `onCheckedChange` | `(marcada: boolean) => void` | Recebe o estado desejado |
| `children` | `ReactNode` | Texto visível à direita da caixa. Sem ele, `aria-label` é obrigatório |
| `disabled`, `aria-label`, `aria-describedby`, `id`, `name`, … | atributos do `input` | Repassados ao `input` (menos `type`, `checked`, `defaultChecked`, `onChange` e `className`) |
| `className` | `string` | Classes do `label` que envolve a caixa |

Anatomia: caixa de 18px com raio `--r-sm` no centro de um alvo de 44×44px. **Marcada:** fundo e borda `--yellow`, visto (`Check`, traço 3) em `--brand-ink`, **iguais nos dois temas** (decisão do dono, 19/11/2026: o amarelo da matriz do Tasks). **Desmarcada:** borda `--premium-gray` (3:1 ou mais sobre a superfície nos dois temas), fundo `--premium-white`; hover com borda `--premium-ink`. **Foco:** contorno 2px `--premium-ink` afastado 2px e halo `--yellow-50`. **Desabilitada:** `opacity-50` e `cursor-not-allowed`; marcada, continua amarela (lê "marcada e travada"). Transição de cor suprimida com `prefers-reduced-motion`.

**Quando usar:** várias escolhas independentes num formulário com botão Salvar, sobretudo em grade (matriz de permissões). Estado binário aplicado na hora continua `Switch`; escolha única é `Select`.

**Pendência registrada:** a caixa da lista de várias escolhas da `FilterBar` (`filter-bar-selecao.tsx`) e do `MultiSelect` é preta (`--premium-ink`), não amarela. Fica como está nesta versão; unificar com a `CaixaSelecao` é decisão futura.

### Matriz de permissões (padrão)

Bloco "Perfil e permissões" do cadastro de pessoa, como no Tasks (`permissoes-matriz.tsx`), com a `CaixaSelecao` no lugar da caixa nativa:

- **Tabela** com borda `--premium-mist` e raio `--r-md`: coluna do módulo (`th scope="row"`, 13px/500) e as colunas **Leitura** e **Escrita** (cabeçalho em eyebrow, 88px, centradas), uma `CaixaSelecao` por célula com `aria-label` "Leitura em Usuários" / "Escrita em Usuários".
- **Escrita inclui leitura:** marcar Escrita marca Leitura e a **trava** (`disabled`) enquanto a Escrita estiver marcada; desmarcar Escrita destrava a Leitura, que continua marcada. A regra é função pura do sistema; a ajuda acima da tabela diz isso por escrito e vai no `aria-describedby` das caixas de Leitura.
- **Administrador** tem acesso total: no lugar da matriz, a frase "Administrador tem acesso total a todos os módulos."
- Sem marcação de coluna inteira ("todos") enquanto houver poucos módulos. A `CaixaSelecao` ainda não tem o estado indeterminado que essa marcação pede.
- A permissão na tela é só dica: quem decide é o servidor.

## FilterBar — `filter-bar.tsx`

Barra de ações única da tela. **Ordem fixa**: FILTROS (esquerda) ► CONTEXTO · VIEWS · FAVORITO (direita). Estado 100% em `searchParams`.

| Prop | Tipo | Descrição |
|---|---|---|
| `filters` | `FilterConfig[]` | Chips de filtro (esquerda) |
| `contextActions` | `ReactNode` | Botões de contexto da tela (primeiro do cluster direito); `actions` sobrevive como **alias legado deprecado** |
| `viewTabs` | `TabConfig[]` | Tabs de visualização — `{ value, label, icon?, count? }` (`count` exibe a contagem ao lado do rótulo) |
| `viewParam` / `defaultView` | `string` | Parâmetro de URL da view (default `view`) |
| `favorito` | `ReactNode` | Estrela — sempre por último |
| `telaKey` | `string` | Liga a **persistência por usuário** dos filtros da tela: restaura o último filtro salvo na abertura (se a URL não trouxer filtros) e salva alterações com debounce (`useFiltrosPersistidos`); "limpar tudo" também apaga o estado persistido. A leitura e a gravação vêm do `FiltrosPersistenciaProvider` (`filtros-persistencia.tsx`; no Tasks, ligado às actions de preferências em `components/layout/filtros-persistencia-tasks.tsx`): sem provedor, `telaKey` não grava nada e o menu de views salvas não aparece (premium-design v0.24.0) |
| `buscaSempreAberta` | `boolean` | Opt-out da busca colapsável, **só no computador** (768px ou mais): ali o campo do filtro `search` fica sempre aberto, com a lupa como ícone. No celular, a busca é sempre a lupa da barra compacta, que abre o campo na linha com um `X` que limpa e fecha (v0.28.1) |
| `permitirQuebra` | `boolean` | Opt-out da linha única — os filtros voltam a quebrar em várias linhas (`flex-wrap`) |
| `recorteLocal` | `boolean` | A tela recorta no navegador o que já carregou, e o servidor não lê os filtros (ex.: calendário do time). A barra escreve a URL pela History API nativa (`history.replaceState`; `pushState` ao aplicar uma view), que o Next sincroniza com `useSearchParams` sem refazer a página. Vale para a mudança de filtro, a restauração do filtro salvo e a aplicação de view. Sem a prop: `router.replace` |
| `paramsDeNavegacao` | `string[]` | Parâmetros que dizem onde a tela está, e não o recorte (ex.: `ano`, `mes` e `dia` do calendário do time). Ficam fora das views salvas e da detecção da view ativa, e seguem na URL ao aplicar uma view |
| `resumoCelular` | `string` | Barra compacta do celular (v0.28.0): texto da linha depois da aba escolhida (ex.: "4 contas", "2 de 4 contas"). A barra não conhece a lista: a tela conta |
| `rotuloFecharPainel` | `string` | Botão do rodapé do painel de filtros do celular (ex.: "Ver 2 contas"). Padrão: "Fechar" |

`FilterConfig`: `{ key, label, type: "select" | "multiselect" | "daterange" | "toggle" | "search" | "faixa", options?, icon?, placeholder?, searchable?, limiteVisivel?, limpaJunto?, min?, max?, passo?, aoBuscar? }`. `daterange` e `faixa` serializam como `<key>De`/`<key>Ate`. A `faixa` exige `min` e `max` (`passo`, padrão 1). Com `aoBuscar(termo)`, a `search` não grava o termo na URL, nos filtros persistidos nem nas views salvas: o termo fica no estado do componente e chega à função com o mesmo atraso de 300ms, e `""` ao limpar (pelo `X`, ao apagar o campo ou pelo **Limpar filtros**). Serve para busca com dado pessoal (nome, e-mail); a função pode mudar a cada render, porque a barra a guarda em ref. `searchable` força/oculta a busca do dropdown (default: automático a partir de 8 opções); `limiteVisivel` corta a lista **sem termo de busca** (default global: 6 quando a busca está disponível — digitar busca na lista completa; nunca corta sem busca, não corta as escolhidas e não vale para lista dividida em ativos e inativos).

`FilterOption`: `{ value, label, inativo? }`. Com ao menos uma opção `inativo: true`, o painel mostra as seções "Ativos" e "Inativos" (`role="group"`), decididas pela lista completa, e não pelo resultado da busca. No filtro com busca ou com divisão, as escolhidas abrem a lista e a posição só muda ao reabrir, buscar ou limpar; a inativa que está no topo leva "Inativo" à direita. A regra (ordem, corte e divisão) é a função pura `separarOpcoes`, de `lib/helpers/filtros-opcoes.ts`, que vem junto com a peça e serve a quem monta outra tela com as mesmas opções (v0.31.0).

Anatomia dos chips (pill 36px, 13px/500): **idle** (borda mist) → hover borda steel; **ativo** (borda ink); **toggle ligado** (fundo `--brand-ink` fixo + ícone amarelo — ex.: "Ordenar automático"); **select** com dropdown custom (`check` no selecionado; sem escolha, a linha "Todos"; com escolha, "Limpar seleção" no lugar dela, que limpa, fecha e devolve o foco à pílula; `placeholder` com texto próprio, como "Período anterior", é uma opção e continua na lista); **multiselect** com contador invertido, dropdown de checkboxes e "Limpar seleção" quando há escolha (o painel continua aberto, e o foco vai para a busca ou a primeira opção); **daterange** com dois `DatePicker variant="inline"` (Início – Fim, um limitando o outro via `min`/`max`) e, com data, um `X` que limpa as duas (alvo de 40px, 44px no celular) e leva o foco à data inicial; **faixa** com a pílula e o painel em portal dos selects: rótulo resumido ("Nota: 40 a 80", "Nota: a partir de 40", "Nota: até 80"), dois `Input type="number"` "De" e "Até" (alvo de 40px, rótulo acessível) e os botões Limpar e Aplicar; grava ao confirmar (Enter ou Aplicar), ao sair dos campos ou ao fechar pelo clique fora, nunca a cada tecla, e `Esc` descarta; valor fora de `min`..`max` vai para o limite, "de" maior que "até" troca os dois e valor não numérico na URL é ignorado; **search** = lupa colapsável que expande a um campo de 200px (foca ao abrir, debounce de 300ms para a URL, `Esc`/blur vazio recolhe; com termo, um `X` de limpar com alvo de 24×24px, o único do campo, que limpa e recolhe). Nenhum controle nativo do navegador, nem o "x" do `type="search"` (ver [Campo de busca](#campo-de-busca--campo-buscatsx)). Com algum filtro ativo além da busca, aparece o botão redondo amarelo **Limpar filtros**, com o ícone de funil (`FunnelX`); só com a busca ativa, o `X` dela basta.

Comportamento estrutural: os filtros vivem em **linha única com rolagem horizontal** (scrollbar oculta) e os dropdowns renderizam em **portal `position: fixed`** (`popoverPos` + `motionPreset("menu")`) — não são cortados pela rolagem da barra. Toda mudança de filtro/visão **reseta a paginação** (remove `?pagina=`) via `useSetParams` (exportado — `router.replace` + `scroll: false`, ou `history.replaceState` com `{ local: true }`, que é o que `recorteLocal` usa), e a troca de view passa por View Transitions quando disponíveis (`navegarComTransicao`).

**No computador (768px ou mais), uma linha só, como no Tasks.** Busca, filtros e "Limpar filtros" à esquerda, com rolagem horizontal dos filtros (barra de rolagem escondida); contexto, abas e favorito à direita, **na mesma linha**. As abas nunca descem para a linha de baixo: falta espaço, os filtros rolam. Só o opt-out `permitirQuebra` deixa a barra quebrar. Regra do dono (19/11/2026), que a peça já cumpria; a barra compacta abaixo não muda nada no computador.

**No celular (abaixo de 768px, `md`), barra compacta** (premium-design v0.28.0, decisão do dono de 19/11/2026; serve a lista com abas e filtros e a lista só com filtros):

- **Linha (44px):** o resumo (a aba escolhida em negrito e o `resumoCelular`, em `--premium-gray`, `aria-live="polite"`), os botões de contexto, views salvas e favorito (use botões só-ícone, §4.27), a busca colapsada em lupa e o botão de filtros.
- **Busca:** fechada, botão de 44px com a lupa; aberta, ocupa a linha (menos o botão de filtros), esconde o resumo e tem sempre um `X`: com termo, "Limpar busca" (limpa e fecha); sem termo, "Fechar a busca" (fecha e devolve o foco à lupa). O foco aparece no chip inteiro (borda `--premium-ink` e halo `--yellow-50`). Vale também com `buscaSempreAberta`, que só mantém o campo aberto no computador (v0.28.1); a troca é por CSS (`md:`), sem medir a tela.
- **Botão de filtros:** 44×44, ícone `ListFilter` (três riscos de tamanhos diferentes, para não repetir o ícone da gaveta), nome "Filtros" ou "Visão e filtros" (com abas), com ", N filtros ativos" quando há filtro. Com filtro ativo, borda e ícone `--premium-ink` e o número num selo `--yellow`/`--brand-ink` no canto; aberto, fundo `--c-emphasis`. `aria-expanded` e `aria-controls`. Só aparece se há abas ou filtros além da busca.
- **O número conta só filtros**: a busca fica à vista e não entra (`contarFiltrosAtivos`, em `filtros-ativos.ts`).
- **Painel que desce e empurra o conteúdo** (não sobrepõe): altura de 0 a auto em 200ms (`grid-template-rows`), sem animação com `prefers-reduced-motion`. Fechado, fica `invisible` (fora do Tab e do leitor de tela). Cartão com borda `--premium-mist`, raio `--r-lg`, `--sh-sm`:
  - grupo **Visão** (as abas) em cima: controle segmentado em colunas iguais até três abas; lista, uma por linha (44px, visto e borda esquerda `--yellow` na escolhida), a partir de quatro;
  - grupo **Filtros** embaixo, um por linha: seleção, várias escolhas e faixa com o rótulo acima (eyebrow 11px) e o gatilho na largura toda (44px) mostrando só o valor ("Todos", "Proposta", "40 a 80"); interruptor e período na largura toda, com o rótulo dentro. "Limpar filtros" é texto sublinhado com o funil no cabeçalho do grupo, só com filtro ativo;
  - rodapé com o botão escuro `rotuloFecharPainel` ("Ver 2 contas"), que fecha o painel.
- **Fechar:** o mesmo botão, o rodapé ou `Esc` dentro do painel ou no botão; o foco volta ao botão. O `Esc` de um menu de filtro aberto fecha só o menu.
- **Um controle só por filtro:** a peça não duplica nada para o celular. No computador, os invólucros do painel ficam `display: contents` e a ordem da linha vem de `order`; por isso os testes em jsdom (sem CSS) veem um controle de cada, mais o resumo e o botão de filtros.
- **Nomes acessíveis (v0.28.1):** o gatilho que mostra só o valor no celular tem um `aria-label` que contém os dois textos à vista, o do computador e o do celular (WCAG 2.5.3, "rótulo no nome"; regra `label-content-name-mismatch` do axe), e não depende do tamanho da tela: seleção única "Situação: Todas" ou "Situação: Desativadas"; várias escolhas "Origem: Todos" ou "Origem, 2 opções: Site, Evento"; faixa "Nota: Qualquer valor" ou "Nota: 10 a 80"; período (v0.29.2), um nome por botão, "Período: Início" e "Período: Fim" sem data, "Período: início 01/12/2026" e "Período: fim 31/12/2026" com data (antes, "Período: data inicial" e "Período: data final", sem o texto à vista). O contador da seleção múltipla aparece só no computador: no celular, o gatilho já lista as opções escolhidas. Na v0.28.0, o nome era só o rótulo ("Situação", "Origem: 2 opções"), e o axe reprovava o painel aberto no celular.

**Estrutura dos menus de seleção (v0.29.1).** O painel em portal não tem papel próprio. Dentro dele ficam, nesta ordem, o campo de busca (quando há), o botão "Limpar seleção" (quando há escolha, v0.31.0), a lista `role="listbox"` (com o `aria-label` do filtro e, na seleção múltipla, `aria-multiselectable`), que contém só `role="option"` ou `role="group"` de opções ("Ativos" e "Inativos"), e o texto "Nenhum resultado.", fora da lista. A estrutura é a mesma com e sem busca, e igual à do `Select`. Antes, o painel inteiro era o `listbox`, e o axe reprovava a regra `aria-required-children` em todo filtro com busca. O painel da `faixa` continua `role="dialog"`. Teste que espera a animação do menu olha o painel (o pai do `listbox`): a opacidade anima nele, não na lista.

Subexport **`ViewTabsPill`** (`compacta?: boolean`, que a `FilterBar` passa no painel do celular; fora dela, sem a prop, nada muda): o grupo de tabs de visão com pílula deslizante (indicador CSS medido por ref), para telas que precisam de um **segundo** grupo de abas fora da barra e em outro param (ex.: abas "Todas/Para hoje/Atrasadas" da visão Tabela) — reusar com `useSetParams` mantém visual e reset de página num só lugar.

**Boas práticas**: nenhuma tela dispõe filtros/views/favorito fora da barra; criação **não** entra na barra (é do FAB); zonas ausentes não renderizam, mas a ordem das presentes nunca muda.

As classes de chip, o menu (`dropdownPanelClass`, `useDropdownPortal`) e o item de seleção (`SingleSelectItem`, com `apoio?` para um texto curto à direita, ex.: "Inativo") moram em [`pilula.tsx`](#pilula-e-pilulaselect--pilulatsx) desde a v0.10.0: fonte única para a barra e para as pílulas soltas.

## Pilula e PilulaSelect — `pilula.tsx`

Pílula de ação e de seleção fora da barra (premium-design v0.10.0; ui-guidelines §3.4), com o desenho do chip de filtro. `Pilula` (botão) e `PilulaLink` aceitam `ativa`, `ligada`, `flutuante` (alvo de 40px + `--sh-md`, para flutuar sobre scrim) e `oculta` (fade e saída do `Tab` sem deslocar vizinhos, via `.pilula-oculta` de `css/patterns/pilula.css`). `soIcone` (premium-design v0.15.0): pílula redonda de 40×40px sem rótulo visível, com o desenho do chip; exige `rotulo`, que vira o `aria-label` e a dica (`Tooltip`). É a forma obrigatória das ações no topo do painel de cards flutuantes.

`PilulaSelect<V>`: `rotulo` (nome do menu e prefixo do nome do gatilho), `valor`, `opcoes: { valor, rotulo, rotuloCurto?, contagem?, secao? }[]`, `onEscolher`, `icone?`, `contagem?` (selo `--premium-ink` na pílula; acima de 99, "99+"), `ativa?`, `flutuante?`, `largura?` (px fixos: a pílula não muda de tamanho entre opções; use com `rotuloCurto`, que é o que a pílula mostra, enquanto o menu mostra `rotulo`). Menu da `FilterBar` com seção (eyebrow + divisória), contagem por opção, foco na opção escolhida ao abrir, setas/Home/End, `Enter` escolhe e `Esc` fecha só o menu (sai com `preventDefault`, e o overlay hospedeiro ignora a tecla). Dentro de diálogo modal, o menu abre **dentro** do diálogo: fora, o `aria-modal` o tiraria da árvore de acessibilidade.

## SegmentedTabs — `segmented-tabs.tsx`

Tabs segmentadas standalone, mesmo visual das views do FilterBar, sincronizadas a um parâmetro de URL. Para quando as abas vivem fora da barra (ex.: ao lado da busca em Lançamentos). A pílula ativa **desliza** (indicador CSS medido por ref, recalculado por `ResizeObserver`) e a troca usa View Transitions quando disponíveis.

| Prop | Tipo | Descrição |
|---|---|---|
| `tabs` | `SegmentedTab[]` | `{ value, label, icon?, badge? }` — `icon` é `ReactNode` já renderizado (atravessa a fronteira server → client); `badge` é um selo após o label (ex.: `<Badge>` de contagem) |
| `param` | `string` | Parâmetro de URL da aba ativa |
| `defaultValue` | `string` | Aba usada quando a URL não traz `param` |
| `clearParams` | `string[]` | Parâmetros zerados ao trocar (ex.: paginação) |

Acessível: `role="tablist"` / `role="tab"` / `aria-selected`.

## SortControls — `sort-controls.tsx`

Controles de ordenação sincronizados ao param `sort` da URL (helpers em `lib/helpers/view-sort`). Mudar a ordenação **reseta a paginação** — mesmo contrato da FilterBar (`router.replace` + `scroll: false`).

- **`useViewSort()`** — hook que lê/escreve `{ field, dir }` no param `sort`.
- **`SortableTh`** (`field`, `label`, `className?`, `title?`) — cabeçalho de coluna clicável de tabela: alterna a direção, exibe seta ↑/↓ no ativo e publica `aria-sort`; `title` serve de tooltip explicativo da métrica.
- **`ColumnSortToggle`** (`paramKey`, `title`) — toggle só-ícone no header de coluna do kanban (o campo é fixo por kanban; o param próprio guarda só a direção). Cicla natural → ascendente → descendente → natural; ativo = chip `--brand-ink` com ícone amarelo (mesmo idioma do toggle ligado da FilterBar).

## Pagination — `pagination.tsx`

Controle único de paginação: Anterior · "Página X de Y" · Próxima. Escreve `?pagina=` preservando os demais parâmetros (`router.replace` + `scroll: false`); página 1 **remove** o param.

| Prop | Tipo | Default | Descrição |
|---|---|---|---|
| `pagina` / `paginas` | `number` | — | Estado atual/total |
| `param` | `string` | `"pagina"` | Permite paginar listas independentes na mesma tela |

Com `paginas <= 1` os controles somem, mas o componente ainda renderiza o **respiro do fim da listagem** (`pb-[26px]`) — o padding precisa ser do último elemento em fluxo (margem do último filho e padding do `<main>` não entram na área rolável). Botões desabilitados nos limites; `aria-live` no contador; `<nav aria-label="Paginação">`.

## ColunaInfinita — `coluna-infinita.tsx`

Carregamento incremental dos cartões de uma coluna de Kanban: renderiza o primeiro lote (`KANBAN_LOTE_INICIAL`) e carrega mais (`KANBAN_LOTE_INCREMENTO`) conforme a **sentinela** do fim entra na área visível (`useInfiniteWindow`). Genérico (`<T>`):

| Prop | Tipo | Descrição |
|---|---|---|
| `items` | `T[]` | Lista completa (o DnD segue operando sobre o array completo do pai) |
| `getKey` / `renderItem` | `(item, index) => …` | Chave e render de cada cartão |
| `resetKey` | `string` | Reinicia a janela ao mudar (filtro/ordenação/modo) |

Deve ser montado **dentro** do container rolável da coluna. Não renderiza estado vazio (cada tela mantém o seu; o badge de total continua refletindo `items.length`). A sentinela exibe "Carregando mais…" com spinner (`role="status"`).

## Breadcrumb — `breadcrumb.tsx`

Trilha hierárquica que **substitui o "Voltar"** em telas de detalhe.

| Prop | Tipo | Descrição |
|---|---|---|
| `items` | `{ label, href? }[]` | Intermediários com `href` são links; o último é o atual (`aria-current="page"`) |
| `trailing` | `ReactNode` | Elemento inline após o último item (ex.: copiar link) |
| `compact` | `boolean` | Variante reduzida para o header: 10px, linha única sem quebra (último item trunca em 260px), `mt-[3px]` — pensada para ficar sob o subtítulo na topbar |

Padrão: 12px/500, separador `chevron-right` 14px em `--premium-silver`, links `--premium-steel` → hover ink, `mb-2`. `<nav aria-label="Trilha de navegação">`.

## PageHeader — `page-header.tsx`

Registra `eyebrow` / `title` / `subtitle` / `titleAction` no **contexto da topbar** (o título aparece lá, não no corpo) e renderiza apenas as `actions` alinhadas à direita antes do conteúdo. Limpa o contexto ao desmontar. Prop `breadcrumb?: BreadcrumbItem[]` sobrescreve a trilha derivada da rota (rótulos dinâmicos de telas de detalhe) — use identidade estável (literal do render do servidor ou `useMemo`) para evitar re-render em loop; `titleAction` também deve ser memoizado.

---

## useDialogoFoco — `use-dialogo-foco.ts`

Foco de overlay em um lugar só ([`src/lib/hooks/use-dialogo-foco.ts`](https://github.com/agenciapremium/tasks/blob/main/src/lib/hooks/use-dialogo-foco.ts), sobre as funções puras de [`src/lib/foco.ts`](https://github.com/agenciapremium/tasks/blob/main/src/lib/foco.ts)). **Todo overlay com `aria-modal="true"` usa este hook** — reimplementar foco no componente é defeito de revisão.

| Opção | Tipo | Default | Descrição |
|---|---|---|---|
| `aberto` | `boolean` | — | Vira `false` no **início** do fechamento, não ao fim da animação |
| `ref` | ref do elemento | — | O nó que carrega `role="dialog"` |
| `inicial` | ref \| seletor \| `"primeiro"` \| `"nenhum"` | `"primeiro"` | Alvo do foco ao abrir; `"nenhum"` para quem já tem campo com `autoFocus` |
| `escopoInicial` | ref do elemento | o painel | Onde procurar o "primeiro" focável (ex.: o corpo do slide-over, sem o cabeçalho) |
| `alternativo` | ref \| seletor | — | Reserva: painel de leitura (título) e viewport estreita (evita o teclado virtual) |
| `evitarTecladoVirtual` | `boolean` | `true` | Desligue quando digitar é a razão do overlay (busca global) |
| `prender` | `boolean` | `true` | `false` em popover não modal: só devolve o foco, sem trap |
| `estaNoTopo` | `() => boolean` | sempre topo | Consulta a pilha (`estaNoTopo(id)` do `slide-over.tsx`) |
| `reforcoInert` | `boolean` | `true` | Marca o resto da página como `inert` enquanto o overlay está aberto |
| `aoFechar` | `() => void` | — | Roda depois que o foco volta ao gatilho |

Scrim ou irmão que precise continuar clicável com o overlay aberto leva `data-foco-livre` para ficar fora do `inert`; regiões `aria-live` (toast, balão de notificação) também são preservadas.

**`useHaDialogoAberto()`** (v0.30.0), no mesmo arquivo, devolve `true` enquanto algum diálogo prende o foco, que é a condição em que o resto da página fica inerte. Serve a quem deve esperar a pessoa terminar, como o balão de notificação. Popover com `prender: false` não conta. A pilha observada fica em [`src/lib/overlay-pilha.ts`](https://github.com/agenciapremium/tasks/blob/main/src/lib/overlay-pilha.ts).

## SlideOver — `slide-over.tsx`

Painel flutuante de criação/edição — o overlay padrão do sistema (modal central novo é proibido).

| Prop | Tipo | Descrição |
|---|---|---|
| `open` / `onClose` | — | Controlado pelo pai |
| `title` | `string` | Header + nome acessível do painel (`aria-labelledby` no `h2`) |
| `loading` | `boolean` | Barra indeterminada sob o cabeçalho (auto-save/submit) |
| `footer` | `ReactNode` | Rodapé **fixo** de ações: Cancelar (ghost) à esquerda, primária à direita |
| `headerActions` | `ReactNode` | Ações no cabeçalho, à direita do título (ex.: toggle de status) — o nome acessível continua vindo do `title` |
| `menu` | `GrupoMenuAcoes[]` | Menu "Mais ações": botão "⋯" imediatamente à esquerda do "×", com as mesmas classes dele, que abre o [`MenuAcoes`](#menuacoes--menu-acoestsx). Esc com o menu aberto fecha só o menu. Sem a prop (ou sem itens), o cabeçalho fica como antes |

Anatomia: portal em `document.body` (z-50, acima do FAB z-40); scrim `bg-black/40 backdrop-blur-sm`; painel `fixed right-4 top-4 bottom-4 w-[480px] max-w-[calc(100vw-2rem)]`, `--r-xl`, `--sh-lg`; entrada e saída animadas via `AnimatePresence` + presets `scrim`/`slideOver`. Corpo rolável; header e footer fixos.

**Empilhamento (aninhado)**: renderize o segundo `<SlideOver>` como **descendente** do conteúdo do primeiro. Pilha global garante: `Esc` fecha só o painel do topo (o scrim fecha o próprio painel); scroll do body restaura quando o último fecha. Prefira aninhamento ao wizard quando o sub-fluxo é opcional/independente.

**Foco**: gerenciado pelo [`useDialogoFoco`](#usedialogofoco--use-dialogo-focots) — entra no primeiro campo do conteúdo (ou no título, em painel de leitura e em viewport estreita), `Tab` cicla dentro do painel do topo e o foco volta ao gatilho ao fechar. Botão de fechar com `aria-label="Fechar"`.

## MenuAcoes — `menu-acoes.tsx`

Menu de ações genérico (ui-guidelines §4.37): um botão "⋯" que abre ações em grupos. Peça do catálogo `menu-acoes`; a navegação pura (próximo item habilitado, Home/End, altura estimada, âncora à direita) fica na peça `menu-acoes-nav` (`menu-acoes-nav.ts`), com teste em `node --test`.

| Prop | Tipo | Padrão | Descrição |
|---|---|---|---|
| `grupos` | `GrupoMenuAcoes[]` | obrigatório | `{ rotulo?: string; itens: ItemMenuAcoes[] }[]`; grupo vazio some, menu sem item não renderiza |
| `rotulo` | `string` | `"Mais ações"` | Nome acessível do gatilho e do menu (em linha de lista, inclua o registro: "Mais ações de Vitor Lima") |
| `gatilho` | `ReactNode` | ícone `MoreHorizontal` | Conteúdo do botão |
| `classeGatilho` | `string` | 40×40 com borda `--premium-mist` | Substitui as classes do botão (o `SlideOver` passa as do "×") |
| `largura` | `number` | `240` | Largura do painel, em px |
| `fundoGatilho` | `"claro" \| "escuro"` | `"claro"` | Fundo em que o gatilho fica (v0.28.0). `claro`: aberto, fundo `--premium-bone` e texto `--premium-ink`. `escuro`: gatilho na barra lateral (o perfil no rodapé), escura nos dois temas: hover e aberto com fundo `--c-sidebar-elevated` e texto `--brand-on-ink`, como no Tasks |

`ItemMenuAcoes`: `id`, `rotulo`, `icone?` (`LucideIcon`), `onSelect`, `perigo?` (texto em `--danger`), `desabilitado?: string | false` (o texto é o motivo, mostrado na dica e no rótulo acessível).

Comportamento: portal no `body` posicionado pelo `popoverPos`, alinhado à direita do gatilho e preso à tela; *roving tabindex* nos itens habilitados (setas com volta nas pontas, Home, End); Enter/Espaço acionam (o menu fecha e o foco volta ao gatilho antes do `onSelect`); Esc e Tab fecham só o menu, com `stopPropagation` num listener nativo do painel (o `SlideOver` não fecha); uma camada transparente de clique fora fecha só o menu. ARIA: `aria-haspopup="menu"`, `aria-expanded`, `role="menu"`, `role="group"` rotulado, `role="menuitem"`, `aria-disabled`.

```tsx
<SlideOver open onClose={fechar} title={item.nome} footer={rodape}
  menu={podeEscrever ? [
    { rotulo: "Unidades", itens: [
      { id: "baixa", rotulo: "Dar baixa", icone: PackageMinus, desabilitado: semUnidade && "Sem unidade disponível", onSelect: darBaixa },
    ] },
    { rotulo: "Item", itens: [
      { id: "arquivar", rotulo: "Arquivar item", icone: Archive, perigo: true, onSelect: arquivar },
    ] },
  ] : undefined}
>
```

**Perfil no rodapé da barra lateral** (v0.28.0, decisão do dono de 19/11/2026): o gatilho é o `MenuAcoes` com `fundoGatilho="escuro"` e `classeGatilho` com as classes do rodapé (`sidebar-user`, texto `--brand-on-ink`). Aberto, ele fica escuro nos dois temas, nunca branco: nome em `--brand-on-ink`, cargo e chevron em `--c-sidebar-muted` (o `--premium-gray` não chega a 4,5:1 sobre `--c-sidebar-elevated`). O sistema não sobrescreve as cores do estado aberto por fora.

```tsx
<MenuAcoes
  rotulo={`Menu da conta: ${nome} ${perfil}`}
  fundoGatilho="escuro"
  classeGatilho="sidebar-user flex w-full items-center gap-[11px] rounded-[var(--r-sm)] px-1 py-3.5 text-left text-[color:var(--brand-on-ink)]"
  gatilho={<>{avatar}{nomeECargo}</>}
  grupos={grupos}
/>
```

Pendência: os menus "⋯" de Quadros (`card-menu-contexto.tsx`) e de Views salvas (`views-salvas-menu.tsx`) ainda são implementações próprias e devem migrar para o `MenuAcoes`.

## ConfirmDialog — `confirm-dialog.tsx`

Diálogo central de confirmação (`--r-xl` + `--sh-lg`, máx. 420px, preset `modal`).

| Prop | Tipo | Default | Descrição |
|---|---|---|---|
| `open`, `onClose`, `onConfirm` | — | — | Controlado |
| `title` / `message` | `string` | — | 18/700 + 13.5 `--premium-steel` |
| `confirmLabel` / `cancelLabel` | `string` | `"Excluir"` / `"Cancelar"` | — |
| `variant` | `"danger" \| "primary"` | `danger` | Cor da ação primária — destrutivo nunca usa amarelo |
| `tone` | `"danger" \| "neutral"` | `danger` | Ícone do cabeçalho: alerta vermelho ou relógio neutro |
| `loading` | `boolean` | — | Desabilita ações, primária mostra "Processando..." |
| `error` | `string` | — | `FormErrorBanner` inline — diálogo permanece aberto na falha |
| `confirmDisabled` | `boolean` | `false` | Para diálogos com campo inválido |
| `autoFocusConfirm` | `boolean` | `true` | Desligue quando há campo com `autoFocus` |
| `secondaryAction` | `{ label, onClick, icon? }` | — | Ação secundária **destrutiva** entre Cancelar e a primária (ex.: "Excluir definitivamente" no diálogo de arquivar) — para gestos com duas saídas; a confirmação da irreversível vive num segundo diálogo |
| `children` | `ReactNode` | — | Conteúdo extra (ex.: campo de horas — padrão "entrada rápida") |

Foco pelo [`useDialogoFoco`](#usedialogofoco--use-dialogo-focots) (foca a primária ao abrir, prende o `Tab` na caixa, devolve ao gatilho), `Esc` cancela, `Enter` confirma, menos com o foco em outro botão do diálogo ("Cancelar", a ação secundária ou um botão do `children`), em que Enter ativa o próprio botão (v0.29.2); num `Textarea` ou elemento editável do `children`, Enter quebra a linha e Ctrl+Enter (Cmd+Enter no macOS) confirma (regra pura em `src/lib/helpers/tecla-confirmacao.ts`). Uso imperativo via hook **`useConfirm`** (`const ok = await confirm({ title, message })` — requer `ConfirmProvider`).

Renderiza em **portal no `document.body`**, montado só ao abrir: entra depois de qualquer overlay já aberto (slide-over, painel de cards) e por isso fica por cima dele na mesma camada `z-50`, fora do `inert` que o overlay aplicou ao resto da página (antes, dentro da árvore da app, herdava esse `inert` e ficava sob o scrim).

## PainelCards — `painel-cards.tsx`

Diálogo modal **sem moldura** (padrão "Painel de cards flutuantes" de `padroes-de-interacao.md`, premium-design v0.10.0). Primeiro uso: central de notificações do sino, interna e do portal. Implementação de referência: [`painel-cards.tsx`](https://github.com/agenciapremium/tasks/blob/main/src/components/ui/painel-cards.tsx) no Tasks.

| Prop | Tipo | Descrição |
|---|---|---|
| `open` / `onClose` | — | Controlado pelo pai |
| `titulo` | `string` | Nome do diálogo (`h2` visualmente oculto, alvo do foco ao abrir) |
| `ancoraRef` | `RefObject<HTMLElement>` | Gatilho: o X fica centralizado sobre ele a partir de 768px ([`painel-cards-pos.ts`](https://github.com/agenciapremium/tasks/blob/main/src/lib/painel-cards-pos.ts)) |
| `topo` | `ReactNode` | Pílulas à esquerda do X; cada filho vira uma peça animada. Ações vão como `Pilula soIcone` (nunca com rótulo escrito), para a linha não quebrar no celular e a ação ficar ao lado do X |
| `base` | `ReactNode` | Pílulas da base (direita; a primeira de duas vai para a esquerda). Sem filhos, a base não existe |
| `rotuloFechar` | `string` | Nome acessível do X (default `"Fechar"`) |
| `totalItens` | `number` | Quantos itens a cascata mostra (a base entra depois) |
| `rolarAoTopo` | `number` | Mude o valor para a lista voltar ao topo (ex.: item novo em tempo real) |

Filhos da lista: `PainelCardsItem` (`indice`, `total`, `chega?`, `itemId?` para `data-item-id`) e `PainelCardsRotulo` (rótulo de dia em pílula). Pilha de overlays compartilhada com o `SlideOver` ([`overlay-pilha.ts`](https://github.com/agenciapremium/tasks/blob/main/src/lib/overlay-pilha.ts)), foco por [`useDialogoFoco`](#usedialogofoco--use-dialogo-focots), animação por `painelVariantes` (ver [motion.md](motion.md)).

## BotaoLido — `botao-lido.tsx`

Botão só com ícone para marcar como lido (premium-design v0.10.0; ver `padroes-de-interacao.md` §"Painel de cards flutuantes"). **Não lido**: `<button>` amarelo (`bg-brand text-on-brand`, igual nos dois temas), 36px com alvo de 40px, hover `--brand-amber` + `--sh-gold`, dica pelo `Tooltip`, foco em anel duplo `--c-surface` + `--premium-ink` (um anel amarelo sumiria sobre o amarelo). **Lido**: indicador verde tonal (`--success-bg`/`--success`, `role="img"`, `aria-label="Lida"`), sem foco e sem clique. A troca anima com `.lido-vira` (`css/motion.css`: pulso, onda verde e traço do ícone; nada sob movimento reduzido). Referência: [`botao-lido.tsx`](https://github.com/agenciapremium/tasks/blob/main/src/components/ui/botao-lido.tsx).

**Portal white-label** (premium-design v0.15.0): no portal do cliente, o amarelo da marca dá lugar ao acento do cliente (`--portal-accent` no fundo, `--portal-on-accent` no ícone; paleta fechada calibrada para AA nos dois temas), e a borda de chegada (`.flash-borda`) usa o mesmo acento, sobrescrito no escopo do portal. O verde de "lida" não muda. Nenhum token novo.

| Prop | Tipo | Descrição |
|---|---|---|
| `lido` | `boolean` | Estado atual |
| `onMarcar` | `() => void` | Ação do botão amarelo (não navega: interrompe o clique) |
| `rotulo` | `string` | Nome acessível com o assunto (`Marcar “Título” como lida`) |
| `dica` / `rotuloLido` | `string` | Default `"Marcar como lida"` / `"Lida"` |
| `icone` | `LucideIcon` | Default `CheckCheck` (os "dois V"; o olho é ícone de tipo) |
| `onVirou` | `() => void` | Chamado quando o botão focado vira indicador, para o hospedeiro mover o foco |

## NotificacaoCard — `notificacao-card.tsx` (layout)

Card de notificação das três superfícies (painel do sino, central `/notificacoes`, sino do portal): ícone e cor do tipo (`TIPO_ICONS`/`TIPO_COLORS`, exportados daqui), título e mensagem em até 2 linhas, data já formatada pelo hospedeiro (`quando`) e `BotaoLido`. Com `href`, o card inteiro é o link (`onAbrir`); sem, não é clicável. Variantes `flutuante` (`--sh-md`) e `pagina` (`--sh-sm`); `chega` liga a borda amarela de chegada (`.flash-borda`). Estados em card: `NotificacaoCardEsqueleto`, `NotificacaoCardVazio`, `NotificacaoCardErro`. Anatomia e medidas do card em `padroes-de-interacao.md` §"Painel de cards flutuantes". Referência: [`notificacao-card.tsx`](https://github.com/agenciapremium/tasks/blob/main/src/components/layout/notificacao-card.tsx).

## Lightbox — `lightbox.tsx`

Visualizador full-viewport de materiais (`role="dialog"` + `aria-modal`, z-[60]). Fundo escuro **fixo** `bg-black/90` nos dois temas (exceção documentada: mídia em tela cheia). Props: `files: DriveFile[]`, `index`, `onIndexChange`, `onClose`, `context: DriveContext`.

Imagem com zoom (botões +/−/reset, 1×–4× em passos de 0,5) e arrastar quando ampliada, com fallback em cascata original → rendição do Drive → erro; documento (PDF, Office e Google nativos) no contexto da demanda (`{ demandaId }`) abre no [`CartaoDocumento`](#cartaodocumento--cartao-documentotsx), com Abrir, Baixar e Abrir no Drive (em Quadros e na biblioteca do cliente segue "não suportado"); vídeo/áudio/demais tipos via `DriveMediaViewer`; navegação ←/→ restrita ao conjunto passado (botões desabilitados nos extremos); contador `i / n`; fecha por Esc/botão com **saída animada** (o `onClose` corre ao fim do fade); foco pelo [`useDialogoFoco`](#usedialogofoco--use-dialogo-focots) (entra no botão de fechar, cicla nos controles e volta ao gatilho); trava o scroll do body.

**Contrato de dimensionamento**: o wrapper direto da mídia leva `flex h-full w-full items-center justify-center overflow-hidden` e **nenhuma classe de tamanho vai ao `DriveMediaViewer`**. O `h-full` dá altura definida ao pai — sem ela, o `max-h-full` interno do leitor computa como `none` e o vídeo vertical renderiza no tamanho natural, cortado pelo `overflow-hidden` do palco. Vale igual no fallback do `ZoomableImage` em `stage === "failed"`.

## DriveMediaViewer — `drive-media-viewer.tsx`

Leitor próprio de mídia do Drive — reproduz **imagem, vídeo e áudio** servindo o conteúdo original pela rota de proxy; **nunca** um `<iframe>` do Drive (preview instável, sobretudo vídeo). Props: `file: DriveFile`, `context: DriveContext`, `className`.

Imagem começa pelo original em alta e, se o formato não renderizar no navegador (PSD, TIFF), cai para a rendição "preview" do Drive; só então o estado de erro. `kind: "outro"` e falhas de mídia mostram o cartão de indisponível (ícone `file-question` + nome + motivo, `role="img"` com `aria-label`). Reusado na aba Layouts, no portal do cliente e dentro do Lightbox.

**Já define `max-h-full max-w-full`** e concatena o `className` recebido. Não mande outra restrição de tamanho por cima: `cn()` é join puro (ver [`ui-guidelines.md`](ui-guidelines.md) §2.8), as duas classes convivem e quem vence depende da ordem do CSS gerado. Quem precisa mudar o tamanho ajusta o **wrapper**.

## CartaoDocumento — `cartao-documento.tsx`

Cartão de um documento de layout (PDF, Word, PowerPoint, Excel e Google Slides, Docs e Sheets), no palco do portal do cliente e no `Lightbox` da equipe. Nenhum primitivo cobria "capa + tipo + ações de arquivo", por isso é componente próprio, compartilhado pelas duas superfícies. Props: `documento` (`PortalDocumento`: `driveId`, `nome`, `tipo`, `tamanho`, `modificadoEm`, `nativoGoogle`), `contexto` (a credencial do proxy de mídia: `{ demandaId }`, `{ token, demandaId? }` ou `{ portalDemandaId }`), `acoes` (Abrir e Baixar liberados), `superficie` (`"portal" | "equipe"`, muda só os textos de orientação), `linkDrive?` ("Abrir no Drive", só a equipe), `onErro` (o toast de quem monta) e `className`. Quem monta passa `key={documento.driveId}`, para a capa recomeçar a cada documento.

**Anatomia**: `<article>` com `aria-label` "Documento {tipo}: {nome}", superfície `--c-surface`, borda `--premium-mist`, `--r-lg`, `--sh-lg`, largura até 600px. Em linha a partir de `sm` (capa 160×200 à esquerda); empilhado no celular (capa com a largura toda, 132px de altura). Ao lado da capa: nome (15px/700, `--c-ink`, quebra em qualquer ponto), linha com o selo do tipo (`Badge` no tom do tipo, com o ícone) e o tamanho (`--c-muted`, "12,1 MB"; o Google nativo não tem tamanho), as ações e a nota de orientação.

**Capa**: a miniatura do Drive pela rota de miniatura com `capa=1` (sem miniatura, a rota responde 404 em vez de servir o arquivo original), sobre `--c-sunken`, `object-contain`. Enquanto carrega e na falha fica o ícone grande do tipo (48px), sem mensagem de erro; com a capa carregada, um selo redondo com o ícone do tipo no canto inferior direito. O `ref` da imagem confere `img.complete` na montagem: capa que carrega antes da hidratação não dispara `onLoad` no React.

**Ícone e cor por tipo** (lucide, só tokens semânticos existentes; cada um tem valor próprio no tema escuro):

| Tipo | Ícone | Cor | Rótulo |
|---|---|---|---|
| PDF | `FileText` | `--danger` | "PDF" |
| Word / Google Docs | `FileText` | `--info` | "Word" / "Google Docs" |
| PowerPoint / Google Slides | `Presentation` | `--warning` | "PowerPoint" / "Google Slides" |
| Excel / Google Sheets | `FileSpreadsheet` | `--success` | "Excel" / "Google Sheets" |

A regra mora pura em `portal-midias.ts` (`tipoDocumentoCliente`, `rotuloDocumento`, `VISUAL_DOCUMENTO`); o componente só traduz o nome do ícone e do tom. `IconeDocumento` (exportado) desenha o ícone do tipo na cor do tipo, ou na cor do pai com `semCor` (dentro do `Badge`); é o mesmo ícone das miniaturas da faixa do portal e da aba Layouts.

**Ações**: links (`<a>`), nunca `<button>`, com o visual do `Button` por `buttonVariantClasses`:
- **Abrir** (PDF e Google nativo): `target="_blank"`, `rel="noopener"`, ícone `ExternalLink`, `aria-label` "Abrir {nome} em nova aba". O PDF abre no visualizador do navegador; o Google nativo abre exportado em PDF.
- **Baixar** (todos): atributo `download` com o nome do arquivo, ícone `Download`, `aria-label` "Baixar {nome}". O Google nativo baixa exportado em PPTX, DOCX ou XLSX.
- **Abrir no Drive** (só `linkDrive`, a equipe): `ghost`, ícone `ExternalLink`.
- A principal é `primary` (Abrir quando existe, senão Baixar) e a outra `ghost`; Word, PowerPoint e Excel só têm Baixar. Alvo de pelo menos 44px (`min-h-[44px]`) nas duas superfícies. Nota abaixo dos botões: "Abre em outra aba." (PDF), "Abre em outra aba, em PDF. Baixar entrega o arquivo editável." (Google nativo) ou "O navegador não exibe este formato: baixe para ver." (Office).
- Os links funcionam sozinhos (clique do meio, Ctrl/⌘ + clique, abrir em nova aba). No clique comum o cartão confere a resposta antes de entregar, para mostrar o erro no lugar certo: PDF e Office passam por um `HEAD` na rota (a mesma decisão de acesso, sem ler o conteúdo) e então abrem ou baixam pelo link; o Google nativo é lido por `fetch` (a exportação só se confere lendo, e é limitada a cerca de 10 MB pelo Drive) e entregue por URL de blob. Abrir cria a aba ainda no clique, para o navegador não bloquear; bloqueada, segue o link.

**Estados**
- **Hover**: o do `Button` (`primary` vai a `--gold`; `ghost` troca a borda para `--premium-ink`).
- **Foco visível**: borda `--premium-ink` + halo `--yellow-50` (`0 0 0 2px`). O `primary` reserva uma borda transparente para o foco caber sem mudar o tamanho. Só o halo não basta no tema claro: some sobre o branco.
- **Preparando**: durante a conferência, o rótulo vira "Abrindo..." ou "Preparando...", com `aria-busy`, sem spinner, e os links não aceitam novo clique.
- **Sem ações** (`acoes` falso, peça antes da aprovação do cliente): no lugar dos botões, a nota "Disponível quando a peça chegar para a sua aprovação." em `--c-sunken` com borda `--premium-mist`.
- **Exportação grande** (a rota responde 413 com `codigo: "exportacao_grande"`): aviso inline com `AlertTriangle` em `--warning-bg`, borda e texto `--warning`, numa região `aria-live="polite"`. Texto no portal: "Este arquivo é grande demais para abrir pelo portal. Peça à equipe."; na equipe: "Este arquivo é grande demais para exportar pelo Tasks. Abra no Drive."
- **Erro genérico**: `onErro` com "Não foi possível abrir o documento. Tente de novo." ou "Não foi possível baixar o documento. Tente de novo."; 403 vira "Este documento ainda não está disponível.". O portal passa o próprio toast; o `Lightbox` passa `useToast().warning`.

**Tema escuro**: superfície, borda e texto por `--c-surface`, `--premium-mist`, `--c-ink` e `--c-muted`; capa sobre `--c-sunken`; cores de tipo pelos tokens semânticos, que já têm valor no escuro. Contraste AA nos dois temas (ui-guidelines §9).

## EmojiPicker — `emoji-picker.tsx` (+ `emoji-picker-panel.tsx`)

Seletor de emoji do DS (gatilho `smile-plus` 40px + popover). Encapsula o **emoji-mart em modo vanilla** (decisão de projeto de 02/07/2026 — o `@emoji-mart/react` trava em React 18 e o `@atlaskit/emoji` foi descartado por depender de serviço remoto): dataset **local**, i18n pt, emojis **nativos** — a seleção devolve o caractere unicode. **Nenhum consumidor importa emoji-mart diretamente** — só este wrapper.

| Prop | Tipo | Default | Descrição |
|---|---|---|---|
| `onSelect` | `(emoji: string) => void` | — | Recebe o caractere unicode; o popover fecha |
| `frequentes` | `readonly string[]` | `EMOJIS_FREQUENTES` | Linha de 6 atalhos de 1 clique acima do painel |
| `disabled` | `boolean` | `false` | — |
| `triggerLabel` | `string` | `"Adicionar reação"` | Rótulo acessível do gatilho |
| `align` | `"start" \| "end"` | `start` | Alinhamento horizontal do popover em relação ao gatilho |
| `triggerClassName` | `string` | — | Substitui o estilo do gatilho para casar com o consumidor |

Comportamento: painel completo (busca/categorias/tom de pele) carregado **sob demanda** via `next/dynamic` (`ssr: false`, skeleton com spinner) — fora do bundle inicial do board; um ErrorBoundary degrada para só os atalhos frequentes se o carregamento falhar (**reagir nunca quebra**). Portal em `document.body` (z-[60], `popoverPos` com flip/clamp, reposiciona em scroll/resize); Esc fecha e devolve o foco ao gatilho. Tema segue a classe `dark` do documento (o toggle do Tasks, não o SO), observada via `MutationObserver`.

`emoji-picker-panel.tsx` (interno, default export): instancia o `Picker` do core do emoji-mart via `parent` (shadow DOM próprio — estilos não vazam), `set: "native"`, grade fixa de 7 colunas, tom de pele junto à busca, linha de frequentes do picker desligada (a nossa fica acima).

---

## Toast — `toast.tsx` + `useToast`

Feedback transitório, não bloqueante. **Nunca instanciar direto** — disparar via `useToast()` (`lib/hooks/use-toast`):

```tsx
const toast = useToast();
toast.success("Cliente salvo.");
toast.info("Link copiado.");
toast.warning("Verifique a conexão.");
toast.success("Lançamento arquivado.", { action: { label: "Desfazer", onClick: undo } });
```

API (`ToastApi`): `success` / `info` / `warning` / `show({ message, variant, ... })` — todos retornam o `id` — e `dismiss(id)`. Opções por chamada: `duration` (ms, default 4000) e `action` (`{ label, onClick }`).

Visual de marca: fundo **`--brand-ink` fixo** nos dois temas, ícone/acentos em amarelo, mensagem 13px em `--brand-on-ink`. A variante muda **só o ícone** (`check-circle-2` / `info` / `alert-triangle`). Posição: topo central, offset 76px, z-[100], `aria-live="polite"` + `role="status"`, entrada/saída via preset `toast`.

Comportamento: auto-dismiss **4s**, pausa em hover/foco (o tempo restante é preservado), fila máx. **3** (descarta o mais antigo), botão de dispensar 40px. **Undo opcional** via `action` — para ações reversíveis, execute na hora e ofereça desfazer (em vez de confirmar antes); irreversíveis continuam no `ConfirmDialog`.

> [!CAUTION]
> **Erro de submit não usa toast** — vai para `FormErrorBanner` inline. Requer `ToastProvider` no shell autenticado.

## Fab — `fab.tsx`

Entrada **única** de criação do shell autenticado (telas não repetem botões "Novo X").

| Prop | Tipo | Descrição |
|---|---|---|
| `principal` | `FabItem` | Primeira criação permitida (botão amarelo 56px) |
| `secundarias` | `FabItem[]` | Atalhos de 44px revelados no hover/foco/toque |

`FabItem = { key, label, icon, onClick }`. Conjunto estático (ordem em `fab-actions.ts`): Criar demanda → Criar atividade → Criar projeto, filtrado por RBAC (sem permissão alguma, não renderiza). Desktop: clique no principal cria direto, dial no hover (o rótulo do principal aparece ao expandir); mobile (`hover: none`): toque abre o dial com a principal como primeiro item. **Arrastável** (posição em `localStorage`, limitada à viewport, respeita `safe-area-inset`; arraste fecha o dial e suprime o clique). Acessível: alvo ≥ 44px, `aria-haspopup`/`aria-expanded`, setas ↑/↓, Esc, animação suprimida sob `prefers-reduced-motion`.

**Variação contextual (padrão próprio reconhecido, [`ui-guidelines.md`](ui-guidelines.md) §4.18.1).** Em sistema sem criação global, cada tela monta o seu `<Fab principal secundarias />` com as criações do próprio módulo, e os slide-overs de criação vivem na tela. Mesma anatomia, comportamento, teclado e arraste; RBAC pela escrita do módulo da tela (sem escrita ou sem criação, não renderiza); a zona de contexto da `FilterBar` nunca leva criação, e o `ContextIconButton` `destaque` passa a marcar a ação principal da tela (Salvar, Abrir painel), só-ícone e por último. Uso: painel do Biolink Premium (`saas-08-panel-screen-patterns`).

## DigitandoIndicador — `digitando-indicador.tsx`

Linha "<nome> está digitando…" da presença efêmera, junto à thread de comentários. Props: `nomes: string[]`, `className`. Renderiza `null` com a lista vazia — **some sozinha** quando o chamador expira os sinais (~5s após o último). Vários nomes são unidos com `Intl.ListFormat` pt-BR ("A e B estão digitando…"). Três pontos pulsam em `--premium-silver` (`motion-safe:animate-pulse`); `aria-live="polite"` anuncia sem roubar o foco.

---

## AccordionItem — `accordion.tsx`

Bloco colapsável **controlado pelo pai** (`open`/`onToggle`) — permite regras como "só o mais recente expandido" (aba Layouts).

| Prop | Tipo | Descrição |
|---|---|---|
| `title` | `ReactNode` | Dentro do gatilho |
| `meta` / `actions` | `ReactNode` | Contagem/selo e ações — **fora** do `<button>` (HTML válido) |
| `open` / `onToggle` | — | Controlado |
| `className` | `string` | — |

Gatilho `<button aria-expanded aria-controls>` ≥ 44px com chevron que rotaciona 180°; o corpo monta/desmonta com transição de altura via **`Expansivel`**. Cabeçalho `--premium-paper`, moldura `--premium-mist`.

## Expansivel — `expansivel.tsx`

Primitivo de recolher/expandir **altura** com transição suave (`height: 0 ↔ auto` + opacity, ~200ms, curva `--ease`), via `AnimatePresence` — anima também o recolhimento antes do desmonte. Props: `open`, `children`, `id?`, `className?`. Usado por accordion, raias do Kanban e árvore de docs. `height` não é transform, então a duração é zerada manualmente sob `prefers-reduced-motion`; o `overflow` só recorta durante o trânsito (expandido e parado fica `visible`, para não cortar sombras de card, anel de foco ou colunas com rolagem horizontal).

## TextoExpansivel — `texto-expansivel.tsx`

Colapsa qualquer conteúdo (texto plano ou HTML rico) a uma prévia de altura limitada com fade e botão "ver mais"/"ver menos" — exibido **apenas quando o conteúdo realmente transborda** (mede `scrollHeight` contra a altura da prévia, recalculando via `ResizeObserver`; medir em px funciona igual em `whitespace-pre-wrap` e no `.md-view` multi-bloco).

| Prop | Tipo | Default | Descrição |
|---|---|---|---|
| `children` | `ReactNode` | — | Conteúdo colapsável |
| `alturaRecolhida` | `number` | `140` | Altura máxima (px) da prévia |
| `fadeColor` | `string` | `var(--c-surface)` | Cor de fundo do gradiente de fade (token, sem hex) |
| `expandirAoFocar` | `boolean` | `false` | Expande quando algo dentro recebe foco — necessário com conteúdo editável (ex.: RichEditor da descrição) |
| `acoes` | `ReactNode` | — | Ações do consumidor na mesma linha do controle (ex.: "Salvar"); com elas a linha aparece mesmo sem transbordo |
| `className` | `string` | — | — |

Transição de altura via Motion (~200ms; instantânea sob `prefers-reduced-motion`); expandido termina em altura `auto` (conteúdo editável cresce livre); `aria-expanded`/`aria-controls` no botão.

## EmptyState — `empty-state.tsx`

Estado vazio centralizado: `icon` (38px `--premium-silver`), `title` (15/700 steel), `description` (12.5 gray, máx. 300px), `action` (ghost sm opcional). Microcopy: ação positiva + próximo passo ("Nenhuma demanda hoje. Que tal revisar a fila de aprovações?"). Para drop areas: borda `2px dashed var(--premium-mist)`.

As telas de rota "não encontrada" (`app/(app)/not-found.tsx` e `app/not-found.tsx`) repetem esta **anatomia** (ícone, título, descrição, ações) com o título em `h1`, porque ali ele é o título da tela e não o de um bloco.

## ErroRota — `erro-rota.tsx`

Tela de erro de rota. Um único componente alimenta todos os `error.tsx`, que ficam com três linhas e só escolhem a variante.

| Prop | Tipo | Default | Descrição |
|---|---|---|---|
| `error` | `Error & { digest?: string }` | — | O erro que o boundary capturou |
| `aoTentarDeNovo` | `() => void` | — | Reexecuta o segmento. No Next 16 é o `unstable_retry` do `error.tsx` (refaz o fetch e re-renderiza); `reset` só limpa o estado do boundary e serve de alternativa |
| `variante` | `"app" \| "publico" \| "portal" \| "neutra"` | `app` | `app` = dentro do layout autenticado, só tokens (segue o tema); `publico` = fundo `--brand-ink` com a logo, para os shells fora do app; `portal` e `neutra` = sistemas com portal white-label (ver abaixo) |
| `inicio` | `string` | `/` | Destino do caminho de volta (raiz do shell público quando houver) |

- Anatomia: ícone `AlertTriangle` em disco (`--danger-bg` no app, `--c-sidebar-elevated` no público), `h1` "Algo deu errado", texto de orientação, `Referência: <digest>` e duas ações: `Button primary` "Tentar de novo" e link "Voltar para o início".
- **Portal white-label** (premium-design v0.15.0; primeiro uso: portal da marca do Premium Assets). `portal`: dentro do layout do portal do cliente, com a identidade do cliente pela camada de tokens do portal (`--portal-accent` e derivados), **sem a marca da agência**, e com o contato de atendimento da agência no texto de orientação. `neutra`: sem marca alguma (nem do cliente, nem da agência), para o link público de compartilhamento e para a falha do layout raiz em endereço de portal, quando a identidade do cliente ainda não está disponível. Nenhuma das duas cria token.
- **Nunca** mostra a mensagem da exceção em produção; em desenvolvimento ela aparece dobrada em `<details>`. `console.error(error)` no `useEffect` é o único registro (monitoramento externo é decisão de infraestrutura à parte).
- Usado também por `app/global-error.tsx`, que renderiza o próprio `<html>`/`<body>`, importa o `globals.css` e aplica o tema salvo com o trecho anti-FOUC do layout raiz (§9). Lá não há provider algum: o componente depende só de tokens e de `next/link`.

## Skeleton — `skeleton.tsx`

Blocos de carregamento usados pelos `loading.tsx` das rotas. Todos são `aria-hidden` (forma, não conteúdo), pintados em `--premium-bone` e pulsam apenas sob `motion-safe`.

| Bloco | Props | Uso |
|---|---|---|
| `SkeletonLinha` | `largura`, `altura`, `raio` (`"sm" \| "md" \| "pilula"`), `className` | Linha de texto, campo, chip de filtro |
| `SkeletonCard` | `altura`, `className` | Stat card, painel, card de cadastro |
| `SkeletonTabela` | `linhas`, `colunas`, `className` | Tabela com faixa de cabeçalho |
| `SkeletonKanban` | `colunas`, `cards`, `className` | Board com trilhas e cartões |

O raio vem do prop `raio`, não do `className`: `cn()` não resolve conflito de utilitário (§2.8). Um lint barra `animate-spin` em `**/loading.tsx` (ver Estados de carregamento em `padroes-de-interacao.md`).

## CodeBlock — `code-block.tsx`

Bloco de código com realce e copiar, usado em `/docs`.

| Prop | Tipo | Default |
|---|---|---|
| `code` | `string` | — (conteúdo bruto — é o que vai à área de transferência) |
| `language` | `"bash" \| "json" \| "javascript" \| "text"` | `text` |
| `label` | `string` | rótulo por linguagem ("curl", "JSON", "JavaScript", "Código") |

Realce por tokenizador leve próprio (`code-highlight.ts`, sem dependência) emitindo classes `.tok-*` que apontam para os tokens `--code-*`. Botão copiar 40px com micro-animação Copy → Check e `toast.success("Copiado.")` (falha → `toast.warning` sem perder conteúdo) — requer `ToastProvider`. `<pre>` com rolagem horizontal fina (`.code-scroll`), `whitespace-pre`.

## code-highlight — `code-highlight.ts`

Utilitário de suporte do CodeBlock: `tokenize(code, lang)` devolve `CodeToken[]` (`{ cls: "tok-*" | null, text }`) por regras de regex sticky para `bash`, `json` e `javascript` (`text` = sem realce). Retorna **dados, nunca HTML** — o componente renderiza cada token como texto, o que elimina risco de injeção. As cores dos `.tok-*` vêm dos tokens de code theme em `globals.css` (sem hex no componente).

## Editor rico: uma experiência, dois motores

O sistema tem **dois motores** de texto rico, por causa do formato que cada lado grava, e **uma só experiência**:

| Onde | Componente | Motor | Formato gravado |
|---|---|---|---|
| Briefing, copy/legenda, descrição de atividade, ajuste, comentário | [`RichEditor`](https://github.com/agenciapremium/tasks/blob/main/src/components/ui/rich-editor.tsx) | Tiptap | string **Markdown** (GFM) |
| Página da base de conhecimento | [`BlocoEditor`](https://github.com/agenciapremium/tasks/blob/main/src/components/conhecimento/bloco-editor.tsx) | BlockNote | lista de **blocos JSON** com `id` estável (a API v1 e o MCP editam bloco a bloco) |

Trocar o motor de qualquer dos dois lados quebraria um contrato de dados, então a convergência acontece na camada de experiência, em `components/ui/editor/`:

- [`adaptador.ts`](https://github.com/agenciapremium/tasks/blob/main/src/components/ui/editor/adaptador.ts) — a lista de comandos (`COMANDOS_EDITOR`), os atalhos canônicos (`ATALHOS_CANONICOS`), o contrato `ComandosEditor` e o despachante de atalhos. **Fonte da verdade**: comando ou atalho novo nasce aqui.
- [`tiptap.ts`](https://github.com/agenciapremium/tasks/blob/main/src/components/ui/editor/tiptap.ts) e [`blocknote.ts`](https://github.com/agenciapremium/tasks/blob/main/src/components/ui/editor/blocknote.ts) — um adaptador por motor, cobertos por teste de contrato (`adaptadores.test.ts`: mesma lista de membros, mesmos atalhos).
- [`toolbar.tsx`](https://github.com/agenciapremium/tasks/blob/main/src/components/ui/editor/toolbar.tsx) — a barra, declarativa sobre a lista. Ordem fixa: `[negrito, itálico, riscado] [título, subtítulo] [lista, numerada] [citação, código] [link, tabela, imagem] [mencionar]`. Botão de ícone com alvo ≥ 40×40, dica pelo `Tooltip` (nunca `title`), `aria-pressed` pelo estado e `disabled` quando o comando não se aplica ao campo (ex.: "Imagem" sem provedor de upload, "Mencionar" sem lista de colaboradores). É dona do diálogo de URL do link e do seletor de arquivo da imagem.
- [`moldura-editor.tsx`](https://github.com/agenciapremium/tasks/blob/main/src/components/ui/editor/moldura-editor.tsx) — a moldura dos dois: anatomia do `Textarea` (§4.8), com `bare` para o editor se fundir a um contêiner que já é a caixa.
- [`mencao-lista.tsx`](https://github.com/agenciapremium/tasks/blob/main/src/components/ui/editor/mencao-lista.tsx) — o popover de menção `@`, o mesmo no comentário e na página de docs.
- [`drive-colagem.ts`](https://github.com/agenciapremium/tasks/blob/main/src/components/ui/editor/drive-colagem.ts) — a regra única de reconhecimento do Google Drive ao colar.
- [`lib/editor/limpar-html-colado.ts`](https://github.com/agenciapremium/tasks/blob/main/src/lib/editor/limpar-html-colado.ts) — a limpeza única da colagem de Word, Google Docs e páginas web (com testes).

Atalhos (Ctrl no Windows/Linux, Cmd no Mac): `B` negrito · `I` itálico · `Shift+X` riscado · `Alt+2` título · `Alt+3` subtítulo · `Shift+8` lista · `Shift+7` lista numerada · `Shift+9` citação · `Alt+C` bloco de código · `K` link. Valem igualmente nos dois motores, porque quem os aplica é o despachante compartilhado, não o que cada biblioteca traz de fábrica.

O que **não** converge, e por quê: o editor de blocos mantém o menu de barra `/` (é parte do modelo de blocos) e o arrastar de bloco; o editor Markdown mantém as regras de entrada de Markdown. A barra flutuante do Mantine fica desligada.

**Regra**: comando novo entra na lista compartilhada e nos dois adaptadores, nunca só em um lado.

## RichEditor — `rich-editor.tsx`

Editor rico dos **campos Markdown** do sistema (Tiptap + Markdown GFM, client-only/SSR-safe via `immediatelyRender: false`). Barra, atalhos, moldura e colagem vêm da camada comum acima.

| Prop | Tipo | Descrição |
|---|---|---|
| `value` / `onChange` | `string` / `(markdown) => void` | Lê e escreve **Markdown** |
| `label`, `placeholder`, `error`, `onBlur`, `id`, `className` | — | Como nos demais campos |
| `extraExtensions` | `AnyExtension[]` | Extensões Tiptap adicionais (ex.: menção `@` do comentário do card); desligado por padrão |
| `autoFocus` | `boolean` | Foca o editor ao montar (resposta / pré-preenchido) |
| `bare` | `boolean` | "Sem casca": remove borda/raio/realce de foco para se fundir a um contêiner pai que já é a caixa (ex.: composer de comentário); o divisor da toolbar fica |
| `onImageFiles` | `(files: File[]) => void` | Colar/soltar imagem **delegada** ao consumidor (ex.: comentário → lista de anexos), sem inserir no corpo |
| `uploadImage` | `(file: File) => Promise<string \| null>` | Sobe cada imagem e a **incorpora inline** como `![](url)` (ex.: briefing), com indicador "Enviando imagem…" — só a URL final entra no documento (nunca blob temporário). Sem nenhuma das duas, a imagem colada é ignorada |

Toolbar: a comum dos dois editores (ver "Editor rico: uma experiência, dois motores"). O link abre um **dialog próprio** (substitui `window.prompt`; Esc cancela, Enter aplica, botão "Remover link"). Sublinhado desabilitado (não existe em Markdown puro); "Mencionar" fica desabilitado nos campos que não recebem a extensão de menção, e "Imagem" nos que não recebem `uploadImage`.

Comportamento de links dentro do editor: caminho do Google Drive colado vira link `drive://` (clique único **copia** o caminho remontado para o SO do usuário; duplo clique entra em edição); link externo (`http/https/mailto/tel`) — clique único **abre em nova aba**, duplo clique edita; link **online** do Drive exibe a barra fixa de ações (`DriveLinkActions`) no hover/foco/clique, que persiste até clique fora/Esc/outro link. Links programáticos são inseridos com um espaço sem marca depois (o mark é inclusivo na borda — sem isso o próximo texto seria absorvido). **Nunca escrever atributos no DOM do editor** (o `title` do mark link é absorvido pelo documento e corrompe a digitação) — rótulos de hover ficam no modo leitura.

**Regra**: todo campo de texto longo nasce com ele (não `<textarea>`); em formulários por `FormData`, espelhe o valor em `<input type="hidden">`.

## MarkdownView — `markdown-view.tsx`

Renderização somente leitura do Markdown salvo: `renderMarkdownSafe` (`marked` GFM + `DOMPurify`, com esquema `drive:` permitido), classe `.md-view` com a tipografia do DS. Par de leitura do RichEditor. Props: `markdown`, `className`.

Interações: trechos `drive://` viram alvos de "copiar caminho" (clique/Enter/Espaço copiam o caminho remontado para o SO, com `title`/`aria-label` anunciando o destino); links externos abrem em nova aba (via renderer seguro); links **online** do Drive mostram a barra fixa `DriveLinkActions` no hover/foco/clique único (sem navegar — abrir fica no botão da barra), fechada por clique fora/Esc.

## DriveLinkActions — `drive-online-link.tsx`

Barra de ações de um link online do Google Drive: **dois botões redondos de 40px** — copiar o caminho do sistema (par `--c-emphasis`, com spinner/estado "Copiado" dentro dele) e abrir em nova aba (superfície clara com borda). Props: `href`, `tooltipSide` (`top` default), `className`.

A resolução do caminho (server action `resolverCaminhoDrive`) dispara em **prefetch na montagem** e é memoizada por URL na sessão (`resolveDrivePathCached`, exportada): uma chamada em voo por URL, falhas seguram novas tentativas por 30s. Se a resolução falhar (sem acesso / não configurado / erro), o botão de copiar é **omitido** — degradação graciosa, sem toast. O caminho copiado é remontado para o SO/prefixo do usuário (`useDrivePrefs().remount`). Também exporta `posicaoBarraDrive(anchor, wrap)` — posição da barra ancorada ao canto superior direito do link (último client rect), clampada ao wrapper, abaixo do link quando não há espaço acima — usada por RichEditor e MarkdownView.

## DrivePrefsProvider — `drive-prefs-context.tsx`

Contexto de suporte às preferências de caminho do Drive. `DrivePrefsProvider` recebe `initial?: DrivePrefs` (SO + prefixo configurados pelo usuário) e detecta o SO do navegador após a hidratação. `useDrivePrefs()` devolve `{ os, prefix, configured, osMismatch, remount(canonical) }` — `remount` converte o caminho canônico para o SO/prefixo do usuário. Fora do provider (testes, portal público) o hook devolve um fallback seguro (`remount` = identidade).

---

## BarChart — `bar-chart.tsx`

Barras agrupadas em SVG próprio (sem lib), com linha sobreposta opcional de escala própria (ex.: saldo acumulado — suporta negativos). Entrada animada: as barras crescem da base (`scaleY` escalonado; neutralizado sob reduced-motion).

| Prop | Tipo | Descrição |
|---|---|---|
| `categorias` | `string[]` | Eixo X |
| `series` | `{ label, cor, valores }[]` | `cor` = **token** (`"var(--success)"`), nunca hex |
| `linha` | `{ label, cor, valores }` | Linha sobreposta opcional |
| `marco` | `{ antesDe, rotulo }` | Marco vertical tracejado em `--premium-steel` antes da categoria `antesDe`, com rótulo (ex.: "preferências adotadas" no gráfico de ajustes do QG). Mencione o marco na `descricao` |
| `formatarValor` | `(v) => string` | Eixo/tooltips — default `moedaCompacta`; gráficos de contagem passam um formatador de inteiros |
| `descricao` | `string` | `aria-label` + `<title>` |
| `altura` | `number` | default 220 |

Largura acompanha o container (ResizeObserver); abaixo do mínimo legível (`max(480, categorias × 72)`), entra scroll horizontal. **Rolagem acessível**: quando o container rola na horizontal (largura medida < mínimo, p.ex. 375 px), ele vira `role="region"` focável (`tabIndex=0`) com `aria-label` = a descrição acessível (no `LineChart`, com os pontos sem dado) e anel de foco `--yellow-50`; sem rolagem não há parada de Tab (axe `scrollable-region-focusable`). Grid `--premium-mist`, texto `--premium-gray`. **A tabela adjacente é a fonte completa dos dados** — o gráfico é resumo visual, nunca a única fonte.

## PieChart — `pie-chart.tsx`

Pizza/rosca em SVG próprio com furo central exibindo o total; retorna `null` com total ≤ 0. Props: `dados: { label, valor }[]`, `descricao`, `tamanho` (168), `formatarValor` (default `moedaCompacta`). Paleta categórica por tokens (`--violet`, `--teal`, `--info`, `--warning`, `--success`, `--danger`, `--slate`, `--amber`). Fatias revelam com fade escalonado. `<title>` por fatia; legenda com valor + % é a fonte completa.

## LineChart — `line-chart.tsx`

Gráfico de linha em SVG próprio para **séries temporais** (ex.: throughput) — mesmo padrão dos outros charts: largura via ResizeObserver com scroll abaixo do mínimo (`max(480, min(pontos, 12) × 56)`), `role="img"` + descrição, cores/grade só por token (linha em `--premium-ink`). Props: `pontos: { label, valor: number | null }[]`, `descricao`, `altura` (220), `formatarValor` (default inteiro). Entrada: a linha se **traça** (`pathLength`) e os pontos surgem depois; durações zeradas sob reduced-motion. Tooltips (`<title>`) e tabela adjacente são a fonte completa. **Rolagem acessível**: quando o container rola na horizontal (largura medida < mínimo, p.ex. 375 px), ele vira `role="region"` focável (`tabIndex=0`) com `aria-label` = a descrição acessível (no `LineChart`, com os pontos sem dado) e anel de foco `--yellow-50`; sem rolagem não há parada de Tab (axe `scrollable-region-focusable`).

- **Lacuna (`valor: null`)**: ponto sem dado, nunca zero. A linha se interrompe ali (trecho isolado de um ponto fica só como ponto), a fatia do eixo vira uma faixa em `--premium-bone` com tooltip "<rótulo>: sem dado", o eixo Y considera só os valores presentes e a descrição acessível ganha "Sem dado em 4/11, 5/11 e 9/11." ao fim.
- **Séries longas**: acima de 12 pontos a largura mínima para de crescer (672 px) e os rótulos do eixo X são espaçados para caber ≥ 46 px cada, com o primeiro e o último visíveis; todos os pontos mantêm o tooltip. Até 12 pontos e sem `null`, o desenho é o mesmo de antes (change qg-insights).

## BarraProgresso — `barra-progresso.tsx`

Barra de progresso **determinada** com preenchimento que cresce da esquerda na entrada (`scaleX` — neutralizado pelo `MotionConfig`). Props: `pct` (0–100, clampado), `background` (CSS do preenchimento — ex.: gradiente por token), `altura` (classe, default `h-2`), `trackClassName`, `className`. Decorativa (`aria-hidden`) — o valor textual fica no consumidor. Client leve, renderizável a partir de server components (recebe só números/strings).

## Contador — `contador.tsx`

Número com contagem crescente animada (`useCountUp`) para stat cards. Props: `valor`, `format` (preserva moeda/%/compacto), `duracao`, `className`. Sob `prefers-reduced-motion` mostra o valor final direto.

## MotionProvider — `motion-provider.tsx`

Provider único de animação do DS: `LazyMotion features={domAnimation} strict` (só `m.*` — o `motion.*` completo lança erro) + `MotionConfig reducedMotion="user"` (respeita `prefers-reduced-motion` por construção) + transição default com a curva `--ease`. Montado nos três shells (app interno, portal do cliente, docs); componentes `m.*` em portal (SlideOver etc.) continuam cobertos — o contexto atravessa `createPortal`.

---

## Cartão de mídia com selos — padrão de domínio

Item de mídia (foto, vídeo, arte) numa grade de miniaturas, com selos sobre a imagem. Não é primitivo de `ui/`: cada sistema monta o seu cartão no domínio (no Tasks, `components/acervo/acervo-cartao.tsx`, tela do Acervo) seguindo este desenho. Regras completas em [`ui-guidelines.md`](ui-guidelines.md) §4.36. Premium-design **v0.23.0**.

| Parte | Desenho |
|---|---|
| Cartão | `<button>` inteiro, `aria-label` "{tipo}: {descrição}"; `--c-surface`, borda `--c-border`, `--r-lg`; hover `--sh-md` + borda `--c-border-strong`; foco borda `--premium-ink` + halo `--yellow-50` |
| Miniatura | 4:3, `object-fit: cover` sobre `--c-sunken`; `loading="lazy"`, `decoding="async"`, `src` versionado; sem miniatura, ícone do tipo 28px `--c-subtle` + extensão 11px `--c-muted` |
| Selo de mídia | `bg-black/75` fixo nos dois temas, branco 11px/700, `--r-sm`, 20px de altura: `Play` + `m:ss` (vídeo) ou `Image` (arte) no canto inferior esquerdo; `+N` com `Tooltip` "N fotos parecidas" no superior direito |
| Selo de estado | Par de status opaco do `Badge` (`--danger-bg`/`--danger`: "Oculto", "Vetado"; `--success-bg`/`--success`: "Aprovado"), com ícone, no canto superior esquerdo; um só, com o motivo no `Tooltip`; só para quem pode ver a decisão |
| Texto | Descrição em até 2 linhas (13px/500, `--c-ink`); metadados em 12px `--c-muted` |
| Carregando | `Skeleton` 4:3 + duas linhas |
| Grade | `role="list"`/`listitem`; `repeat(auto-fill, minmax(176px, 1fr))`, gap 12px; duas colunas abaixo de 640px; "Carregar mais" no fim |

Por que dois desenhos de selo: o de mídia é texto branco sobre a foto, e só o escuro a 75% garante AA sobre qualquer imagem (a mesma exceção do `Lightbox`); o de estado é texto colorido, que só passa AA sobre o fundo opaco do par de status. Nenhum token novo.

## Padrões compostos do shell (`components/layout/`)

| Componente | Papel |
|---|---|
| `sidebar.tsx` | Sidebar 248px `--c-sidebar` (sempre escura) em três partes: faixa da logo com a altura da topbar (88px; 64px abaixo de 768px), lista que rola e rodapé com o menu de conta; item ativo = fundo elevado + texto amarelo + **borda esquerda 3px amarela**; seções 9px/`.22em`; cadeado em itens admin; colapsável a 64px via `data-sidebar-collapsed` em `<html>` (aplicado pré-hidratação); toggle aparece no hover/foco; tooltips só colapsada |
| `topbar.tsx` | `min-h-[88px]` (64px abaixo de 768px, a mesma altura da faixa da logo) translúcida (`/80` + blur 12px + saturate 140%); conteúdo: [menu, só abaixo de 768px] [eyebrow + título + sub + breadcrumb] ← → [busca pill ⌘K 280px] [tema] [ferramentas] [sino]. O usuário não fica aqui: mora no rodapé da sidebar (`account-menu.tsx`) |
| `account-menu.tsx` | Rodapé fixo da sidebar: avatar + nome + papel; o clique abre, para cima, o menu de conta (Minha conta, Trocar de senha, Atalhos de teclado, Sair), escuro nos dois temas (`--c-sidebar`). Popover não modal: `Esc` e clique fora fecham e o foco volta ao gatilho |
| `theme-toggle.tsx` | `moon`/`sun`; alterna `.dark` a cada clique, sem menu de opções, e grava `premium-theme` (ver [`dark-mode.md`](dark-mode.md)) |
| `breadcrumbs.tsx` | Trilha compacta logo abaixo do subtítulo da topbar (`Breadcrumb` com `compact`); só aparece com dois níveis ou mais e some abaixo de 640px |
| `notificacoes-bell.tsx` | Icon-btn com selo do número de não lidas (`--danger`, "99+" acima de 99); abre o [`PainelCards`](#painelcards--painel-cardstsx) com a pílula de seleção ("Todas", "Não lidas" e as categorias com não lidas), "Marcar todas como lidas", as 20 recentes agrupadas por dia e "Ver todas" (ver [`ui-guidelines.md`](ui-guidelines.md) §3.2) |
| `notificacao-list.tsx` | Central `/notificacoes`: cards por dia, "Marcar N como lidas" sobre o recorte da `FilterBar` (Categoria, "Apenas não lidas", Período) e paginação de 25 (ver [`ui-guidelines.md`](ui-guidelines.md) §3.2.1) |
| `search-dialog.tsx` | Busca global `⌘K` |
| `fab-shell.tsx` | Monta o FAB + slide-overs de criação autocontidos |
| `page-header-context.tsx` | Contexto que leva título/eyebrow/sub/breadcrumb do `PageHeader` à topbar |
| `realtime-connection-provider.tsx` | Conexão realtime única do shell (presença/eventos) — fonte dos `PresenteRealtime` consumidos por `PresencaAvatares`/`DigitandoIndicador` |

Padrões de demandas com identidade própria (fora de `ui/`, documentados no [`ui-guidelines.md`](ui-guidelines.md) §4.7, §4.13–4.14): **workflow timeline/builder**, **comentários com menção `@`** (chip info, persistência `@[colaboradorId:Nome]`), **histórico vertical** (bolinha 30px em cor semântica + linha de 2px).

## Padrões próprios reconhecidos (auditoria 2026-08-04)

Casos que **não** devem ser migrados para os primitivos — são bespoke por decisão, não por descuido (todos reconferidos no código em 2026-08-04):

| Caso | Justificativa |
|---|---|
| Inputs de horas/minutos do `tempo-manual-dialog` | Padrão **entrada rápida** (§4.24): largura fixa 76px, 15px tabular-nums — métrica própria |
| CTAs grandes do portal (gate de e-mail e aprovação: 52px, sentence-case) | Identidade do portal cliente mobile-first; usam **tokens** corretamente, mas não a tipografia uppercase do `Button` |
| Paletas hex `STAGE_COLORS` / `COLORS` de departamento | São **dados persistidos** (cor gravada no banco), não estilo de componente |
| Campos de busca com lupa dentro de pickers/dropdowns | Padrão próprio compacto (ColaboradorPicker, Select, MultiSelect, dropdowns do FilterBar); busca solta na tela usa o `CampoBusca` |
| Busca em pílula do cabeçalho do portal white-label (Premium Assets) | Pílula de 40px com campo real e `⌘K`, aprovada no portal do cliente; segue a regra de um só controle de limpar (o `X` do sistema, igual ao do `CampoBusca`). Premium-design v0.15.0 |
| Botões redondos minimalistas do workflow (concluir/apagar/mover) | §4.7 — identidade da timeline |
| "Novo lançamento" como ação de contexto do financeiro | O conjunto do FAB é **estático** (demanda/atividade/projeto); criação de lançamento vive na zona de contexto da tela |
| FAB contextual por tela (Biolink Premium) | O sistema não tem criação global: cada tela monta o seu FAB com as criações do módulo; na barra, o `destaque` marca a ação principal da tela (Salvar, Abrir painel), e não há linha de ações com texto (`ui-guidelines.md` §4.18.1). Mesma anatomia e comportamento do `Fab`; não misturar com o FAB global no mesmo sistema. Premium-design v0.22.0 |
| Superfícies **sempre escuras** (gate do portal, header de aprovação, login, toast, tooltip) | Usam `--brand-ink`/`--c-sidebar-*` — **nunca** `--premium-ink` como fundo (ele vira claro no escuro) |
| Toggle-chips com estado ativo invertido | Usam `--c-emphasis`/`--c-on-emphasis` (invertem certo no escuro); o chip toggle da FilterBar e o `ColumnSortToggle` usam `--brand-ink` fixo para o ícone amarelo ler |
