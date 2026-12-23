"use client";

import { useRef } from "react";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";
import { chavesDaFaixa } from "@/lib/helpers/filtros-ativos";
import { DatePicker } from "@/components/ui/date-picker";
import { formatBR } from "@/components/ui/date-picker-datas";
import { chipActive, chipBase, chipIdle } from "@/components/ui/pilula";
import type { PropsControleFiltro } from "@/components/ui/filter-bar-config";

/**
 * Nome acessível de um dos botões do período. Contém o texto à vista (WCAG 2.5.3, "rótulo no
 * nome"): sem data, "Período: Início"; com data, "Período: início 01/12/2026".
 */
function nomeDaData(rotulo: string, ponta: "Início" | "Fim", iso: string): string {
  return `${rotulo}: ${iso ? `${ponta.toLowerCase()} ${formatBR(iso)}` : ponta}`;
}

/**
 * Filtro de período: as duas datas na própria pílula e, com alguma preenchida, o `X`
 * que limpa as duas de uma vez (premium-design v0.31.0).
 */
export function PeriodoFilterControl({ filter, searchParams, setParams }: PropsControleFiltro) {
  const pilula = useRef<HTMLDivElement>(null);
  const Icon = filter.icon;
  const [chaveDe, chaveAte] = chavesDaFaixa(filter);
  const de = searchParams.get(chaveDe) ?? "";
  const ate = searchParams.get(chaveAte) ?? "";
  const active = Boolean(de || ate);

  function limpar() {
    // O `X` some com as datas: o foco vai para a data inicial.
    pilula.current?.querySelector<HTMLElement>("button")?.focus();
    setParams({ [chaveDe]: null, [chaveAte]: null });
  }

  return (
    <div ref={pilula} className={cn(chipBase, active ? chipActive : chipIdle, "cursor-default")}>
      {Icon && <Icon size={14} className="text-[var(--premium-gray)]" />}
      <span className="text-[var(--premium-gray)]">{filter.label}</span>
      <DatePicker
        variant="inline"
        value={de}
        max={ate || undefined}
        onChange={(e) => setParams({ [chaveDe]: e.target.value || null })}
        placeholder="Início"
        ariaLabel={nomeDaData(filter.label, "Início", de)}
      />
      <span className="text-[var(--premium-gray)]">–</span>
      <DatePicker
        variant="inline"
        value={ate}
        min={de || undefined}
        onChange={(e) => setParams({ [chaveAte]: e.target.value || null })}
        placeholder="Fim"
        ariaLabel={nomeDaData(filter.label, "Fim", ate)}
      />
      {active && (
        // O desenho do `X` da busca (24px); o `after` leva o alvo a 40px, e a 44px no celular.
        <button
          type="button"
          onClick={limpar}
          aria-label={`Limpar ${filter.label}`}
          className="relative -mr-[5px] flex h-6 w-6 shrink-0 cursor-pointer items-center justify-center rounded-full text-[var(--premium-gray)] after:absolute after:-inset-2 after:content-[''] hover:text-[var(--premium-ink)] focus-visible:ring-2 focus-visible:ring-[var(--yellow-50)] focus-visible:outline-none max-md:ml-auto max-md:after:-inset-2.5"
        >
          <X size={14} aria-hidden />
        </button>
      )}
    </div>
  );
}
