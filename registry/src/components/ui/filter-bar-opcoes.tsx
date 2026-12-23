"use client";

import { useState, type ReactNode, type RefObject } from "react";
import { Search, X } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  mostrarBuscaPara,
  separarOpcoes,
  type OpcoesSeparadas,
} from "@/lib/helpers/filtros-opcoes";
import { useDropdownPortal } from "@/components/ui/pilula";
import type { FilterConfig, FilterOption } from "@/components/ui/filter-bar-config";
import { PainelFiltro } from "@/components/ui/filter-bar-painel";

/*
 * Painel de opções dos filtros de seleção da `FilterBar`: a busca, o "Limpar
 * seleção" e a lista na ordem escolhidas, ativas e inativas (premium-design
 * v0.31.0). A regra da ordem e do corte é pura, em `lib/helpers/filtros-opcoes`.
 */

// Campo de busca reusado pelos dropdowns de select/multiselect (foco visível,
// teclado e tokens semânticos claro/escuro).
function OpcoesBusca({
  value,
  onChange,
  label,
}: {
  value: string;
  onChange: (v: string) => void;
  label: string;
}) {
  return (
    <div className="relative">
      <Search
        size={14}
        className="absolute top-1/2 left-2 -translate-y-1/2 text-[var(--premium-gray)]"
      />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={(e) => e.stopPropagation()}
        placeholder="Buscar..."
        aria-label={`Buscar em ${label}`}
        autoFocus
        className="w-full rounded-[var(--r-sm)] border border-[var(--premium-mist)] bg-[var(--premium-paper)] py-[6px] pr-2 pl-7 text-[13px] text-[var(--premium-ink)] focus:border-[var(--premium-ink)] focus:shadow-[0_0_0_2px_var(--yellow-50)] focus:outline-none"
      />
    </div>
  );
}

/** Limpa só este filtro. Alvo de 40px no computador e 44px no celular. */
function LimparSelecao({
  label,
  comBusca,
  onClick,
}: {
  label: string;
  comBusca: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={`Limpar seleção de ${label}`}
      className={cn(
        "flex min-h-10 w-full cursor-pointer items-center gap-2 rounded-[var(--r-sm)] px-2 text-left text-[13px] font-medium text-[var(--premium-ink)] hover:bg-[var(--premium-bone)] focus-visible:bg-[var(--premium-bone)] focus-visible:outline-none max-md:min-h-11",
        comBusca && "mt-1",
      )}
    >
      <X size={14} aria-hidden className="shrink-0 text-[var(--premium-gray)]" />
      Limpar seleção
    </button>
  );
}

function Divisoria() {
  return <div aria-hidden className="mx-[2px] my-1 border-t border-[var(--premium-mist)]" />;
}

/** Seção de opções; vazia, não mostra nem o título. */
function SecaoOpcoes({
  titulo,
  divisoria,
  children,
}: {
  titulo: string;
  divisoria: boolean;
  children: ReactNode[];
}) {
  if (children.length === 0) return null;
  return (
    <>
      {divisoria && <Divisoria />}
      <div role="group" aria-label={titulo}>
        <div aria-hidden className="eyebrow px-2 pt-[6px] pb-[2px]">
          {titulo}
        </div>
        {children}
      </div>
    </>
  );
}

/**
 * A busca (listas longas) e o "Limpar seleção" presos no alto, as opções e o "Nenhum
 * resultado." quando a busca não acha nada. Filho de `listbox` só pode ser opção ou
 * grupo de opções (axe `aria-required-children`): por isso o `listbox` é a lista, e o
 * resto fica fora dela, como no `Select`.
 */
export function PainelOpcoes({
  filter,
  aberto,
  rect,
  panelRef,
  busca,
  onBusca,
  onLimpar,
  lista,
  multiselecionavel,
  neutra,
  linha,
}: {
  filter: FilterConfig;
  aberto: boolean;
  rect: DOMRect | null;
  panelRef: RefObject<HTMLDivElement | null>;
  busca: string;
  onBusca: (termo: string) => void;
  /** Presente só quando há escolha a limpar. */
  onLimpar?: () => void;
  lista: OpcoesSeparadas<FilterOption>;
  multiselecionavel?: boolean;
  /** Linha do "sem escolha" do `select`, antes das opções. */
  neutra?: ReactNode;
  linha: (opcao: FilterOption, apoio?: string) => ReactNode;
}) {
  const comBusca = mostrarBuscaPara(filter);
  const { escolhidas, ativas, inativas, dividida, total } = lista;
  // O recuo da rolagem não deixa a opção focada pelo teclado parar atrás do cabeçalho preso.
  const recuo = comBusca && onLimpar ? "scroll-pt-[92px]" : "scroll-pt-12";

  return (
    <PainelFiltro
      aberto={aberto}
      rect={rect}
      panelRef={panelRef}
      largura={220}
      altura={320}
      className={comBusca || onLimpar ? recuo : undefined}
    >
      {(comBusca || onLimpar) && (
        <div className="sticky -top-1 z-[1] -mx-1 -mt-1 bg-[var(--premium-paper)] p-1">
          {comBusca && <OpcoesBusca value={busca} onChange={onBusca} label={filter.label} />}
          {onLimpar && (
            <LimparSelecao label={filter.label} comBusca={comBusca} onClick={onLimpar} />
          )}
        </div>
      )}
      <div role="listbox" aria-label={filter.label} aria-multiselectable={multiselecionavel}>
        {neutra}
        {escolhidas.map((o) => linha(o, o.inativo ? "Inativo" : undefined))}
        {dividida ? (
          <>
            <SecaoOpcoes titulo="Ativos" divisoria={escolhidas.length > 0}>
              {ativas.map((o) => linha(o))}
            </SecaoOpcoes>
            <SecaoOpcoes titulo="Inativos" divisoria={escolhidas.length + ativas.length > 0}>
              {inativas.map((o) => linha(o))}
            </SecaoOpcoes>
          </>
        ) : (
          <>
            {escolhidas.length > 0 && ativas.length > 0 && <Divisoria />}
            {ativas.map((o) => linha(o))}
          </>
        )}
      </div>
      {total === 0 && (
        <div className="py-4 text-center text-[13px] text-[var(--premium-gray)]">
          Nenhum resultado.
        </div>
      )}
    </PainelFiltro>
  );
}

/**
 * Estado comum dos filtros de seleção: o menu em portal, a busca, as opções
 * separadas, e as props do gatilho e do painel.
 *
 * Quem está no topo é uma foto das escolhidas, refeita ao abrir, ao mudar o termo e ao
 * limpar. Marcar uma opção não refaz a foto: a linha não pode fugir do ponteiro.
 */
export function useMenuOpcoes(filter: FilterConfig, escolhidas: string[]) {
  const [busca, setBusca] = useState("");
  const [topo, setTopo] = useState<string[]>([]);
  const { open, setOpen, rect, triggerRef, panelRef, abrir } = useDropdownPortal();

  function buscar(termo: string) {
    setBusca(termo);
    setTopo(escolhidas);
  }

  return {
    busca,
    setOpen,
    esvaziarTopo: () => setTopo([]),
    gatilho: {
      triggerRef,
      icone: filter.icon,
      aberto: open,
      popup: "listbox" as const,
      onClick: () => {
        buscar("");
        abrir();
      },
    },
    painel: {
      filter,
      aberto: open,
      rect,
      panelRef,
      busca,
      onBusca: buscar,
      lista: separarOpcoes(filter, { topo, termo: busca }),
    },
  };
}
