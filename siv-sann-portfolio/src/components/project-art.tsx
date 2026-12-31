import type { ProjectArt as Kind } from "@/data/portfolio";

/** Small deterministic random, so the server and browser draw the same dots. */
function seeded(seed: number) {
  let s = seed;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
}

const round = (n: number) => Math.round(n * 100) / 100;

/** Is this point inside a "7"? */
const inDigit = (x: number, y: number) =>
  (y > 58 && y < 78 && x > 62 && x < 142) || (y >= 74 && y < 152 && Math.abs(x - (132 - (y - 74) * 0.52)) < 11);

const dots = (() => {
  const rand = seeded(42);
  const placed: { x: number; y: number; r: number; o: number }[] = [];
  for (let i = 0; i < 5200 && placed.length < 420; i++) {
    const r = 2 + rand() * 4.4;
    const angle = rand() * Math.PI * 2;
    const reach = Math.sqrt(rand()) * (97 - r);
    const x = 100 + Math.cos(angle) * reach;
    const y = 100 + Math.sin(angle) * reach;
    const o = 0.55 + rand() * 0.45;
    if (placed.every((d) => Math.hypot(d.x - x, d.y - y) > d.r + r + 0.7)) placed.push({ x: round(x), y: round(y), r: round(r), o: round(o) });
  }
  return placed;
})();

function Plate() {
  return (
    <svg viewBox="0 0 200 200" className="m-auto w-full max-w-[21rem]" role="img" aria-label="Colour-vision plate with a hidden number 7">
      {dots.map((d, i) => (
        <circle key={i} cx={d.x} cy={d.y} r={d.r} fill={inDigit(d.x, d.y) ? "#c79bff" : "#1fa9c9"} opacity={d.o} />
      ))}
    </svg>
  );
}

function Chat() {
  return (
    <div className="flex h-full flex-col justify-center gap-2.5 text-[14px]" aria-hidden>
      <p className="w-fit max-w-[85%] rounded-2xl rounded-bl-sm bg-white/10 px-3.5 py-2">Are you free to call?</p>
      <p className="ml-auto w-fit max-w-[88%] rounded-2xl rounded-br-sm bg-[#7c3aed] px-3.5 py-2 text-white">Busy right now, talk soon</p>
      <p className="w-fit max-w-[85%] rounded-2xl rounded-bl-sm bg-white/10 px-3.5 py-2">សួស្តី!</p>
      <p className="ml-auto w-fit max-w-[88%] rounded-2xl rounded-br-sm bg-[#7c3aed] px-3.5 py-2 text-white">ជាប់រវល់បន្តិច ចាំតបវិញណា</p>
    </div>
  );
}

const week = ["Mon", "Tue", "Wed", "Thu", "Fri"];
const rooms = [["Lobby", 5], ["Office", 4], ["Kitchen", 3], ["Stairs", 2]] as const;

function Schedule() {
  return (
    <div className="flex h-full flex-col justify-center" aria-hidden>
      <div className="grid grid-cols-[4rem_repeat(5,1fr)] items-center gap-1.5 text-[13px] text-muted-foreground">
        <span />
        {week.map((d) => <span key={d} className="text-center">{d}</span>)}
        {rooms.map(([room, done]) => [
          <span key={room}>{room}</span>,
          ...week.map((d, i) => (
            <span key={room + d} className={i < done ? "grid h-7 place-items-center rounded-md bg-tone/85" : "h-7 rounded-md border border-dashed border-input"}>
              {i < done && <svg viewBox="0 0 12 12" className="size-3" fill="none" stroke="#04121a" strokeWidth="2.2"><path d="m2 6.5 2.8 2.8L10 3.5" /></svg>}
            </span>
          )),
        ])}
      </div>
    </div>
  );
}

/** Simple product drawings for the shop shelf. */
const goods = [
  <path key="mug" d="M14 16h24v26a6 6 0 0 1-6 6H20a6 6 0 0 1-6-6zM38 22h5a6 6 0 0 1 0 14h-5" />,
  <path key="shirt" d="m20 12-12 7 5 10 6-3v24h22V26l6 3 5-10-12-7c-3 6-17 6-20 0z" />,
  <path key="lamp" d="M20 10h20l8 20H12zM30 30v18M20 50h20" />,
  <path key="book" d="M12 12h15c2 0 3 1 3 3v34c0-2-1-3-3-3H12zM48 12H33c-2 0-3 1-3 3v34c0-2 1-3 3-3h15z" />,
];

function Shelf({ items }: { items: React.ReactNode[] }) {
  return (
    <div className="flex h-full flex-col justify-center" aria-hidden>
      <div className="grid grid-cols-4 gap-2.5 sm:max-lg:grid-cols-2 lg:grid-cols-2">
        {items.map((g, i) => (
          <div key={i} className="rounded-xl bg-[color-mix(in_oklab,var(--tone)_18%,transparent)] p-2.5 sm:p-3">
            <svg viewBox="0 0 60 60" className="mx-auto w-full max-w-24 text-[#c3d3ff]" fill="currentColor" fillOpacity=".18" stroke="currentColor" strokeWidth="2" strokeLinejoin="round">{g}</svg>
            <span className="mt-2 block h-1.5 w-3/4 rounded bg-white/25" />
            <span className="mt-1.5 block h-1.5 w-1/2 rounded bg-tone" />
          </div>
        ))}
      </div>
      <div className="mt-3 flex items-center justify-between rounded-xl bg-white/[0.07] px-3 py-2.5 text-[13px]">
        <span>2 items in cart</span>
        <span className="rounded-md bg-tone px-2.5 py-1 font-medium text-background">Checkout</span>
      </div>
    </div>
  );
}

const devices = [
  <path key="laptop" d="M13 14h34v24H13zM7 44h46l-3 5H10z" />,
  <path key="screen" d="M8 10h44v30H8zM30 40v9M20 50h20" />,
  <path key="mouse" d="M30 8c9 0 14 6 14 14v16c0 8-6 14-14 14s-14-6-14-14V22c0-8 5-14 14-14zM30 8v16" />,
  <path key="chip" d="M16 16h28v28H16zM25 25h10v10H25zM22 16V9M30 16V9M38 16V9M22 51v-7M30 51v-7M38 51v-7" />,
];

function Goods() {
  return <Shelf items={goods} />;
}

function Devices() {
  return <Shelf items={devices} />;
}

function Ring() {
  return (
    <div className="flex h-full flex-col justify-center gap-3 text-[14px]" aria-hidden>
      <svg viewBox="0 0 200 110" className="mx-auto w-full max-w-60 text-tone" fill="none" stroke="currentColor">
        <circle cx="76" cy="62" r="36" strokeWidth="9" strokeOpacity=".9" />
        <circle cx="124" cy="62" r="36" strokeWidth="9" strokeOpacity=".5" />
        <path d="m64 14 6-8h12l6 8-12 13z" fill="currentColor" fillOpacity=".3" strokeWidth="2" strokeLinejoin="round" />
      </svg>
      <div className="flex items-center justify-between rounded-xl bg-white/[0.07] px-3 py-2.5 text-[13px]">
        <span>Has partner</span>
        <span className="rounded-md bg-tone px-2.5 py-1 font-medium text-background">Verified</span>
      </div>
    </div>
  );
}

const forecast = [["Mon", 26], ["Tue", 34], ["Wed", 30], ["Thu", 20], ["Fri", 28]] as const;

function Weather() {
  return (
    <div className="flex h-full flex-col justify-center gap-4" aria-hidden>
      <svg viewBox="0 0 120 70" className="mx-auto w-full max-w-44 text-tone" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round">
        <path d="M76 8V2M96 16l4-4M104 34h6M56 16l-4-4" />
        <circle cx="76" cy="32" r="17" fillOpacity=".85" />
        <path d="M30 62a13 13 0 0 1 0-26 19 19 0 0 1 36-3 15 15 0 0 1 8 29z" fill="#1b2748" stroke="#c3d3ff" />
      </svg>
      <div className="grid grid-cols-5 items-end gap-2 text-center text-[13px] text-muted-foreground">
        {forecast.map(([day, h]) => (
          <span key={day} className="grid gap-1.5">
            <span className="rounded-md bg-tone/85" style={{ height: h }} />
            {day}
          </span>
        ))}
      </div>
    </div>
  );
}

const stock = [["Boxes", 88], ["Labels", 64], ["Tape", 18], ["Pallets", 46]] as const;

function Stock() {
  return (
    <div className="flex h-full flex-col justify-center gap-4 text-[13px]" aria-hidden>
      {stock.map(([item, level]) => (
        <div key={item} className="grid gap-1.5">
          <span className="flex items-center justify-between">
            {item}
            {level < 25 && <span className="rounded-md bg-amber-400 px-2 py-0.5 font-medium text-background">Low stock</span>}
          </span>
          <span className="h-2 overflow-hidden rounded-full bg-white/10">
            <span className={`block h-full rounded-full ${level < 25 ? "bg-amber-400" : "bg-tone"}`} style={{ width: `${level}%` }} />
          </span>
        </div>
      ))}
    </div>
  );
}

const art: Record<Kind, () => React.ReactNode> = { plate: Plate, chat: Chat, schedule: Schedule, shelf: Goods, ring: Ring, weather: Weather, devices: Devices, stock: Stock };

export function ProjectArt({ kind }: { kind: Kind }) {
  const Art = art[kind];
  return <Art />;
}
