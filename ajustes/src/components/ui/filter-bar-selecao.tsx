"use client";

import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { neutraGenerica } from "@/lib/helpers/filtros-opcoes";
import { SingleSelectItem } from "@/components/ui/pilula";
import { comDependentes, type PropsControleFiltro } from "@/components/ui/filter-bar-config";
import { PainelOpcoes, useMenuOpcoes } from "@/components/ui/filter-bar-opcoes";
import { GatilhoFiltro } from "@/components/ui/filter-bar-painel";

export function SingleSelectControl({ filter, searchParams, setParams }: PropsControleFiltro) {
  const value = searchParams.get(filter.key) ?? "";
  const menu = useMenuOpcoes(filter, value ? [value] : []);
  const selectedLabel = filter.options?.find((o) => o.value === value)?.label;
  const valorCompacto = (value && selectedLabel) || (filter.placeholder ?? "Todos");

  // Com escolha, a linha neutra genérica ("Todos") dá lugar ao "Limpar seleção". A que
  // tem texto próprio ("Período anterior") é uma opção, e tocar nela já limpa.
  const limpavel = Boolean(value) && neutraGenerica(filter);

  function escolher(v: string | null) {
    setParams(comDependentes(filter, v));
    menu.setOpen(false);
  }

  function limpar() {
    escolher(null);
    menu.gatilho.triggerRef.current?.focus();
  }

  return (
    <div className="relative shrink-0">
      <GatilhoFiltro
        {...menu.gatilho}
        rotulo={value && selectedLabel ? `${filter.label}: ${selectedLabel}` : filter.label}
        valorCompacto={valorCompacto}
        ativo={Boolean(value)}
        ariaLabel={`${filter.label}: ${valorCompacto}`}
      />
      <PainelOpcoes
        {...menu.painel}
        onLimpar={limpavel ? limpar : undefined}
        neutra={
          !limpavel &&
          !menu.busca && (
            <SingleSelectItem
              checked={!value}
              label={filter.placeholder ?? "Todos"}
              onClick={() => escolher(null)}
            />
          )
        }
        linha={(o, apoio) => (
          <SingleSelectItem
            key={o.value}
            checked={o.value === value}
            label={o.label}
            apoio={apoio}
            onClick={() => escolher(o.value)}
          />
        )}
      />
    </div>
  );
}

export function MultiSelectControl({ filter, searchParams, setParams }: PropsControleFiltro) {
  const raw = searchParams.get(filter.key);
  const selected = raw ? raw.split(",").filter(Boolean) : [];
  const active = selected.length > 0;
  const menu = useMenuOpcoes(filter, selected);
  const rotulosEscolhidos = (filter.options ?? [])
    .filter((o) => selected.includes(o.value))
    .map((o) => o.label);
  const valorCompacto = rotulosEscolhidos.join(", ") || (filter.placeholder ?? "Todos");
  const quantas = `${selected.length} ${selected.length === 1 ? "opção" : "opções"}`;

  function toggle(optValue: string) {
    const next = selected.includes(optValue)
      ? selected.filter((v) => v !== optValue)
      : [...selected, optValue];
    setParams(comDependentes(filter, next.length ? next.join(",") : null));
  }

  function limpar() {
    setParams(comDependentes(filter, null));
    menu.esvaziarTopo();
    // O botão some com a escolha. Depois do render, porque a lista muda de ordem e o
    // foco se perderia numa linha que troca de lugar.
    requestAnimationFrame(() =>
      menu.painel.panelRef.current?.querySelector<HTMLElement>('input, [role="option"]')?.focus(),
    );
  }

  return (
    <div className="relative shrink-0">
      <GatilhoFiltro
        {...menu.gatilho}
        rotulo={filter.label}
        valorCompacto={valorCompacto}
        ariaLabel={
          active
            ? `${filter.label}, ${quantas}: ${valorCompacto}`
            : `${filter.label}: ${valorCompacto}`
        }
        ativo={active}
        extra={
          // No celular, o gatilho já mostra as opções escolhidas: o contador fica só no computador.
          active && (
            <span className="min-w-[16px] rounded-full bg-[var(--premium-ink)] px-[6px] text-center text-[11px] font-bold text-[var(--premium-paper)] max-md:hidden">
              {selected.length}
            </span>
          )
        }
      />
      <PainelOpcoes
        {...menu.painel}
        multiselecionavel
        onLimpar={active ? limpar : undefined}
        linha={(o, apoio) => {
          const checked = selected.includes(o.value);
          return (
            <button
              key={o.value}
              type="button"
              onClick={() => toggle(o.value)}
              role="option"
              aria-selected={checked}
              className="flex w-full cursor-pointer items-center gap-2 rounded-[var(--r-sm)] px-2 py-[7px] text-left text-[13px] text-[var(--premium-ink)] hover:bg-[var(--premium-bone)] focus-visible:bg-[var(--premium-bone)] focus-visible:outline-none"
            >
              <span
                className={cn(
                  "flex h-4 w-4 shrink-0 items-center justify-center rounded-[4px] border",
                  checked
                    ? "border-[var(--premium-ink)] bg-[var(--premium-ink)] text-[var(--premium-paper)]"
                    : "border-[var(--premium-mist)]",
                )}
              >
                {checked && <Check size={12} />}
              </span>
              <span className="min-w-0 flex-1">{o.label}</span>
              {apoio && (
                <span className="shrink-0 text-[11px] text-[var(--premium-gray)]">{apoio}</span>
              )}
            </button>
          );
        }}
      />
    </div>
  );
}
