import type { ReactNode } from "react";

const WINDOWS = [[40,424],[72,424],[40,460],[72,496],[142,366],[178,366],[142,404],[178,442],[142,480],[464,396],[494,432],[464,468],[552,456],[552,496]];

function Topic({ scene, title, text, children }: { scene: string; title: string; text: string; children: ReactNode }) {
  return (
    <article className="card topic pop">
      <div className={`scene ${scene}`} aria-hidden="true">{children}</div>
      <div className="txt"><h3>{title}</h3><p>{text}</p></div>
    </article>
  );
}

export function Topics() {
  return (
    <section id="inside" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <p className="label">Topics</p>
        <h2>What we talk about</h2>
        <p className="lead">The practical side of studying in Malaysia, explained plainly for students and parents.</p>
        <div className="two">
          <Topic scene="s1" title="Getting in, step by step" text="How to choose a course, apply, and get your papers ready.">
            <div className="stairs">
              {[14, 28, 42, 56, 70].map((h) => <i key={h} style={{ height: `${h}%` }} />)}
              <span className="ball" />
            </div>
          </Topic>
          <Topic scene="s2" title="Student life" text="Housing, daily costs, food and settling in during the first weeks.">
            <svg className="city" viewBox="0 0 600 560">
              <circle className="sun" cx="300" cy="130" r="62" fill="var(--color-tomato)" />
              <g fill="var(--color-ink)">
                <path d="M232 560V250h10v-50h10v-44h9v-34h8V60h6v62h8v34h9v44h10v50h10v310z" />
                <path d="M352 560V250h10v-50h10v-44h9v-34h8V60h6v62h8v34h9v44h10v50h10v310z" />
                <rect x="300" y="318" width="64" height="14" /><path d="M328 332h8l26 62h-9l-21-50-21 50h-9z" />
                <rect x="-180" y="430" width="90" height="140" rx="12" /><rect x="-80" y="370" width="90" height="200" rx="12" />
                <rect x="20" y="400" width="92" height="170" rx="12" /><rect x="122" y="340" width="96" height="230" rx="12" />
                <rect x="446" y="370" width="78" height="200" rx="12" /><rect x="534" y="430" width="90" height="140" rx="12" />
                <rect x="634" y="360" width="84" height="210" rx="12" /><rect x="728" y="440" width="80" height="130" rx="12" />
              </g>
              <g fill="var(--color-gold)">
                {WINDOWS.map(([x, y], i) => (
                  <rect key={`${x}-${y}`} className="win" x={x} y={y} width="18" height="18" rx="4" style={{ animationDelay: `${(-i * 0.7).toFixed(1)}s` }} />
                ))}
              </g>
            </svg>
          </Topic>
          <Topic scene="s3" title="Answers for parents" text="Safety, money, daily life, and the support available after arrival.">
            <div className="chat"><b>Is the area safe at night?</b><b>Let&apos;s check it together.</b><b>Thank you, that helps.</b></div>
          </Topic>
          <Topic scene="s4" title="Fact-checked advice" text="We check common claims against official sources, so you don't have to guess.">
            <div className="flip"><div><span>Claim</span><span>Fact</span></div></div>
          </Topic>
        </div>
      </div>
    </section>
  );
}
