import { Link, useParams } from "react-router-dom";
import { core, work } from "../data";
import { Icon } from "../lib/icons";
import { ext } from "../lib/sections";
import { Chips, Head } from "./shared";

type Item = (typeof work)[number];

function ProjectLogo({ item }: { item: Item }) {
  return (
    <span className={`lg company-logo${item.logoBleed ? " bleed" : ""}`} aria-hidden="true">
      <img src={`${import.meta.env.BASE_URL}${item.logo}`} alt="" />
    </span>
  );
}

export default function Work() {
  const { id } = useParams();
  const sel = work.find((w) => w.id === id) ?? work[0];
  return (
    <>
      <Head title="Featured work" sub="Production systems I've designed and shipped with teams." />
      <div className="split">
        <div className="picks">
          {work.map((w) => (
            <Link key={w.id} className={`pick${w.id === sel.id ? " on" : ""}`} to={`/work/${w.id}`}>
              <ProjectLogo item={w} />
              <div><b>{w.name}</b><span>{w.company}{w.period && ` · ${w.period.split(" – ")[0].slice(-4)}`}</span></div>
            </Link>
          ))}
        </div>
        <div className="card detail" id="detail">
          <div className="band" style={{ background: sel.color }}>
            <div className="hd">
              <ProjectLogo item={sel} />
              <div><h2>{sel.name}</h2><p>{sel.role} · {sel.team}</p></div>
              <div className="meta"><span className="lbl">{sel.company}</span>{sel.period && <b>{sel.period}</b>}</div>
            </div>
            <div className="hook">{sel.hook}</div>
            <div className="hooksub">{sel.hookSub}</div>
          </div>
          <p style={{ marginTop: 12, color: "var(--muted)", fontSize: 15 }}>{sel.summary}</p>
          <div className="sub-h">Key features</div>
          <ul className={`dots feat${sel.features.length >= 4 ? " two" : ""}`}>{sel.features.map((f) => <li key={f}>{f}</li>)}</ul>
          {sel.stack.length > 0 && <>
            <div className="sub-h">Tech stack</div>
            <div style={{ marginTop: 8 }}><Chips items={sel.stack} hot={(s) => core.includes(s)} /></div>
          </>}
          {sel.url && <div className="actions"><a className="btn" href={sel.url} {...ext}>View live project <Icon name="arrow" /></a></div>}
        </div>
      </div>
    </>
  );
}
