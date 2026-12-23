/**
 * Regra pura das opções de um filtro `select` ou `multiselect` (change
 * `filtros-selecionados-ativos-limpar`, D1 a D4): busca, corte, escolhidas no topo
 * e divisão entre ativos e inativos. A `FilterBar` e a folha de filtros do celular
 * decidem por aqui.
 *
 * Módulo puro (sem React, sem `window`): o `filter-bar.tsx` é client e tem JSX, e o
 * runner `node --test` não o alcança.
 */

/** O mínimo de uma opção de que a regra precisa. */
export interface OpcaoFiltravel {
  value: string;
  label: string;
  /** Colaborador ou cliente fora de atividade. Uma só na lista já a divide em seções. */
  inativo?: boolean;
}

/** O mínimo de um `FilterConfig` de que a regra precisa. */
export interface FiltroComOpcoes<O extends OpcaoFiltravel = OpcaoFiltravel> {
  options?: readonly O[];
  searchable?: boolean;
  limiteVisivel?: number;
}

/** A partir deste tamanho a lista ganha campo de busca automaticamente. */
export const BUSCA_A_PARTIR_DE = 8;

/**
 * Limite padrão de opções exibidas (sem termo) quando a busca está disponível e a
 * lista é longa — padrão global (capability filter-bar-busca-layout-global), no mesmo
 * espírito do filtro "Projeto" da Gestão de Demandas. `limiteVisivel` por filtro
 * sobrescreve; nunca corta quando não há busca (itens ficariam inacessíveis).
 */
export const LIMITE_VISIVEL_PADRAO = 6;

// Busca acento/caixa-insensível — mesmo padrão de multi-select.tsx / select.tsx.
const norm = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");

/** O filtro mostra campo de busca sobre as opções. */
export function mostrarBuscaPara(filtro: FiltroComOpcoes): boolean {
  return filtro.searchable ?? (filtro.options?.length ?? 0) >= BUSCA_A_PARTIR_DE;
}

/**
 * A lista se divide em "Ativos" e "Inativos". Olha a lista completa, e não o resultado
 * da busca: os títulos não podem aparecer e sumir conforme se digita.
 */
export function listaDividida(filtro: FiltroComOpcoes): boolean {
  return (filtro.options ?? []).some((o) => o.inativo);
}

/**
 * Quantas opções não escolhidas aparecem sem termo; `null` = não cortar. Usa
 * `limiteVisivel` quando o filtro o define. Senão, aplica o `padrao` só com busca
 * disponível e lista maior que ele. Lista dividida não recebe o padrão: com seis itens,
 * a seção "Inativos" nunca apareceria.
 */
export function limiteEfetivo(
  filtro: FiltroComOpcoes,
  padrao: number = LIMITE_VISIVEL_PADRAO,
): number | null {
  if (filtro.limiteVisivel != null) return filtro.limiteVisivel;
  if (!mostrarBuscaPara(filtro) || listaDividida(filtro)) return null;
  return (filtro.options?.length ?? 0) > padrao ? padrao : null;
}

/** As opções a exibir, já separadas e na ordem da tela dentro de cada grupo. */
export interface OpcoesSeparadas<O extends OpcaoFiltravel = OpcaoFiltravel> {
  /** No topo, sem título. Vazio nas listas curtas de ordem fixa. */
  escolhidas: O[];
  /** Sem divisão, todas as demais ficam aqui. */
  ativas: O[];
  inativas: O[];
  dividida: boolean;
  /** Quantas opções aparecem, somando os três grupos. */
  total: number;
}

/**
 * Busca, corta e separa as opções de um filtro.
 *
 * `topo` são os valores escolhidos quando o painel abriu, e não os de agora: com a
 * posição fixa, marcar uma opção não a tira de baixo do ponteiro. As escolhidas só
 * sobem quando há busca ou divisão; em lista curta (Prioridade, Status) tudo está à
 * vista e a ordem tem significado. O limite vale só para as não escolhidas.
 */
export function separarOpcoes<O extends OpcaoFiltravel>(
  filtro: FiltroComOpcoes<O>,
  {
    topo,
    termo = "",
    limite = limiteEfetivo(filtro),
  }: { topo: readonly string[]; termo?: string; limite?: number | null },
): OpcoesSeparadas<O> {
  const dividida = listaDividida(filtro);
  const sobem = dividida || mostrarBuscaPara(filtro);
  const t = norm(termo.trim());
  const achadas = (filtro.options ?? []).filter((o) => !t || norm(o.label).includes(t));

  const escolhida = (o: O) => topo.includes(o.value);
  const escolhidas = sobem ? achadas.filter(escolhida) : [];
  const demais = sobem ? achadas.filter((o) => !escolhida(o)) : achadas;

  let vagas = t || limite === null ? Infinity : limite;
  const cortar = (grupo: O[]) => grupo.filter((o) => escolhida(o) || vagas-- > 0);
  const ativas = cortar(dividida ? demais.filter((o) => !o.inativo) : demais);
  const inativas = cortar(dividida ? demais.filter((o) => o.inativo) : []);
  const total = escolhidas.length + ativas.length + inativas.length;
  return { escolhidas, ativas, inativas, dividida, total };
}

/**
 * A linha neutra do `select` é genérica: diz "Todos" ou repete o nome do filtro. Só
 * ela dá lugar ao "Limpar seleção". Texto próprio ("Período anterior", "Mês corrente")
 * é uma opção com significado e continua no painel.
 */
export function neutraGenerica(filtro: { label: string; placeholder?: string }): boolean {
  return (
    !filtro.placeholder ||
    filtro.placeholder === filtro.label ||
    /^tod[oa]s$/i.test(filtro.placeholder)
  );
}
