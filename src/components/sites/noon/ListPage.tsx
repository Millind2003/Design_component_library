/** `.list-page` — the Headspace™ blog index, currently in its empty state. */
export function ListPage({ title, empty }: { title: string; empty: string }) {
  return (
    <div className="px-[18px] pt-10 pb-20 md:px-[30px] md:pb-28">
      <h1 className="nw-head mb-10 text-[32px] leading-[1.06] font-bold md:text-[40px]">{title}</h1>
      <p className="text-[16px] text-[var(--nw-gray-dark)]">{empty}</p>
    </div>
  );
}
