import { useState } from "react";
import { Link, useParams } from "wouter";
import { ArrowLeft, ArrowUpRight, Search, Check } from "lucide-react";
import AiExplorer from "../components/ai-explorer";
import ConsultancyFilm from "../components/consultancy-film";
import {
  Cta,
  Label,
  PageIntro,
  ServiceRows,
  Paragraphs,
  useContent,
  NotFound,
  Seo,
  ButtonLink,
} from "../components/site";

export function About() {
  return (
    <>
      <Seo
        title="About us"
        description="Independent thinking and connected expertise. Meet the purpose and principles behind Noesis Consultancy."
      />
      <PageIntro
        label="ABOUT NOESIS"
        title="A clearer view."
        accent="A stronger future."
        description="We exist to help organizations make sense of complexity—and turn understanding into meaningful progress."
      />
      <section className="container brand-film section" id="about-film">
        <div>
          <Label>AN INTRODUCTION TO NOESIS</Label>
          <h2>
            Intelligence that moves
            <br />
            <em>business forward.</em>
          </h2>
          <p>Meet Noesis Consultancy in thirty seconds.</p>
        </div>
        <ConsultancyFilm />
      </section>
      <section className="about-story section container">
        <div className="statement-panel">
          <Label>OUR PURPOSE</Label>
          <p>
            Better questions.
            <br />
            Better understanding.
            <br />
            <em>Better decisions.</em>
          </p>
          <span>NOESIS / UNDERSTANDING THROUGH THOUGHT</span>
        </div>
        <div>
          <Label>WHY WE EXIST</Label>
          <h2>Insight is only the beginning.</h2>
          <Paragraphs
            text={
              "Organizations face more choices, more information and more pressure to adapt. The challenge is not simply finding answers. It is knowing which questions deserve attention.\n\nNoesis Consultancy was created around a simple idea: bring strategic thinking, analytical rigor and intelligent technology into the same conversation. Make the complex understandable, and the way forward practical.\n\nAs a startup consultancy, we are building our practice deliberately—around independent advice, close collaboration and work that makes sense in your real operating environment."
            }
          />
        </div>
      </section>
      <section className="section container">
        <div className="section-heading">
          <div>
            <Label>THE PRINCIPLES BEHIND THE WORK</Label>
            <h2>How we show up.</h2>
          </div>
        </div>
        <div className="value-grid">
          {[
            [
              "Think independently",
              "Question assumptions, follow the evidence and offer an honest point of view.",
            ],
            [
              "Work in partnership",
              "Build with your people, respect your context and make knowledge transferable.",
            ],
            [
              "Make it practical",
              "Connect every recommendation to a decision, an owner or a clear next step.",
            ],
            [
              "Use intelligence responsibly",
              "Consider privacy, human oversight and the consequences of technology choices.",
            ],
          ].map(([t, d], i) => (
            <div key={t}>
              <span>0{i + 1}</span>
              <h3>{t}</h3>
              <p>{d}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="team-section section container">
        <div>
          <Label>THE PEOPLE BEHIND NOESIS</Label>
          <h2>
            A practice built
            <br />
            on <em>perspective.</em>
          </h2>
          <p>
            Expertise should be visible and verifiable. Our founder and team
            profiles will be added as the practice develops.
          </p>
        </div>
        <div className="team-placeholder">
          <span className="profile-monogram">N</span>
          <div>
            <span className="tag">PROFILE TO BE ADDED</span>
            <h3>Founder & consulting team</h3>
            <p>
              Launch placeholder: add verified names, roles, experience,
              credentials and photographs. No biographies or qualifications are
              implied.
            </p>
          </div>
        </div>
      </section>

      <Cta />
    </>
  );
}
export function Services() {
  return (
    <>
      <Seo
        title="Our services"
        description="Strategic advice, business intelligence, AI automation and revenue assurance—connected around your business needs."
      />
      <PageIntro
        label="OUR SERVICES"
        title="Connected expertise."
        accent="Practical impact."
        description="From a critical decision to a complex transformation, we bring the right perspectives together to help you move forward."
      />
      <section className="container section service-list-page">
        <ServiceRows />
        <div className="service-footnote">
          <Label>START WITH YOUR CHALLENGE</Label>
          <p>
            Not sure which service fits? You don’t need to know the solution
            before starting the conversation.
          </p>
          <ButtonLink href="/contact">Let’s find the right approach</ButtonLink>
        </div>
      </section>
      <Cta />
    </>
  );
}
export function ServiceDetail() {
  const { slug } = useParams();
  const item = useContent().services.find((s) => s.slug === slug);
  if (!item) return <NotFound />;
  return (
    <>
      <Seo title={item.title} description={item.description} />
      <div className="container back-link">
        <Link href="/services">
          <ArrowLeft size={15} /> All services
        </Link>
      </div>
      <PageIntro
        label={item.category.toUpperCase()}
        title={item.title}
        description={item.description}
      />
      <section className="container detail-grid section">
        <div>
          <Label>THE WAY WE HELP</Label>
          <Paragraphs text={item.body} />
        </div>
        <aside className="deliverables">
          <Label>WHAT WE CAN BUILD TOGETHER</Label>
          {item.deliverables.split(";").map((d) => (
            <p key={d}>
              <Check size={17} />
              {d.trim()}
            </p>
          ))}
          <ButtonLink
            href={`/contact?service=${encodeURIComponent(item.title)}`}
          >
            Discuss your challenge
          </ButtonLink>
          <small>Scope and deliverables are agreed for each engagement.</small>
        </aside>
      </section>
      {item.slug === "ai-intelligent-automation" && <AiExplorer />}
      <Cta />
    </>
  );
}
export function Industries() {
  const list = [
    [
      "Telecom & connectivity",
      "Complex data flows, revenue assurance and service operations.",
      "Revenue leakage analysis · Operational controls · Decision intelligence",
    ],
    [
      "Growing businesses",
      "Teams ready to bring more clarity and structure to their next stage.",
      "Growth priorities · Reporting foundations · AI readiness",
    ],
    [
      "Enterprise teams",
      "Organizations connecting technology decisions to business outcomes.",
      "Automation strategy · Operating models · Data-informed decisions",
    ],
    [
      "Founders & leadership",
      "Decision-makers navigating uncertainty, competing priorities and change.",
      "Strategic diagnostics · Opportunity assessment · Practical roadmaps",
    ],
  ];
  return (
    <>
      <Seo
        title="Who we help"
        description="We support telecom organizations, growing businesses, enterprise teams and leaders navigating complexity."
      />
      <PageIntro
        label="WHO WE HELP"
        title="Different contexts."
        accent="Shared ambition."
        description="We work with organizations and leaders who want to understand more clearly, decide more confidently and build what comes next."
      />
      <section className="container industry-list section">
        {list.map(([t, d, focus], i) => (
          <div key={t}>
            <span className="service-number">0{i + 1}</span>
            <div>
              <h2>{t}</h2>
              <p>{d}</p>
              <small>{focus}</small>
            </div>
            <Link
              href="/contact"
              className="circle-arrow"
              aria-label={`Discuss ${t}`}
            >
              <ArrowUpRight />
            </Link>
          </div>
        ))}
      </section>
      <section className="container statement-note">
        <Label>FIT MATTERS MORE THAN A LABEL</Label>
        <p>
          These are the contexts our services are designed to support—not a list
          of claimed clients or past engagements. Let’s discuss whether we are
          the right fit for yours.
        </p>
      </section>
      <Cta />
    </>
  );
}
export function Insights() {
  const { articles } = useContent();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All perspectives");
  const categories = [
    "All perspectives",
    ...new Set(articles.map((a) => a.category)),
  ];
  const filtered = articles.filter(
    (a) =>
      (category === "All perspectives" || a.category === category) &&
      `${a.title} ${a.excerpt} ${a.body}`
        .toLowerCase()
        .includes(search.toLowerCase()),
  );
  return (
    <>
      <Seo
        title="Insights"
        description="Perspectives on strategy, data and responsible AI. Ideas to help you turn complexity into intelligent action."
      />
      <PageIntro
        label="NOESIS INSIGHTS"
        title="Room for a different"
        accent="perspective."
        description="Ideas, questions and practical thinking at the intersection of strategy, data and intelligence."
      />
      <section className="container section insights-page">
        <div className="insight-toolbar">
          <div className="filter-tabs" aria-label="Filter by category">
            {categories.map((c) => (
              <button
                key={c}
                aria-pressed={category === c}
                className={category === c ? "selected" : ""}
                onClick={() => setCategory(c)}
              >
                {c}
              </button>
            ))}
          </div>
          <label className="search-box">
            <Search size={17} />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search insights"
              aria-label="Search insights"
            />
          </label>
        </div>
        <p className="result-count" aria-live="polite">
          {filtered.length} perspective{filtered.length === 1 ? "" : "s"}
        </p>
        <div className="insight-grid">
          {filtered.map((a) => (
            <Link
              href={`/insights/${a.slug}`}
              className="insight-card"
              key={a.slug}
            >
              <div
                className={`insight-art art-${articles.indexOf(a) % 3}`}
                aria-hidden="true"
              >
                <span />
                <span />
                <span />
                {a.category.toLowerCase().includes("ai") && (
                  <img
                    className="insight-photo"
                    src="/images/ai-exploded.webp"
                    alt=""
                    width="1440"
                    height="816"
                    loading="lazy"
                  />
                )}
                <ArrowUpRight size={25} />
              </div>
              <div className="article-meta">
                {a.category}
                <span>{a.readTime}</span>
              </div>
              <h3>{a.title}</h3>
              <p>{a.excerpt}</p>
              <span className="read-link">
                Read the perspective <ArrowUpRight size={16} />
              </span>
            </Link>
          ))}
        </div>
        {!filtered.length && (
          <div className="empty-state">
            <h3>No matching perspectives.</h3>
            <p>Try another keyword or category.</p>
            <button
              className="button"
              onClick={() => {
                setSearch("");
                setCategory("All perspectives");
              }}
            >
              Clear filters
            </button>
          </div>
        )}
        <p className="editorial-note">
          These are Noesis editorial perspectives, not client case studies or
          independently verified outcome claims.
        </p>
      </section>
      <Cta />
    </>
  );
}
export function ArticlePage() {
  const { slug } = useParams();
  const a = useContent().articles.find((a) => a.slug === slug);
  if (!a) return <NotFound />;
  return (
    <>
      <Seo title={a.title} description={a.excerpt} />
      <div className="container back-link">
        <Link href="/insights">
          <ArrowLeft size={15} /> All perspectives
        </Link>
      </div>
      <article className="article-page container">
        <Label>{a.category.toUpperCase()}</Label>
        <h1>{a.title}</h1>
        <div className="article-byline">
          Noesis Consultancy <span>·</span>{" "}
          <time dateTime={a.date}>
            {new Date(a.date + "T00:00:00").toLocaleDateString("en-GB", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </time>
          <span>·</span>
          {a.readTime}
        </div>
        <p className="article-lead">{a.excerpt}</p>
        {a.category.toLowerCase().includes("ai") && (
          <figure className="ai-article-figure">
            <img
              src="/images/ai-connected.webp"
              alt="A luminous networked brain illustrating connected AI capabilities"
              width="1440"
              height="816"
              loading="lazy"
            />
            <figcaption>
              Connected intelligence is useful when it is grounded in a real
              business problem. Illustrative artwork.
            </figcaption>
          </figure>
        )}
        <Paragraphs text={a.body} />
        <div className="article-end">
          <Label>THINKING TOGETHER</Label>
          <p>What does this mean for your business?</p>
          <ButtonLink href="/contact">Start a conversation</ButtonLink>
        </div>
      </article>
      <Cta />
    </>
  );
}
export function PrivacyPage() {
  const { privacy } = useContent();
  return (
    <>
      <Seo
        title="Privacy notice"
        description="How inquiry information is stored, used and managed by Noesis Consultancy."
      />
      <PageIntro
        label="PRIVACY & CONSENT"
        title={privacy.title}
        description="A clear explanation of how information submitted through this website is handled."
      />
      <section className="container section narrow">
        <Paragraphs text={privacy.body} />
        <div className="privacy-consent">
          <h3>Contact form consent</h3>
          <p>{privacy.consent}</p>
        </div>
        <ButtonLink href="/contact?service=Privacy%20request">
          Make a privacy request
        </ButtonLink>
      </section>
    </>
  );
}
