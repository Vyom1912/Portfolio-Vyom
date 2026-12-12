import { Link, useParams } from "react-router";
import Page from "../components/Page.jsx";
import Shot from "../components/Shot.jsx";
import Reveal from "../components/Reveal.jsx";
import StackChips from "../components/StackChips.jsx";
import Showcase from "../components/Showcase.jsx";
import MoreProjects from "../components/MoreProjects.jsx";
import NotFound from "./NotFound.jsx";
import { projects } from "../data/site.js";

export default function Project() {
  const { slug } = useParams();
  const index = projects.findIndex((p) => p.slug === slug);
  if (index === -1) return <NotFound />;

  const p = projects[index];

  return (
    <Page key={p.slug} path={`/work/${p.slug}`}>
      <section className="wrap page-head">
        <nav className="crumbs" aria-label="Breadcrumb">
          <Link to="/work/">Work</Link> <span aria-hidden="true">/</span> <span>{p.title}</span>
        </nav>
        <h1>{p.title}</h1>
        <p className="lede">{p.summary}</p>
        <div className="actions">
          {p.live && <a className="btn btn-solid" href={p.live} target="_blank" rel="noopener">Open live site</a>}
          {p.github && <a className="btn" href={p.github} target="_blank" rel="noopener">Source on GitHub</a>}
        </div>
        {p.note && <p className="small muted">{p.note}</p>}
        {p.host === "Render" && (
          <p className="small muted">
            Hosted on Render's free plan, so the first visit can take up to a minute while the server wakes up.
          </p>
        )}
      </section>

      <section className="wrap">
        <Shot src={p.image} alt={`${p.title} running in the browser`} url={p.live} bare={p.cover === "logo"} logo={p.cover === "logo"} parallax eager sizes="(max-width: 1120px) calc(100vw - 32px), 1072px" />
      </section>

      <section className="wrap section case">
        <div className="case-body">
          {p.body.map((para, i) => (
            <Reveal as="p" key={i}>{para}</Reveal>
          ))}
          <Reveal>
            <h2>What it does</h2>
            <ul className="ticks">
              {p.features.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
          </Reveal>
        </div>
        <aside className="case-side">
          <dl>
            <dt className="label">Type</dt>
            <dd>{p.kind}</dd>
            <dt className="label">Stack</dt>
            <dd>
              <StackChips items={p.stack} limit={8} />
            </dd>
            <dt className="label">Hosting</dt>
            <dd>{p.host}</dd>
            {p.results && (
              <>
                <dt className="label">{p.results.label || "Results"}</dt>
                <dd>
                  <ul className="results">
                    {p.results.items.map(([name, value]) => (
                      <li key={name}>
                        <span>{name}</span> <strong>{value}</strong>
                      </li>
                    ))}
                  </ul>
                  <p className="small muted">
                    {p.results.link ? (
                      <a className="link" href={p.results.link} target="_blank" rel="noopener">{p.results.source}</a>
                    ) : (
                      p.results.source
                    )}
                    , {p.results.verb || "measured"} {p.results.measured}
                  </p>
                </dd>
              </>
            )}
          </dl>
          {p.quote && (
            <figure className="quote">
              <blockquote>“{p.quote.text}”</blockquote>
              <figcaption className="small muted">{p.quote.name}, {p.quote.role}</figcaption>
            </figure>
          )}
        </aside>
      </section>

      {p.showcase.length > 0 && (
        <section className="wrap section">
          <div className="section-head">
            <h2>See it in action</h2>
          </div>
          <Showcase project={p} />
        </section>
      )}

      {p.build && (
        <section className="wrap section build">
          <div className="section-head">
            <h2>How it's built</h2>
          </div>
          <div className="build-grid">
            <ol className="build-flow" aria-label="The path of one request">
              {p.build.map((step) => (
                <Reveal as="li" key={step.layer} className="build-step">
                  <p className="label">{step.layer}</p>
                  <h3>{step.name}</h3>
                  <p className="small">{step.text}</p>
                </Reveal>
              ))}
            </ol>
            {p.buildNote && <p className="build-note">{p.buildNote}</p>}
          </div>
        </section>
      )}

      {p.problems && (
        <section className="wrap section">
          <div className="section-head">
            <h2>Problems I had to solve</h2>
          </div>
          <div className="problems">
            {p.problems.map((item) => (
              <Reveal key={item.title} className="problem">
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </Reveal>
            ))}
          </div>
        </section>
      )}

      <MoreProjects current={p.slug} />
    </Page>
  );
}
