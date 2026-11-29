import { Link, useParams } from "react-router-dom";
import { core, work } from "../data";
import { Icon } from "../lib/icons";
import { ext } from "../lib/sections";
import { Chips, Head } from "./shared";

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
              <span className="lg" style={{ background: w.color }}><Icon name="layers" style={{ width: 18, height: 18 }} /></span>
              <div><b>{w.name}</b><span>{w.company} · {w.period.split(" – ")[0].slice(-4)}</span></div>
            </Link>
          ))}
        </div>
        <div className="card detail" id="detail">
          <div className="band" style={{ background: sel.color }}>
            <span className="lbl">{sel.company}</span>
            <div className="hook">{sel.hook}</div>
            <div className="hooksub">{sel.hookSub}</div>
          </div>
          <div className="hd">
            <div><h2>{sel.name}</h2><p>{sel.role} · {sel.team}</p></div>
            <div className="meta"><b>{sel.period}</b>{sel.company}</div>
          </div>
          <p style={{ marginTop: 12, color: "var(--muted)", fontSize: 15 }}>{sel.summary}</p>
          <div className="sub-h">Key features</div>
          <ul className="dots feat">{sel.features.map((f) => <li key={f}>{f}</li>)}</ul>
          <div className="sub-h">Tech stack</div>
          <div style={{ marginTop: 8 }}><Chips items={sel.stack} hot={(s) => core.includes(s)} /></div>
          <div className="actions"><a className="btn" href={sel.url} {...ext}>View live project <Icon name="arrow" /></a></div>
        </div>
      </div>
    </>
  );
}
