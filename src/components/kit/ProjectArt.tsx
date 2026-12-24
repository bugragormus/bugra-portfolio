import { getDictionary } from "@/data/dictionaries";
import type { Lang } from "@/data/data";
import { Icon } from "./Icons";

const assetMap: Record<string, string> = {
  taketrace: "/assets/dolomites.webp",
  oncue: "/assets/ridge.webp",
  padok: "/assets/padok.webp",
  retinal: "/assets/retina.webp",
};

export function ProjectArt({ id, lang }: { id: string; lang: Lang }) {
  const t = getDictionary(lang);
  const p = t.projects[id];
  const src = assetMap[id];
  if (!src || !p) return null;

  const isTakeTrace = id === "taketrace";
  const isOnCue = id === "oncue";

  return (
    <div className={`art ${id}`} aria-hidden="true">
      <div className="scene" style={{ backgroundImage: `url('${src}')` }} />
      <div className="shade" />
      <div className="word">
        {(isTakeTrace || isOnCue) && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            alt=""
            src={isTakeTrace ? "/assets/taketrace.webp" : "/assets/oncue.svg"}
          />
        )}
        {p.name}
      </div>
      <span className="round">
        <Icon name="out" />
      </span>
      {isTakeTrace && (
        <div className="strip">
          {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
            <i
              key={n}
              style={{
                backgroundPosition: `${(n % 3) * 50}% ${Math.floor(n / 3) * 50}%`,
              }}
            />
          ))}
          <b />
        </div>
      )}
      {isOnCue && (
        <div className="player">
          <b />
          <i />
          <span>4K HDR</span>
        </div>
      )}
    </div>
  );
}
