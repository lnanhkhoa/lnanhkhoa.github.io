import { useLayoutEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { companies, lab, profile, stackUsage, stats } from "../data";
import { NOW, fmt, greeting, usedAt, ym } from "../lib/format";
import { Icon, type IconName } from "../lib/icons";
import { ext } from "../lib/sections";
import DioramaStage from "../components/DioramaStage";
import { ThemeToggle } from "../components/Chrome";
import { Head } from "./shared";

function Gantt() {
  const from = 2018.75, to = ym(NOW) + 1 / 12, span = to - from;
  const pct = (v: number) => ((v - from) / span) * 100;
  const years: number[] = [];
  for (let y = 2019; y <= NOW[0]; y++) years.push(y);
  // phones scroll the timeline sideways: open on the most recent years
  const scroller = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => { const s = scroller.current; if (s) s.scrollLeft = s.scrollWidth; }, []);
  return (
    <div className="gantt-scroll" ref={scroller}>
      <div className="gantt">
        {companies.map((c) => {
          // one continuous bar per company; a promotion only splits it into segments
          const roles = [...c.roles].reverse();
          const start = ym(roles[0].from), end = roles[roles.length - 1].to ? ym(roles[roles.length - 1].to!) : to;
          return (
            <Link key={c.id} className="g-row" to={`/experience/${c.id}`}>
              <span>{c.name.split(" ")[0]}</span>
              <div className="g-track">
                <div className="g-bar" title={c.name}
                  style={{ left: `${pct(start)}%`, width: `calc(${pct(end) - pct(start)}% - 3px)`, background: c.color }}>
                  {roles.map((r, i) => {
                    const a = i ? ym(r.from) : start, b = i < roles.length - 1 ? ym(roles[i + 1].from) : end;
                    const short = r.title.replace("Senior Full Stack Developer", "Senior FS").replace("Technical Lead", "Tech Lead").replace(" Developer", "");
                    return (
                      <div key={r.title} className={i ? "g-seg promo" : "g-seg"} title={`${c.name} · ${r.title}`} style={{ flexGrow: b - a }}>
                        {b - a >= 1.3 ? (i ? `↑ ${short}` : short) : ""}
                      </div>
                    );
                  })}
                </div>
              </div>
            </Link>
          );
        })}
        <div className="g-axis"><span /><div className="g-years">{years.map((y) => <span key={y} style={{ left: `${pct(y)}%` }}>{y}</span>)}</div></div>
        <div className="g-now" style={{ left: `calc(var(--g-label) + (100% - var(--g-label) - var(--g-pad)) * ${(pct(ym(NOW)) / 100).toFixed(4)})` }} />
      </div>
    </div>
  );
}

export default function Overview({ mobile }: { mobile: boolean }) {
  const latest = companies[0];
  return (
    <>
      {mobile && (
        <>
          <div className="m-head">
            <div className="ava"><img src="assets/avatar.jpg" alt="" /></div>
            <div><b>{profile.name}</b><span>{profile.short}</span></div>
            <ThemeToggle className="m-theme" />
            <a href={profile.links.resume} {...ext} aria-label="Resume"><Icon name="file" /></a>
          </div>
          <DioramaStage mode="card" interactive insetLeft={0} />
        </>
      )}
      <Head title={`${greeting()} 👋 I'm Khoa.`} sub={profile.tagline}
        icon={mobile ? undefined : <Link to="/about" title="About me" aria-label="About me"><img src="assets/portrait-about.webp" alt="" /></Link>} />
      {mobile && (
        <div className="m-quick">
          <Link to="/about">About me</Link><Link to="/skills">Skills</Link><a href={profile.links.github} {...ext}>GitHub ↗</a>
        </div>
      )}
      <div className="stats">
        {stats.map((s) => (
          <div key={s.k} className="card stat">
            <div><span className="k">{s.k}</span><b>{s.v}</b></div>
            <span className="ic" style={{ background: s.tint }}><Icon name={s.icon as IconName} /></span>
            <span className="sub">{s.sub}</span>
          </div>
        ))}
      </div>
      <div className="row2">
        <div className="card">
          <h3>Career timeline <small>· real dates</small><Link className="more" to="/experience">Experience →</Link></h3>
          <Gantt />
        </div>
        <div className="card now">
          <h3>● Now</h3>
          <div className="big">Open to new roles</div>
          <p>Most recently {latest.roles[0].title} at {latest.name} ({fmt(latest.from)} – {fmt(latest.to)}) — full-stack features for an AI-powered video analytics platform: NestJS and React, AI chatbots on locally hosted models and Stripe payments.</p>
          <div className="chips">{["Available now", ...profile.openTo].map((o) => <span key={o} className="chip">{o}</span>)}</div>
        </div>
      </div>
      <div className="row3">
        <div className="card">
          <h3>From the lab<Link className="more" to="/lab">View all →</Link></h3>
          <div className="list">
            {lab.slice(0, 3).map((p) => (
              <Link key={p.id} className="li" to={`/lab/${p.id}`}>
                <span className="th" style={{ background: p.color }}><img src={p.img} alt="" /></span>
                <div><b>{p.name}</b><span>{p.stack.slice(2, 4).join(" · ")} · {p.year}</span></div>
                <span className="live">Live</span>
              </Link>
            ))}
          </div>
        </div>
        <div className="card">
          <h3>Core stack <small>· used at N of {companies.length} companies</small><Link className="more" to="/skills">Skills →</Link></h3>
          <div className="bars">
            {stackUsage.filter((u) => u.core).map((u) => {
              const n = usedAt(u.match).length;
              return (
                <div key={u.name} className="bar">
                  <div className="t">{u.name} <span>{n} / {companies.length}</span></div>
                  <div className="tr"><i style={{ width: `${(n / companies.length) * 100}%`, background: u.color }} /></div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
}
