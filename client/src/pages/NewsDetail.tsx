import ReleaseBody from "@/components/ReleaseBody";
// Design: Minimal editorial — clean article layout with image gallery support
import { useEffect } from "react";
import { useLocation, Link } from "wouter";
import { newsData, NEWS_CATEGORIES } from "@/lib/newsData";
import { ArrowLeft } from "lucide-react";

interface Props {
  id: string;
}

function CategoryTags({ categories }: { categories: (keyof typeof NEWS_CATEGORIES)[] }) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      {categories.map((category) => (
        <span key={category} className="text-xs px-2 py-0.5 bg-foreground/5 rounded-full text-foreground/60">
          {NEWS_CATEGORIES[category]}
        </span>
      ))}
    </div>
  );
}

export default function NewsDetail({ id }: { id?: string }) {
  const [, setLocation] = useLocation();
  const item = newsData.find((n) => n.id === id);

  useEffect(() => {
    if (!item) {
      setLocation("/news");
    }
    window.scrollTo(0, 0);
  }, [item, setLocation]);

  if (!item) return null;

  const paragraphs = item.content.split("\n\n").filter(Boolean);

  return (
    <div className="min-h-screen">
      {/* Back */}
      <div className="container pt-28 lg:pt-32">
        <nav aria-label="パンくず" className="flex items-center gap-3 text-sm text-foreground/75 mb-6">
          <Link className="py-3" href="/">ホーム</Link> / <Link className="py-3" href="/news">ニュース</Link> / <span aria-current="page">記事</span>
        </nav>
      </div>

      <article className="container py-12 max-w-3xl mx-auto">
        {/* Meta */}
        <div className="flex items-center gap-3 mb-6">
          <time className="text-xs text-foreground/40 font-mono">{item.date}</time>
          <CategoryTags categories={item.categories} />
        </div>

        {/* Title */}
        <h1
          className="text-2xl lg:text-4xl font-medium mb-8 leading-snug"
          style={{ fontFamily: "var(--font-heading)" }}
        >
          {item.title}
        </h1>

        {/* Main image */}
        {item.image && (
          <div className="mb-10 rounded-sm overflow-hidden bg-muted aspect-[16/9]">
            <img
              src={item.image}
              alt={item.title}
              className="w-full h-full object-cover"
            />
          </div>
        )}

        {/* Body */}
        {item.release ? <ReleaseBody release={item.release} source={item.source} /> : <div className="prose prose-neutral max-w-none space-y-5">
          {paragraphs.map((para, i) => {
            if (item.inlineFigures && /^@figure:\d+(?:\n@figure:\d+)*$/.test(para)) {
              const figures = para.split("\n").flatMap((line) => {
                const figure = item.inlineFigures?.[Number(line.slice(8))];
                return figure ? [figure] : [];
              });
              return (
                <div key={i} className={figures.length > 1 ? "grid grid-cols-1 gap-4 sm:grid-cols-3" : ""}>
                  {figures.map((figure) => (
                    <figure key={figure.src} className="m-0">
                      <img src={figure.src} alt={figure.alt} loading="lazy" className="block w-full h-auto rounded-sm" />
                      {figure.caption && <figcaption className="mt-2 text-center text-xs text-foreground/60">{figure.caption}</figcaption>}
                    </figure>
                  ))}
                </div>
              );
            }
            if (para.startsWith("■■ ")) {
              return <h3 key={i} className="mt-6 text-base font-semibold">{para.slice(3)}</h3>;
            }
            if (para.startsWith("■ ")) {
              return <h2 key={i} className="mt-10 border-t border-border/30 pt-8 text-lg font-semibold">{para.slice(2)}</h2>;
            }
            if (para.startsWith("■")) {
              // セクションヘッダー
              const lines = para.split("\n");
              return (
                <div key={i} className="mt-10 pt-8 border-t border-border/30">
                  <h2
                    className="text-base font-semibold mb-4 text-foreground/80"
                    style={{ fontFamily: "var(--font-heading)" }}
                  >
                    {lines[0]}
                  </h2>
                  {lines.slice(1).map((line, j) => (
                    <p key={j} className="text-sm text-foreground/70 leading-relaxed">
                      {line}
                    </p>
                  ))}
                </div>
              );
            }
            if (para.startsWith("「") && para.endsWith("」")) {
              // 引用
              return (
                <blockquote
                  key={i}
                  className="border-l-2 border-primary/40 pl-5 py-1 text-foreground/70 italic text-sm leading-relaxed"
                >
                  {para}
                </blockquote>
              );
            }
            return (
              <p key={i} className="text-sm lg:text-base text-foreground/80 leading-relaxed">
                {para}
              </p>
            );
          })}
        </div>}

        {item.videos && <section className="mt-10 border-t border-border/30 pt-8">
          <h2 className="text-xl mb-4">対談をYouTubeで見る</h2>
          <ul className="divide-y divide-border/40">{item.videos.map(video =>
            <li key={video.url}><a className="block py-4 leading-relaxed underline underline-offset-4 hover:text-primary" href={video.url} target="_blank" rel="noopener noreferrer">{video.label} ↗</a></li>
          )}</ul>
        </section>}
        {!item.release && item.source && (
          <div className="mt-10 pt-8 border-t border-border/30">
            <p className="text-xs text-foreground/40 mb-3 uppercase tracking-widest">Related Link</p>
            <a
              href={item.source.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-foreground/70 hover:text-primary transition-colors underline underline-offset-4"
            >
              {item.source.label}
            </a>
          </div>
        )}

        {/* Additional images gallery */}
        {item.images && item.images.length > 1 && (
          <div className="mt-12">
            <p className="text-xs text-foreground/40 mb-4 uppercase tracking-widest">Photo</p>
            <div className="grid grid-cols-2 gap-3">
              {item.images.slice(1).map((src, i) => (
                <div key={i} className="aspect-[4/3] overflow-hidden rounded-sm bg-muted">
                  <img
                    src={src}
                    loading="lazy"
                    alt={`${item.title} ${i + 2}`}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="mt-16 pt-8 border-t border-border/30 flex items-center justify-between">
          <Link href="/news">
            <span className="inline-flex items-center gap-2 text-sm text-foreground/50 hover:text-foreground transition-colors cursor-pointer">
              <ArrowLeft className="w-4 h-4" />
              ニュース一覧へ戻る
            </span>
          </Link>
          <Link href="/contact">
            <span className="text-sm text-foreground/50 hover:text-foreground transition-colors cursor-pointer">
              お問い合わせ →
            </span>
          </Link>
        </div>
      </article>
    </div>
  );
}
