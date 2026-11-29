import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

function BrowserMock() {
  return (
    <div className="rounded-xl border border-line bg-ink/80 p-3">
      <div className="mb-3 flex gap-1.5">{["#ff5f57", "#febc2e", "#28c840"].map((c) => <span key={c} className="h-2 w-2 rounded-full" style={{ background: c }} />)}</div>
      <div className="h-2 w-2/3 rounded bg-white/15" />
      <div className="mt-2 h-2 w-1/2 rounded bg-white/10" />
      <div className="mt-4 grid grid-cols-3 gap-2">{[0, 1, 2].map((i) => <div key={i} className="h-10 rounded-md bg-gradient-to-br from-ember/40 to-rose/20" />)}</div>
    </div>
  );
}
function FlowMock() {
  return (
    <div aria-hidden className="flex items-center justify-between rounded-xl border border-line bg-ink/80 p-4 text-[10px] text-muted">
      {["Input", "AI", "Done"].map((n, i) => (
        <div key={n} className="flex items-center gap-2">
          <span className={`grid h-10 w-10 place-items-center rounded-lg border border-line ${i === 1 ? "bg-rose/25 text-white" : "bg-white/5"}`}>{n}</span>
          {i < 2 && <span className="h-px w-5 bg-gradient-to-r from-ember to-rose sm:w-8" />}
        </div>
      ))}
    </div>
  );
}
function PhoneMock() {
  return (
    <div aria-hidden className="flex justify-center rounded-xl border border-line bg-ink/80 p-3">
      <div className="w-24 rounded-2xl border border-line bg-white/5 p-2">
        <div className="mx-auto mb-2 h-1 w-6 rounded-full bg-white/20" />
        <div className="h-8 rounded-md bg-gradient-to-br from-sky/50 to-rose/20" />
        <div className="mt-2 h-1.5 w-3/4 rounded bg-white/15" />
        <div className="mt-1.5 h-1.5 w-1/2 rounded bg-white/10" />
        <div className="mt-2 grid grid-cols-3 gap-1">{[0, 1, 2].map((i) => <span key={i} className="h-3 rounded bg-white/10" />)}</div>
      </div>
    </div>
  );
}

const services = [
  { title: "Websites and web apps", text: "Anything that works on the web: business sites, online stores, booking systems, dashboards and portals.", mock: <BrowserMock /> },
  { title: "AI automation", text: "Chatbots, WhatsApp auto-replies and AI workflows that take repetitive work off your hands.", mock: <FlowMock /> },
  { title: "Mobile apps", text: "Android and iOS apps that connect to your website and keep customers coming back.", mock: <PhoneMock /> },
];

export default function Services() {
  return (
    <section id="services" className="mx-auto max-w-6xl px-4 py-28">
      <SectionHeading eyebrow="What I do" title="Web, AI and apps," accent="all in one place." />
      <div className="mt-16 grid gap-5 md:grid-cols-3">
        {services.map((s, i) => (
          <Reveal key={s.title} delay={i * 0.1} className="glass flex flex-col rounded-3xl p-6">
            {s.mock}
            <h3 className="mt-6 text-xl font-semibold">{s.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">{s.text}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
