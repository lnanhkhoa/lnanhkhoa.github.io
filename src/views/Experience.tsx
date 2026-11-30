import { Link, useParams, useSearchParams } from "react-router-dom";
import { companies, work } from "../data";
import { dur, fmt, stackHas } from "../lib/format";
import { Icon } from "../lib/icons";
import { Chips, Head } from "./shared";

function CompanyLogo({ company }: { company: (typeof companies)[number] }) {
  return (
    <span className={`lg${company.logo ? " company-logo" : ""}`} style={company.logo ? undefined : { background: company.color }} aria-hidden="true">
      {company.logo
        ? <img src={`${import.meta.env.BASE_URL}${company.logo}`} alt="" />
        : <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
            <rect x="4" y="3" width="16" height="14" rx="2" />
            <path d="m2 17 2 4h16l2-4M10 7l-3 3 3 3m4-6 3 3-3 3" />
          </svg>}
    </span>
  );
}

export default function Experience() {
  const { id } = useParams();
  const [params, setParams] = useSearchParams();
  const tech = params.get("tech") ?? "";
  const sel = companies.find((c) => c.id === id) ?? companies[0];
  const projects = work.filter((w) => w.company === sel.name);
  const qs = tech ? `?tech=${encodeURIComponent(tech)}` : "";

  return (
    <>
      <Head title="Experience" sub="8+ years · full-stack engineering, API design and team leadership"
        right={
          <label className="search">
            <Icon name="search" />
            <input aria-label="Filter experience by technology" placeholder="Filter by tech, e.g. NestJS" value={tech}
              onChange={(e) => setParams(e.target.value ? { tech: e.target.value } : {}, { replace: true })} />
            <kbd>⌘K</kbd>
          </label>
        } />
      <div className="split">
        <div className="picks">
          {companies.map((c) => {
            const dim = !!tech.trim() && !c.roles.some((r) => stackHas(r.stack, tech));
            return (
              <Link key={c.id} className={`pick${c.id === sel.id ? " on" : ""}${dim ? " dim" : ""}`} to={`/experience/${c.id}${qs}`}>
                <CompanyLogo company={c} />
                <div><b>{c.name}</b><span>{c.roles[0].title.replace(" Developer", "")} · {fmt(c.from)} – {c.to ? fmt(c.to) : "now"}</span></div>
              </Link>
            );
          })}
        </div>
        <div className="card detail" id="detail">
          <div className="hd">
            <CompanyLogo company={sel} />
            <div><h2>{sel.name}</h2><p>{sel.blurb}</p></div>
            <div className="meta"><b>{fmt(sel.from)} — {fmt(sel.to)}</b>{dur(sel.from, sel.to)} · {sel.place}</div>
          </div>
          {sel.roles.map((r) => (
            <div key={r.title} className="role">
              <h4>{r.title} <span>· {fmt(r.from)} – {fmt(r.to)} · {r.meta}</span></h4>
              <ul className="dots">{r.points.map((p) => <li key={p}>{p}</li>)}</ul>
              <Chips items={r.stack} hot={(s) => stackHas([s], tech)} />
            </div>
          ))}
          {projects.length > 0 && (
            <div className="role">
              <h4>Projects <span>· featured work</span></h4>
              <ul className="dots">
                {projects.map((w) => (
                  <li key={w.id}>
                    <Link to={`/work/${w.id}`}>{w.name}</Link> — {w.role}{w.team && ` · ${w.team}`}
                    <div className="proj-sub">{w.summary}</div>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
