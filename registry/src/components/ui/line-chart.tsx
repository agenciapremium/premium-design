"use client";

/**
 * Gráfico de linha em SVG próprio (change quadros-wip-aging, design D-D). Novo
 * primitivo justificado: o catálogo só tinha barra (`bar-chart.tsx`) e donut
 * (`pie-chart.tsx`), e o throughput é uma **série temporal** — pede linha. Espelha
 * fielmente o padrão dos outros charts: SVG próprio (sem lib), largura via
 * `ResizeObserver` com scroll horizontal abaixo do mínimo legível, `role="img"` +
 * descrição em pt-BR, cores/grade SÓ por token semântico (claro/escuro
 * automáticos), foco visível e contraste AA. A tabela/tooltips são a fonte
 * completa dos valores.
 *
 * Lacunas e séries longas (change qg-insights, decisão 1 da Validação visual):
 * `valor: null` é ponto sem dado — a linha se interrompe ali, a faixa fica em
 * `--premium-bone` e a descrição acessível nomeia os pontos vazios. Acima de
 * 12 pontos a largura mínima para de crescer e os rótulos do eixo X passam a
 * ser espaçados (≥ 46 px cada, primeiro e último sempre visíveis). Até 12
 * pontos e sem `null`, o desenho é o mesmo de antes.
 */

import { useEffect, useRef, useState } from "react";
import { m, useReducedMotion } from "motion/react";
import { EASE } from "@/lib/motion";

export interface LineChartPonto {
  label: string;
  /** `null` = sem dado: lacuna na linha, nunca zero. */
  valor: number | null;
}

interface LineChartProps {
  pontos: LineChartPonto[];
  descricao: string;
  altura?: number;
  /** Formatação dos valores do eixo/tooltips. Padrão: inteiro. */
  formatarValor?: (valor: number) => string;
}

const inteiroPadrao = (n: number) => String(Math.round(n));

/** Acima disto a largura mínima para de crescer e os rótulos são espaçados. */
const PONTOS_LARGURA_CHEIA = 12;
/** Espaço mínimo de cada rótulo do eixo X quando eles precisam ser espaçados. */
const ESPACO_ROTULO = 46;

const listaPtBr = new Intl.ListFormat("pt-BR", { style: "long", type: "conjunction" });

/** Descrição do chamador + os pontos sem dado, quando houver. */
function descricaoComLacunas(descricao: string, pontos: LineChartPonto[]) {
  const vazios = pontos.filter((p) => p.valor === null).map((p) => p.label);
  if (vazios.length === 0) return descricao;
  const base = descricao.trimEnd();
  const separador = /[.!?]$/.test(base) ? " " : ". ";
  return `${base}${separador}Sem dado em ${listaPtBr.format(vazios)}.`;
}

/**
 * Região com rolagem horizontal só é focável quando a rolagem existe (axe
 * `scrollable-region-focusable`): sem rolagem não há parada de Tab inútil.
 */
export function propsRegiaoRolavel(rola: boolean, rotulo: string) {
  return rola
    ? ({ tabIndex: 0, role: "region", "aria-label": rotulo } as const)
    : ({} as const);
}

const FOCO_REGIAO =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--yellow-50)]";

export function LineChart({
  pontos,
  descricao,
  altura = 220,
  formatarValor = inteiroPadrao,
}: LineChartProps) {
  const formatar = formatarValor;
  const minimo = Math.max(480, Math.min(pontos.length, PONTOS_LARGURA_CHEIA) * 56);
  const wrapRef = useRef<HTMLDivElement>(null);
  const [largura, setLargura] = useState(minimo);
  const [rola, setRola] = useState(false);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const observer = new ResizeObserver(([entrada]) => {
      const w = Math.floor(entrada.contentRect.width);
      if (w > 0) {
        setLargura(Math.max(minimo, w));
        setRola(w < minimo);
      }
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, [minimo]);

  const margem = { topo: 12, direita: 12, base: 28, esquerda: 44 };
  const areaW = largura - margem.esquerda - margem.direita;
  const areaH = altura - margem.topo - margem.base;
  const presentes = pontos.flatMap((p) => (p.valor === null ? [] : [p.valor]));
  const max = Math.max(1, ...presentes);
  const passo = pontos.length > 1 ? areaW / (pontos.length - 1) : 0;

  const x = (i: number) =>
    margem.esquerda + (pontos.length > 1 ? i * passo : areaW / 2);
  const y = (v: number) => margem.topo + areaH * (1 - v / max);

  const linhasGrade = [0, 0.25, 0.5, 0.75, 1];

  // Trechos contínuos (sem `null`); cada um com 2+ pontos vira uma linha.
  const trechos: { inicio: number; coords: string[] }[] = [];
  pontos.forEach((p, i) => {
    if (p.valor === null) return;
    const coord = `${x(i)},${y(p.valor)}`;
    if (i > 0 && pontos[i - 1].valor !== null) trechos[trechos.length - 1].coords.push(coord);
    else trechos.push({ inicio: i, coords: [coord] });
  });
  const linhas = trechos.filter((t) => t.coords.length > 1);

  // Rótulos do eixo X: 1 a cada `passoRotulo`; até 12 pontos, todos.
  const cabem = Math.max(1, Math.floor(areaW / ESPACO_ROTULO));
  const passoRotulo = Math.max(1, Math.ceil(pontos.length / cabem));
  const n = pontos.length;
  const mostraRotulo = (i: number) =>
    i % passoRotulo === 0 ||
    (i === n - 1 && (n - 1) % passoRotulo > passoRotulo / 2);

  // Faixa da lacuna: a fatia do eixo que o ponto ocupa, presa à área.
  const larguraFaixa = n > 1 ? passo : areaW;
  const faixa = (i: number) => {
    const ini = Math.max(margem.esquerda, x(i) - larguraFaixa / 2);
    const fim = Math.min(largura - margem.direita, x(i) + larguraFaixa / 2);
    return { x: ini, width: Math.max(0, fim - ini) };
  };

  const rotuloAcessivel = descricaoComLacunas(descricao, pontos);

  return (
    <figure className="m-0">
      <div
        ref={wrapRef}
        className={`overflow-x-auto ${FOCO_REGIAO}`}
        {...propsRegiaoRolavel(rola, rotuloAcessivel)}
      >
        <svg
          role="img"
          aria-label={rotuloAcessivel}
          viewBox={`0 0 ${largura} ${altura}`}
          width={largura}
          height={altura}
        >
          <title>{rotuloAcessivel}</title>
          {linhasGrade.map((p) => {
            const yy = margem.topo + areaH * (1 - p);
            return (
              <g key={p}>
                <line
                  x1={margem.esquerda}
                  x2={largura - margem.direita}
                  y1={yy}
                  y2={yy}
                  stroke="var(--premium-mist)"
                  strokeWidth={1}
                />
                <text
                  x={margem.esquerda - 6}
                  y={yy + 3}
                  textAnchor="end"
                  fontSize={9}
                  fill="var(--premium-gray)"
                >
                  {formatar(max * p)}
                </text>
              </g>
            );
          })}

          {pontos.map((p, i) =>
            p.valor === null ? (
              <rect
                key={`lacuna-${p.label}-${i}`}
                {...faixa(i)}
                y={margem.topo}
                height={areaH}
                fill="var(--premium-bone)"
                // Lacunas vizinhas encostam sem fresta de antialiasing.
                shapeRendering="crispEdges"
              >
                <title>{`${p.label}: sem dado`}</title>
              </rect>
            ) : null,
          )}

          {linhas.map((t) => (
            <m.polyline
              key={t.inicio}
              points={t.coords.join(" ")}
              fill="none"
              stroke="var(--premium-ink)"
              strokeWidth={2}
              strokeLinejoin="round"
              strokeLinecap="round"
              // "Traça" a linha (pathLength não é transform → guarda manual).
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: prefersReduced ? 0 : 0.6, ease: EASE }}
            />
          ))}

          {pontos.map((p, i) => (
            <g key={`${p.label}-${i}`}>
              {p.valor !== null && (
                <m.circle
                  cx={x(i)}
                  cy={y(p.valor)}
                  r={3.5}
                  fill="var(--premium-ink)"
                  stroke="var(--premium-white)"
                  strokeWidth={1.5}
                  // Pontos surgem depois da linha traçar até eles.
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.2, delay: prefersReduced ? 0 : 0.15 + (i / Math.max(1, pontos.length - 1)) * 0.5 }}
                >
                  <title>{`${p.label}: ${formatar(p.valor)}`}</title>
                </m.circle>
              )}
              {mostraRotulo(i) && (
                <text
                  x={x(i)}
                  y={altura - 10}
                  textAnchor="middle"
                  fontSize={9.5}
                  fill="var(--premium-gray)"
                >
                  {p.label}
                </text>
              )}
            </g>
          ))}
        </svg>
      </div>
    </figure>
  );
}
