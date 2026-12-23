/**
 * Tipos e regras puras da `FilterBar`: a configuração de cada filtro e de cada
 * aba. A ordem, a busca e o limite das opções moram em `lib/helpers/filtros-opcoes`.
 */
import type { useSearchParams } from "next/navigation";
import type { LucideIcon } from "lucide-react";

export type FilterType = "select" | "multiselect" | "daterange" | "toggle" | "search" | "faixa";

export interface FilterOption {
  value: string;
  label: string;
  /**
   * Fora de atividade (ex.: colaborador ou cliente desativado). Basta uma opção assim
   * para o painel separar a lista em "Ativos" e "Inativos", nesta ordem.
   */
  inativo?: boolean;
}

export interface FilterConfig {
  /** Chave usada na URL (para `daterange` e `faixa` vira `<key>De` e `<key>Ate`). */
  key: string;
  label: string;
  type: FilterType;
  options?: FilterOption[];
  icon?: LucideIcon;
  /** Texto exibido quando nenhum valor está selecionado (tipos select). */
  placeholder?: string;
  /**
   * Força (ou oculta) o campo de busca nas opções (`select`/`multiselect`).
   * Default: automático — aparece quando há ao menos `BUSCA_A_PARTIR_DE` opções
   * (`filtros-opcoes.ts`).
   */
  searchable?: boolean;
  /**
   * Limite de opções exibidas **enquanto não há termo de busca** (ex.: 5). Ao
   * digitar, a busca abrange a lista completa (não só as visíveis por padrão). As
   * escolhidas ficam no topo e não contam no limite.
   */
  limiteVisivel?: number;
  /**
   * Chaves de URL que saem junto quando este filtro é limpo (`select` e
   * `multiselect`), na mesma escrita. Para filtros que só fazem sentido com
   * este preenchido (ex.: "Onde está" depende de "Responsável"), de modo que
   * não sobre parâmetro órfão na URL nem no filtro persistido.
   */
  limpaJunto?: string[];
  /**
   * Limites da `faixa` (filtro de faixa numérica, "de" e "até"). Obrigatórios
   * quando o tipo é `faixa`: o valor fora deles vai para o limite mais próximo.
   */
  min?: number;
  max?: number;
  /** Incremento dos campos da `faixa`. Padrão 1. */
  passo?: number;
  /**
   * Busca fora da URL (`search`): com a função, o termo fica só no estado do
   * componente e chega aqui com o mesmo atraso da busca pela URL, e `""` ao
   * limpar. Não vai para a URL, para os filtros persistidos nem para as views
   * salvas. Para buscas com dado pessoal (nome, e-mail). Pode mudar a cada
   * render: a barra a guarda em ref.
   */
  aoBuscar?: (termo: string) => void;
}

/** Atualizações de URL de um filtro, somando as chaves dependentes quando ele é limpo. */
export function comDependentes(
  filter: FilterConfig,
  valor: string | null,
): Record<string, string | null> {
  const updates: Record<string, string | null> = { [filter.key]: valor };
  if (valor === null) for (const k of filter.limpaJunto ?? []) updates[k] = null;
  return updates;
}

export interface TabConfig {
  value: string;
  label: string;
  icon?: LucideIcon;
  /** Contagem exibida ao lado do rótulo (ex.: abas "Todas 128" da Tabela). */
  count?: number;
}

/** Leitura dos parâmetros da URL, como o `useSearchParams` devolve. */
export type ParamsDaUrl = ReturnType<typeof useSearchParams>;

/** Escrita na URL: `null` remove a chave. */
export type EscreverParams = (updates: Record<string, string | null>) => void;

/** Props dos controles de um filtro com menu (seleção e faixa). */
export interface PropsControleFiltro {
  filter: FilterConfig;
  searchParams: ParamsDaUrl;
  setParams: EscreverParams;
}
