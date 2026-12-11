import {
  createContext,
  useContext,
  useEffect,
  useState,
  lazy,
  Suspense,
  Component,
} from "react";
import { Link, useLocation } from "wouter";
import { ArrowUpRight, ArrowRight, Menu, X, MoveUpRight } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { siteQuery } from "../queries/site";
import { defaultContent, type SiteContent } from "../../shared/content";
const Geometry = lazy(() => import("./geometry"));
class GeometryFallback extends Component<
  { children: React.ReactNode },
  { failed: boolean }
> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}
export const ContentContext = createContext<SiteContent>(defaultContent);
export const useContent = () => useContext(ContentContext);
export function Brand() {
  return (
    <Link href="/" className="brand" aria-label="Noesis Consultancy home">
      <span className="brand-mark">
        <i />
        <i />
        <i />
      </span>
      <span>
        noesis<span className="brand-sub">CONSULTANCY</span>
      </span>
    </Link>
  );
}
export function ButtonLink({
  href,
  children,
  secondary = false,
}: {
  href: string;
  children: React.ReactNode;
  secondary?: boolean;
}) {
  return (
    <Link href={href} className={secondary ? "button secondary" : "button"}>
      {children}
      <ArrowUpRight size={17} />
    </Link>
  );
}
export function Label({ children }: { children: React.ReactNode }) {
  return (
    <div className="eyebrow">
      <span />
      {children}
    </div>
  );
}
export function Sculpture() {
  const [motion, setMotion] = useState(false);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setMotion(!media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);
  return (
    <div className="sculpture">
      <div className="diagram-grid" />
      <div className="orbit orbit-one" />
      <div className="orbit orbit-two" />
      <div className="static-sculpture" aria-hidden="true">
        <i />
        <i />
        <i />
        <i />
      </div>
      {motion && !paused && (
        <GeometryFallback>
          <Suspense fallback={null}>
            <Geometry active />
          </Suspense>
        </GeometryFallback>
      )}
      <div className="diagram-label top">
        <span /> CONNECT THE POSSIBILITIES
      </div>
      <div className="diagram-label bottom">
        <span className="cross">+</span> COMPLEXITY → CLARITY
      </div>
      {motion && (
        <button className="motion-control" onClick={() => setPaused(!paused)}>
          {paused ? "Enable motion" : "Pause motion"}
        </button>
      )}
    </div>
  );
}
export function Shell({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  const [open, setOpen] = useState(false);
  const query = useQuery(siteQuery());
  useEffect(() => {
    setOpen(false);
    window.scrollTo(0, 0);
  }, [location]);
  return (
    <ContentContext.Provider value={query.data ?? defaultContent}>
      <a href="#main" className="skip">
        Skip to content
      </a>
      <header className="header">
        <div className="container nav-inner">
          <Brand />
          <nav
            className={open ? "nav open" : "nav"}
            aria-label="Main navigation"
          >
            {[
              ["/about", "About us"],
              ["/services", "Services"],
              ["/industries", "Who we help"],
              ["/insights", "Insights"],
            ].map(([path, label]) => (
              <Link
                key={path}
                href={path}
                className={location.startsWith(path) ? "active" : ""}
              >
                {label}
              </Link>
            ))}
            <Link href="/contact" className="nav-contact">
              Let’s talk <ArrowUpRight size={16} />
            </Link>
          </nav>
          <button
            className="menu-toggle"
            aria-label={open ? "Close navigation" : "Open navigation"}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </header>
      {query.isError && (
        <div className="content-notice" aria-live="polite">
          Live content is temporarily unavailable. Showing the original site
          content. <button onClick={() => query.refetch()}>Retry</button>
        </div>
      )}
      <main id="main">{children}</main>
      <footer>
        <div className="container footer-top">
          <div>
            <Brand />
            <p>
              Intelligence that moves
              <br />
              business forward.
            </p>
          </div>
          <div>
            <span className="small-label">EXPLORE</span>
            <Link href="/about">About us</Link>
            <Link href="/services">Our services</Link>
            <Link href="/industries">Who we help</Link>
          </div>
          <div>
            <span className="small-label">CONNECT</span>
            <Link href="/contact">
              Book a consultation <ArrowUpRight size={14} />
            </Link>
            <Link href="/insights">Ideas & insights</Link>
            <a
              href="https://www.linkedin.com/feed/update/urn:li:ugcPost:7526200400849346561/"
              target="_blank"
              rel="noreferrer"
            >
              Our introduction on LinkedIn <ArrowUpRight size={14} />
            </a>
          </div>
        </div>
        <div className="container footer-bottom">
          <span>© {new Date().getFullYear()} Noesis Consultancy</span>
          <div>
            <Link href="/privacy">Privacy notice</Link>
            <Link href="/staff">Staff access</Link>
            <span>Clarity. Direction. Progress.</span>
          </div>
        </div>
      </footer>
    </ContentContext.Provider>
  );
}
export function Cta() {
  return (
    <section className="cta container">
      <Label>THE NEXT MOVE IS YOURS</Label>
      <div>
        <h2>
          Let’s make sense of
          <br />
          <em>what’s next.</em>
        </h2>
        <div>
          <p>
            A complex challenge. An ambitious idea.
            <br />A conversation is a good place to start.
          </p>
          <ButtonLink href="/contact">Book a Consultation</ButtonLink>
        </div>
      </div>
    </section>
  );
}
export function PageIntro({
  label,
  title,
  accent,
  description,
}: {
  label: string;
  title: string;
  accent?: string;
  description: string;
}) {
  return (
    <section className="page-intro container">
      <Label>{label}</Label>
      <h1>
        {title} {accent && <em>{accent}</em>}
      </h1>
      <p>{description}</p>
    </section>
  );
}
export function ServiceRows({ limit }: { limit?: number }) {
  const { services } = useContent();
  return (
    <div className="service-rows">
      {services.slice(0, limit).map((s, i) => (
        <Link href={`/services/${s.slug}`} key={s.slug} className="service-row">
          <span className="service-number">0{i + 1}</span>
          <div>
            <h3>{s.title}</h3>
            <p>{s.short}</p>
          </div>
          <span className="service-category">{s.category}</span>
          <span className="circle-arrow">
            <ArrowUpRight size={23} />
          </span>
        </Link>
      ))}
    </div>
  );
}
export function InsightCards({ limit }: { limit?: number }) {
  const { articles } = useContent();
  return (
    <div className="insight-grid">
      {articles.slice(0, limit).map((a, i) => (
        <Link
          href={`/insights/${a.slug}`}
          key={a.slug}
          className="insight-card"
        >
          <div className={`insight-art art-${i % 3}`} aria-hidden="true">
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
            <MoveUpRight size={25} />
          </div>
          <div className="article-meta">
            {a.category}
            <span>{a.readTime}</span>
          </div>
          <h3>{a.title}</h3>
          <p>{a.excerpt}</p>
          <span className="read-link">
            Read the perspective <ArrowRight size={16} />
          </span>
        </Link>
      ))}
    </div>
  );
}
export function Paragraphs({ text }: { text: string }) {
  return (
    <div className="prose">
      {text.split("\n\n").map((p, i) => (
        <p key={i}>{p}</p>
      ))}
    </div>
  );
}
export function NotFound() {
  return (
    <>
      <PageIntro
        label="PAGE NOT FOUND"
        title="A different"
        accent="direction."
        description="This page does not exist or may have moved."
      />
      <div className="container section">
        <ButtonLink href="/">Back to home</ButtonLink>
      </div>
    </>
  );
}
export function Seo({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  const [location] = useLocation();
  useEffect(() => {
    document.title = `${title} | Noesis Consultancy`;
    for (const [selector, value] of [
      ["meta[name='description']", description],
      ["meta[property='og:title']", document.title],
      ["meta[property='og:description']", description],
      [
        "meta[property='og:url']",
        new URL(location, window.location.origin).href,
      ],
    ])
      document.querySelector(selector)?.setAttribute("content", value);
    document
      .querySelector("link[rel='canonical']")
      ?.setAttribute("href", new URL(location, window.location.origin).href);
    document
      .querySelector("meta[name='robots']")
      ?.setAttribute(
        "content",
        location === "/staff" ? "noindex,nofollow" : "index,follow",
      );
  }, [title, description, location]);
  return null;
}
