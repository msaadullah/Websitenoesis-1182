import { useState } from "react";
import { ArrowUpRight, Layers3, RotateCcw, ShieldCheck } from "lucide-react";
import { ButtonLink, Label } from "./site";

const layers = [
  {
    id: "llms",
    title: "LLMs",
    subtitle: "Language & understanding",
    summary: "The language engine",
    description:
      "Large language models interpret questions, work with text and generate responses. They are powerful language tools—not a guarantee that an answer is correct.",
    example:
      "Summarize a long report into a clear first draft for a decision-maker.",
    guardrail:
      "Evaluate accuracy and keep a human review step for important outputs.",
    connected: 80,
    expanded: 20,
    height: 250,
  },
  {
    id: "memory",
    title: "Memory",
    subtitle: "Context & retrieval",
    summary: "The relevant context",
    description:
      "Retrieval and controlled memory bring the right documents, business knowledge and conversation context into a task. What is retained—and who can access it—must be designed deliberately.",
    example:
      "Retrieve approved policy documents so an assistant can give a grounded response.",
    guardrail:
      "Control access, protect private information and set a clear retention policy.",
    connected: 190,
    expanded: 190,
    height: 122,
  },
  {
    id: "agents",
    title: "AI agents",
    subtitle: "Planning & orchestration",
    summary: "The coordinated workflow",
    description:
      "Agents coordinate model calls and tools to work through a defined task. Their permissions, stopping rules and escalation paths are just as important as their ability to plan.",
    example:
      "Triage an incoming request, gather relevant information and prepare a proposed next action.",
    guardrail:
      "Use bounded permissions and human approval before consequential actions.",
    connected: 230,
    expanded: 285,
    height: 136,
  },
  {
    id: "tools",
    title: "Tools",
    subtitle: "Actions & integrations",
    summary: "The bridge to your systems",
    description:
      "Tools connect an AI workflow to approved APIs, applications and calculations. They turn a suggestion into a useful capability while keeping actions within explicit limits.",
    example:
      "Read an authorized business metric or prepare a draft update in an existing workflow.",
    guardrail:
      "Validate inputs and outputs, log actions and apply least-privilege access.",
    connected: 265,
    expanded: 378,
    height: 100,
  },
  {
    id: "data",
    title: "Data intelligence",
    subtitle: "Evidence & foundations",
    summary: "The foundation for better decisions",
    description:
      "Reliable data, shared definitions and analytical methods give an AI system a useful business foundation. A sophisticated model cannot fix a poorly framed question or unreliable evidence on its own.",
    example:
      "Connect revenue-assurance signals to a prioritized list of issues for investigation.",
    guardrail:
      "Check quality, provenance and definitions before relying on an insight.",
    connected: 295,
    expanded: 445,
    height: 242,
  },
];

export default function AiExplorer() {
  const [selected, setSelected] = useState(0);
  const [separation, setSeparation] = useState(100);
  const active = layers[selected];
  function selectLayer(index: number) {
    setSelected(index);
    if (separation < 25) setSeparation(100);
  }
  return (
    <section
      className="ai-explorer container"
      aria-labelledby="ai-explorer-title"
    >
      <div className="ai-explorer-heading">
        <div>
          <Label>AI, MADE UNDERSTANDABLE</Label>
          <h2 id="ai-explorer-title">
            Intelligence,
            <br />
            <em>layer by layer.</em>
          </h2>
        </div>
        <p>
          One connected system. Different capabilities.
          <br />
          Explore the layers behind a useful AI solution.
        </p>
      </div>
      <div className="ai-explorer-grid">
        <div className="brain-visual-panel">
          <div className="brain-visual-toolbar">
            <span>
              <Layers3 size={13} /> INTERACTIVE EXPLORER
            </span>
            <button
              onClick={() => {
                setSelected(0);
                setSeparation(100);
              }}
              aria-label="Reset brain explorer"
            >
              <RotateCcw size={14} /> Reset
            </button>
          </div>
          <div
            className={`brain-stage ${separation < 8 ? "is-connected" : ""}`}
          >
            <img
              className="brain-intact"
              src="/images/ai-connected.webp"
              alt=""
              width="1440"
              height="816"
              loading="lazy"
              aria-hidden="true"
            />
            <div className="brain-connections" aria-hidden="true" />
            {layers.map((layer, index) => {
              const y =
                layer.connected +
                ((layer.expanded - layer.connected) * separation) / 100;
              return (
                <button
                  key={layer.id}
                  className={`brain-layer-button ${selected === index ? "is-selected" : ""}`}
                  style={{
                    top: `${(y / 570) * 100}%`,
                    height: `${(layer.height / 600) * 300}px`,
                  }}
                  aria-hidden={separation < 8}
                  tabIndex={separation < 8 ? -1 : 0}
                  aria-label={`Explore ${layer.title} layer`}
                  aria-pressed={selected === index}
                  onClick={() => selectLayer(index)}
                >
                  <img
                    src={`/images/brain-${layer.id}.webp`}
                    alt=""
                    width="600"
                    height={layer.height}
                    loading="lazy"
                    draggable={false}
                  />
                  <span className="brain-hotspot">
                    0{index + 1}
                    <span>{layer.title}</span>
                  </span>
                </button>
              );
            })}
            <span className="brain-stage-caption">
              {separation < 8
                ? "CONNECTED INTELLIGENCE"
                : "SELECT A LAYER TO EXPLORE"}
            </span>
          </div>
          <div className="brain-view-controls">
            <div className="brain-view-buttons">
              <button
                className={separation < 8 ? "selected" : ""}
                onClick={() => setSeparation(0)}
                aria-pressed={separation < 8}
              >
                Connected view
              </button>
              <button
                className={separation >= 8 ? "selected" : ""}
                onClick={() => setSeparation(100)}
                aria-pressed={separation >= 8}
              >
                Exploded view
              </button>
            </div>
            <label className="brain-separation">
              Layer separation
              <input
                type="range"
                min="0"
                max="100"
                value={separation}
                aria-label="Layer separation"
                onChange={(e) => setSeparation(Number(e.target.value))}
              />
            </label>
          </div>
        </div>
        <div className="brain-explainer">
          <div className="brain-layer-list" aria-label="AI capabilities">
            {layers.map((layer, i) => (
              <button
                key={layer.id}
                className={selected === i ? "is-selected" : ""}
                aria-pressed={selected === i}
                onClick={() => selectLayer(i)}
              >
                <span className="layer-nav-number">0{i + 1}</span>
                <span>
                  <strong>{layer.title}</strong>
                  <small>{layer.subtitle}</small>
                </span>
                <ArrowUpRight size={17} />
              </button>
            ))}
          </div>
          <div
            className="brain-layer-detail"
            aria-live="polite"
            aria-atomic="true"
          >
            <span className="small-label">
              LAYER 0{selected + 1} / {active.title.toUpperCase()}
            </span>
            <h3>{active.summary}</h3>
            <p>{active.description}</p>
            <div className="brain-example">
              <span>IN PRACTICE</span>
              <p>{active.example}</p>
            </div>
            <div className="brain-guardrail">
              <ShieldCheck size={17} />
              <p>{active.guardrail}</p>
            </div>
          </div>
        </div>
      </div>
      <div className="ai-explorer-footer">
        <p>
          An illustrative model of AI capabilities, not brain anatomy or a
          literal system architecture. The right design starts with your
          business problem.
        </p>
        <ButtonLink href="/services/ai-intelligent-automation">
          Explore our AI approach
        </ButtonLink>
      </div>
    </section>
  );
}
