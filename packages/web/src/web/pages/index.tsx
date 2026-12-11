import { Link } from "wouter";
import { ArrowUpRight, ArrowDown, Sparkles } from "lucide-react";
import AiExplorer from "../components/ai-explorer";
import ConsultancyFilm from "../components/consultancy-film";
import {
  Label,
  ButtonLink,
  Sculpture,
  ServiceRows,
  InsightCards,
  Cta,
  Seo,
} from "../components/site";

export default function Home() {
  return (
    <>
      <Seo
        title="Clarity in complexity"
        description="Strategy, data and AI expertise to help your organization make better decisions and move forward with confidence."
      />
      <section className="hero container">
        <div className="hero-copy">
          <Label>CLARITY IN COMPLEXITY</Label>
          <h1>
            See the bigger
            <br />
            picture.
            <br />
            <em>Make the next move.</em>
          </h1>
          <p>
            We turn complex challenges into clear strategies,
            <br className="desktop-break" /> intelligent decisions, and
            meaningful progress.
          </p>
          <div className="hero-actions">
            <ButtonLink href="/contact">Book a Consultation</ButtonLink>
            <Link href="/services" className="text-link">
              Explore Our Services <ArrowUpRight size={17} />
            </Link>
          </div>
          <div className="hero-note">
            <span className="status-dot" /> Independent thinking. Connected
            expertise.
          </div>
        </div>
        <Sculpture />
        <a className="scroll-cue" href="#introduction">
          <ArrowDown size={14} /> A clearer way forward
        </a>
      </section>
      <div className="expertise-strip">
        <div className="container">
          <span>BUILT AROUND YOUR BUSINESS</span>
          <p>
            Strategy <i /> Data & analytics <i /> Artificial intelligence <i />{" "}
            Operational excellence
          </p>
          <Sparkles size={20} />
        </div>
      </div>
      <section id="introduction" className="intro-section section container">
        <div>
          <Label>A FRESH PERSPECTIVE</Label>
          <span className="section-index">01 / WHO WE ARE</span>
        </div>
        <div>
          <h2>
            The right questions.
            <br />
            The connected thinking.
            <br />
            <em>The way forward.</em>
          </h2>
          <div className="intro-bottom">
            <p>
              The world doesn’t need more complexity. It needs people who can
              make sense of it. Noesis Consultancy brings strategy, data, and
              technology together to help you see what matters—and act on it.
            </p>
            <Link href="/about" className="text-link">
              Meet Noesis <ArrowUpRight size={18} />
            </Link>
          </div>
          <ConsultancyFilm />
        </div>
      </section>
      <section className="services-section section container">
        <div className="section-heading">
          <div>
            <Label>WHAT WE DO</Label>
            <h2>
              Expertise, <em>with purpose.</em>
            </h2>
          </div>
          <Link href="/services" className="text-link">
            All services <ArrowUpRight size={18} />
          </Link>
        </div>
        <ServiceRows />
      </section>
      <AiExplorer />
      <section className="approach">
        <div className="container">
          <div className="approach-heading">
            <Label>HOW WE THINK</Label>
            <h2>
              From understanding
              <br />
              to <em>forward motion.</em>
            </h2>
            <p>
              No one-size-fits-all frameworks.
              <br />
              Just a rigorous, collaborative path to what’s next.
            </p>
          </div>
          <div className="approach-steps">
            {[
              [
                "01",
                "Understand deeply",
                "We listen, ask better questions, and get to the heart of your challenge.",
              ],
              [
                "02",
                "Connect the dots",
                "We bring data, expertise, and fresh perspectives into one clear picture.",
              ],
              [
                "03",
                "Build the way forward",
                "We translate insight into a practical roadmap, with priorities and ownership.",
              ],
              [
                "04",
                "Move with confidence",
                "We help you put the plan into practice, learn, and adapt.",
              ],
            ].map(([n, title, text]) => (
              <div key={n}>
                <span>{n}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="principles-strip container">
        <Label>OUR COMMITMENT</Label>
        <div>
          <h3>Evidence over assumptions.</h3>
          <p>
            Independent advice. Responsible technology. Clear, practical
            deliverables. We earn trust through how we work—not through
            unverified claims.
          </p>
        </div>
        <Link
          href="/about"
          className="circle-arrow"
          aria-label="Read our principles"
        >
          <ArrowUpRight />
        </Link>
      </section>
      <section className="section insights-section container">
        <div className="section-heading">
          <div>
            <Label>IDEAS THAT MOVE YOU</Label>
            <h2>
              A different <em>perspective.</em>
            </h2>
          </div>
          <Link href="/insights" className="text-link">
            Explore insights <ArrowUpRight size={18} />
          </Link>
        </div>
        <InsightCards limit={3} />
      </section>
      <Cta />
    </>
  );
}
