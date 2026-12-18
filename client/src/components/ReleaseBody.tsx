import { ExternalLink } from "lucide-react";
import type { NewsItem, PressRelease } from "@/lib/newsData";

export default function ReleaseBody({ release, source }: { release: PressRelease; source?: NewsItem["source"] }) {
  const { blocks, logos } = release;
  return (
    <div className="text-[15px] sm:text-base leading-[1.95] text-foreground/85 [overflow-wrap:anywhere]">
      <p className="w-full text-wrap text-foreground/75">{release.subtitle}</p>
      {source && (
        <a href={source.url} target="_blank" rel="noopener noreferrer"
          className="mt-4 inline-flex items-center gap-2 text-sm font-medium underline underline-offset-4 decoration-foreground/40 hover:decoration-current">
          {source.label}
          <ExternalLink size={15} aria-hidden="true" />
        </a>
      )}
      <div className="mt-6 flex items-center justify-center gap-[4%] py-6 border-y border-border bg-white mb-7">
        {logos.map(({ name, src }) => (
          <img key={src} alt={name} src={src} className="h-[min(5vw,28px)] w-auto object-contain" />
        ))}
      </div>
      {blocks.map((b, i) => {
        switch (b.type) {
          case "h2":
            return (
              <h2 key={i} className="mt-14 mb-6 border-t border-border pt-7 text-[21px] sm:text-[25px] font-medium leading-[1.6] text-foreground text-pretty">
                {b.text}
              </h2>
            );
          case "h3":
            return <h3 key={i} className="mt-9 mb-3 font-semibold leading-relaxed text-base sm:text-lg">{b.text}</h3>;
          case "note":
            return <p key={i} className="text-sm text-foreground/65 leading-relaxed">{b.text}</p>;
          case "figure":
            return (
              <figure key={i} className="mb-9">
                <a href={b.src} target="_blank" rel="noopener noreferrer" aria-label={(b.text || b.alt) + "（拡大）"}>
                  <img src={b.src} alt={b.alt} loading={i ? "lazy" : "eager"} className="w-full aspect-video object-contain" />
                </a>
                {b.text && <figcaption className="mt-2 text-xs text-foreground/65 text-center leading-relaxed">{b.text}</figcaption>}
              </figure>
            );
          case "bullet": {
            if (blocks[i - 1]?.type === "bullet") return null;
            let end = i;
            while (blocks[end]?.type === "bullet") end++;
            return (
              <ul key={i} className="mb-6 list-disc pl-5 space-y-2 marker:text-rose-gold">
                {blocks.slice(i, end).map(item =>
                  <li key={item.text}>{item.text}</li>)}
              </ul>
            );
          }
          case "person": {
            const [name, focus] = b.label.split("｜");
            return (
              <section key={i} className="my-8 pt-6 border-t border-border/70 grid grid-cols-[82px_1fr] sm:grid-cols-[136px_1fr] gap-x-5 sm:gap-x-7 gap-y-4">
                <img src={b.src} alt={name} className="sm:row-span-2 w-full h-auto" loading="lazy" />
                <h3 className="self-center text-xl leading-normal font-medium">
                  {name}
                  <span className="block text-rose-gold text-sm mt-2" style={{ fontFamily: "var(--font-body)" }}>{focus}</span>
                </h3>
                <p className="col-span-full sm:col-start-2 sm:col-span-1 text-[15px]">{b.text}</p>
              </section>
            );
          }
          case "quote":
            return (
              <figure key={i} className="mb-8 pl-5 border-l-2 border-luster">
                <figcaption className="font-medium mb-3 text-foreground">{b.label}</figcaption>
                <blockquote>{b.text}</blockquote>
              </figure>
            );
          case "entry":
            return (
              <dl key={i} className="grid gap-1 sm:grid-cols-[8em_1fr] py-3 border-b border-border/75">
                <dt className="font-medium text-sm leading-7 text-rose-gold">{b.label}{b.url?.startsWith("https") ? "" : "："}</dt>
                <dd>{b.url ? <a className="underline underline-offset-4" href={b.url}>{b.text}</a> : b.text}</dd>
              </dl>
            );
          case "company":
            return (
              <section key={i} className="mt-8">
                <h3 className="text-lg font-semibold text-foreground mb-2">{b.label}</h3>
                <p className="whitespace-pre-line">{b.text}</p>
                <a href={b.url} className="text-rose-gold underline underline-offset-4">公式サイト：{b.url}</a>
              </section>
            );
          default:
            return <p key={i} className="mb-5 mt-5">{b.text}</p>;
        }
      })}
    </div>
  );
}
