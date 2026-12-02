import type { NoonFaqGroup } from "./types";

/**
 * `.legal-page.faq-page` — a single 960px column: bold 40px title, 20px group
 * headings and 12px bold questions over 14px answers (no accordions here).
 */
export function FaqPage({ title, groups }: { title: string; groups: NoonFaqGroup[] }) {
  return (
    <div className="mt-[110px] mb-16 max-w-[960px] px-4 md:mb-[110px] md:px-20">
      <h1 className="nw-head mb-10 text-left text-[32px] leading-[34px] font-bold md:text-[40px] md:leading-[44px]">{title}</h1>
      {groups.map((g, gi) => (
        <div key={g.title}>
          <h2
            className="nw-ui pt-5 pb-8 text-[20px] leading-[22px] font-bold tracking-[-0.05em]"
            style={gi === 0 ? { paddingTop: 0 } : undefined}
          >
            {g.title}
          </h2>
          {g.items.map((qa) => (
            <div key={qa.question}>
              <h3 className="nw-ui text-[12px] leading-[14px] font-bold tracking-[-0.02em]">{qa.question}</h3>
              <div
                className="nw-rte pb-10 text-[14px] leading-5 [&_p+p]:mt-5"
                dangerouslySetInnerHTML={{ __html: qa.answerHtml }}
              />
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
