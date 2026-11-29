import { useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { companies, core, coreUsage, lab, profile, skills } from "../data";
import { usedAt } from "../lib/format";
import { Icon } from "../lib/icons";
import { ext } from "../lib/sections";
import { Chips, Head } from "./shared";

export function Lab() {
  const { id } = useParams();
  const index = lab.findIndex((p) => p.id === id);
  const project = lab[index];
  if (id && !project) return <Navigate to="/lab" replace />;
  if (project) {
    const previous = lab[(index + lab.length - 1) % lab.length];
    const next = lab[(index + 1) % lab.length];
    return (
      <article className="lab-case">
        <nav className="lab-trail" aria-label="Breadcrumb">
          <Link to="/lab">← The lab</Link>
          <span>Experiment {String(index + 1).padStart(2, "0")} / {String(lab.length).padStart(2, "0")}</span>
        </nav>
        <header className="card lab-hero">
          <figure className="lab-art" style={{ background: project.color }}>
            <img src={project.img} alt={`Screenshot of ${project.name}`} />
            <figcaption>Live screenshot</figcaption>
          </figure>
          <div className="lab-intro">
            <div className="lab-kicker">{project.category} <span>· {project.year}</span></div>
            <h1>{project.name}</h1>
            <p>{project.blurb}</p>
            <div className="lab-actions">
              <a className="btn" href={project.live} {...ext}>View live project <Icon name="arrow" /></a>
              {project.code
                ? <a className="btn ghost" href={project.code} {...ext}>Source code <Icon name="arrow" /></a>
                : <span className="lab-private">Private repository</span>}
            </div>
          </div>
        </header>
        <section className="lab-gallery" aria-labelledby="lab-gallery">
          <div className="lab-gallery-heading">
            <h2 id="lab-gallery">A closer look</h2>
            <span>Real screenshots · Open an image for full size</span>
          </div>
          <div className="lab-gallery-grid">
            {project.gallery.map((image) => (
              <figure className="card lab-shot" key={image.src}>
                <a href={image.src} {...ext} aria-label={`Open full-size screenshot: ${image.caption}`}>
                  <img src={image.src} alt={image.alt} width={image.width} height={image.height} loading="lazy" decoding="async" />
                </a>
                <figcaption>{image.caption}</figcaption>
              </figure>
            ))}
          </div>
        </section>
        <div className="lab-content">
          <section className="card lab-story" aria-labelledby="lab-overview">
            <h2 id="lab-overview">The idea</h2>
            <p>{project.overview}</p>
            <h2>The challenge</h2>
            <p>{project.challenge}</p>
            <h2>What you can explore</h2>
            <ul className="dots">{project.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
            <h2>How it was built</h2>
            <div className="lab-decisions">
              {project.decisions.map((decision) => (
                <section key={decision.title}>
                  <h3>{decision.title}</h3>
                  <p>{decision.body}</p>
                </section>
              ))}
            </div>
            <h2>The result</h2>
            <p>{project.outcome}</p>
            {project.disclaimer && <p className="lab-disclaimer">{project.disclaimer}</p>}
          </section>
          <aside className="lab-aside">
            <section className="card lab-facts" aria-labelledby="lab-facts">
              <h2 id="lab-facts">Project snapshot</h2>
              <dl>
                <div><dt>Status</dt><dd>{project.status}</dd></div>
                <div><dt>Focus</dt><dd>{project.focus}</dd></div>
                <div><dt>Year</dt><dd>{project.year}</dd></div>
              </dl>
            </section>
            <section className="card lab-stack" aria-labelledby="lab-stack">
              <h2 id="lab-stack">Built with</h2>
              <Chips items={project.stack} />
            </section>
            <section className="card lab-notes" aria-labelledby="lab-notes">
              <span className="lab-kicker">Build notes</span>
              <h2 id="lab-notes">{project.noteLabel}</h2>
              <p>{project.notes}</p>
            </section>
            <section className="card lab-sources" aria-labelledby="lab-sources">
              <h2 id="lab-sources">Explore further</h2>
              <ul>{project.sources.map((source) => (
                <li key={source.url}><a href={source.url} {...ext}>{source.label} <Icon name="arrow" /></a></li>
              ))}</ul>
            </section>
          </aside>
        </div>
        <nav className="lab-pagination" aria-label="More lab projects">
          <Link to={`/lab/${previous.id}`}><span>← Previous experiment</span><b>{previous.name}</b></Link>
          <Link to={`/lab/${next.id}`}><span>Next experiment →</span><b>{next.name}</b></Link>
        </nav>
      </article>
    );
  }
  return (
    <>
      <Head title="The lab" sub="Side projects I'm building with passion and creativity."
        right={<a className="btn ghost" href={profile.links.github} {...ext}>More on GitHub <Icon name="arrow" /></a>} />
      <div className="labs">
        {lab.map((p) => (
          <article key={p.id} className="card lab">
            <Link className="pic" to={`/lab/${p.id}`} aria-label={`Explore ${p.name}`} style={{ background: p.color }}><img src={p.img} alt="" /></Link>
            <div className="body">
              <div className="meta">{p.year}<span className="live">Live</span></div>
              <h3><Link to={`/lab/${p.id}`}>{p.name}</Link></h3>
              <p>{p.blurb}</p>
              <Chips items={p.stack.slice(0, 4)} />
              <div className="links">
                <a href={p.live} {...ext}>Live ↗</a>
                {p.code ? <a href={p.code} {...ext}>Code ↗</a> : <span>Private repo</span>}
                <Link to={`/lab/${p.id}`}>Case study →</Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}

export function Skills() {
  return (
    <>
      <Head title="Skills & technologies" sub="The stack I reach for when building production systems. Highlighted = core stack, used daily." />
      <div className="sgrid">
        {skills.map((g) => (
          <div key={g.group} className="card">
            <h3>{g.group}</h3>
            <div className="chips">
              {g.items.map((s) => (
                <Link key={s} className={`chip${core.includes(s) ? " core" : ""}`}
                  to={`/experience?tech=${encodeURIComponent(s.replace("ReactJS", "React").replace("JS", ""))}`}>{s}</Link>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="card">
        <h3>Where I've used the core stack <small>· from each company's stack</small></h3>
        <div className="matrix-scroll" role="region" aria-label="Core stack usage by company — scroll to see all columns" tabIndex={0}>
        <table className="matrix">
          <thead><tr><th scope="col">Stack</th>{companies.map((c) => <th scope="col" key={c.id}>{c.name.split(" ")[0]}</th>)}</tr></thead>
          <tbody>
            {coreUsage.map((u) => {
              const set = new Set(usedAt(u.match).map((c) => c.id));
              return (
                <tr key={u.name}>
                  <th scope="row">{u.name}</th>
                  {companies.map((c) => <td key={c.id}>{set.has(c.id) ? <span className="yes" role="img" aria-label="Used" title="Used" style={{ background: u.color }} /> : <span className="no" role="img" aria-label="Not used" title="Not used" />}</td>)}
                </tr>
              );
            })}
          </tbody>
        </table>
        </div>
        <p style={{ marginTop: 10, fontSize: 12.5, color: "var(--muted)" }}>Scroll the table if needed; select a skill above to see the matching roles.</p>
      </div>
    </>
  );
}

export function About() {
  return (
    <>
      <Head title="About me" sub={profile.location} />
      <div className="about">
        <div className="portrait card" style={{ padding: 0 }}><img src="assets/hero.jpg" alt="Illustrated portrait of Khoa" /></div>
        <div className="card">
          <div className="lead">Back-end first, where reliability and performance matter.</div>
          {profile.about.map((p) => <p key={p}>{p}</p>)}
          <dl className="facts">
            <div className="fact"><dt>Experience</dt><dd>7+ years · since Nov 2018</dd></div>
            <div className="fact"><dt>Based in</dt><dd>{profile.location}</dd></div>
            <div className="fact"><dt>Languages</dt><dd>{profile.languages}</dd></div>
            <div className="fact"><dt>Status</dt><dd>Open to new opportunities</dd></div>
          </dl>
          <div className="sub-h">What I do</div><div style={{ marginTop: 8 }}><Chips items={profile.whatIDo} /></div>
          <div className="sub-h">Interests</div><div style={{ marginTop: 8 }}><Chips items={profile.interests} /></div>
        </div>
      </div>
    </>
  );
}

export function Contact() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try { await navigator.clipboard.writeText(profile.email); setCopied(true); setTimeout(() => setCopied(false), 1600); }
    catch { location.href = `mailto:${profile.email}`; }
  };
  return (
    <>
      <Head title="Get in touch" sub="Open to discussing roles and interesting problems — or just talking shop." />
      <div className="contact">
        <div className="card">
          <div className="big">Let's build <em>something good.</em></div>
          <p style={{ color: "var(--muted)", marginTop: 10 }}>Currently building at viAct — happy to talk about the right role.</p>
          <button className="mail" onClick={copy}><span className="mail-address">{profile.email}</span><span className="copy" role="status" aria-live="polite">{copied ? "Copied!" : "Copy email"}</span></button>
          <dl className="cinfo">
            <div><dt>Phone</dt><dd><a href={profile.phoneHref}>{profile.phone}</a></dd></div>
            <div><dt>Location</dt><dd>{profile.location}</dd></div>
            <div><dt>Open to</dt><dd>{profile.openTo.map((o) => <div key={o}>{o}</div>)}</dd></div>
            <div><dt>Timezone</dt><dd>{profile.timezone}</dd></div>
          </dl>
          <div className="actions" style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: 20 }}>
            <a className="btn" href={`mailto:${profile.email}`}>Email me <Icon name="mail" /></a>
            <a className="btn ghost" href={profile.links.github} {...ext}>GitHub <Icon name="arrow" /></a>
            <a className="btn ghost" href={profile.links.linkedin} {...ext}>LinkedIn <Icon name="arrow" /></a>
            <a className="btn ghost" href={profile.links.resume} {...ext}>Resume.pdf <Icon name="arrow" /></a>
          </div>
        </div>
        <div className="card art"><span>Say hi!</span><img src="assets/card-contact.png" alt="" /></div>
      </div>
    </>
  );
}
