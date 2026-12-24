"use client";

import Link from "next/link";
import { portfolioData, type Lang } from "@/data/data";
import { getDictionary } from "@/data/dictionaries";
import { usePortfolio } from "@/context/PortfolioContext";
import { Icon } from "./Icons";

export function PadokLab({ lang }: { lang: Lang }) {
  const t = getDictionary(lang);
  const a = t.lab;
  const { labValues, setLabValue, resetLab } = usePortfolio();
  const lab = portfolioData.lab;
  const [w, s, f, m] = labValues;

  const scores = lab.runners
    .map((r) => ({
      name: r.name,
      score:
        r.base +
        r.endurance * s +
        r.form * f +
        r.mud * m -
        (r.name === "A" ? (w - 55) * r.load : 0),
    }))
    .sort((x, y) => y.score - x.score);

  const formatValue = (index: number, value: number) => {
    if (index === 3) {
      if (value === 0) return a.grass;
      if (value === 100) return a.heavy;
      return `${value} / 100`;
    }
    if (index === 0) return `${value} ${a.unit}`;
    return `${value} / 100`;
  };

  return (
    <section id="lab" tabIndex={-1}>
      <div className="wrap">
        <div className="labtop">
          <div>
            <span className="micro">{a.tag}</span>
            <h2>{a.title}</h2>
          </div>
          <Link className="link" href={t.projects.padok.url}>
            Padok <Icon name="arrow" />
          </Link>
        </div>
        <p>{a.intro}</p>

        <div className="simulation">
          <div>
            {lab.controls.map((key, i) => {
              const str = formatValue(i, labValues[i]);
              return (
                <div className="slider" key={key}>
                  <label htmlFor={`r${i}`}>
                    {a[key]}
                    {i === 0 ? ` · ${a.target} A` : ""}
                  </label>
                  <output aria-hidden="true" htmlFor={`r${i}`}>
                    {str}
                  </output>
                  <input
                    type="range"
                    id={`r${i}`}
                    min={lab.min[i]}
                    max={lab.max[i]}
                    value={labValues[i]}
                    aria-valuetext={str}
                    onChange={(e) => setLabValue(i, Number(e.target.value))}
                  />
                </div>
              );
            })}
            <div className="ends">
              <span>{a.grass}</span>
              <span>{a.heavy}</span>
            </div>
          </div>

          <div>
            <div className="rankhead">
              <h3>{a.scores}</h3>
              <button type="button" className="link" onClick={resetLab}>
                <Icon name="reset" />
                {a.reset}
              </button>
            </div>
            <ol id="scores" aria-live="polite" aria-atomic="true">
              {scores.map((item, i) => (
                <li key={item.name}>
                  <span>0{i + 1}</span>
                  <span>
                    {a.target} {item.name}
                  </span>
                  <i>
                    <b style={{ width: `${Math.max(0, Math.min(100, (item.score / 110) * 100))}%` }} />
                  </i>
                  <strong>
                    {item.score.toLocaleString(lang, {
                      minimumFractionDigits: 1,
                      maximumFractionDigits: 1,
                    })}
                  </strong>
                  <span className="sr">{a.scale}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <p className="note">{a.note}</p>
        <details className="lab-details">
          <summary>{a.details}</summary>
          <p>{a.explain}</p>
        </details>
      </div>
    </section>
  );
}
