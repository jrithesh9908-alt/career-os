import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  BriefcaseBusiness,
  Check,
  Code2,
  Compass,
  ContactRound,
  Flame,
  MapPin,
  Route,
  Sparkles,
  Target,
  Trophy,
  Zap,
} from "lucide-react";
import { modules, getMilestones, type CareerProps } from "@shared/career";

export const iconMap: Record<string, typeof Compass> = {
  Compass,
  Route,
  BookOpen,
  Code2,
  Trophy,
  ContactRound,
  BriefcaseBusiness,
  Sparkles,
};
export function BrandMark({ small = false }: { small?: boolean }) {
  return (
    <span className={`brand-mark ${small ? "small" : ""}`} aria-hidden="true">
      <i />
      <i />
      <i />
    </span>
  );
}
export default function CareerDashboard({
  state,
  navigate,
  onAsk,
  onEvent,
}: CareerProps & { onAsk: (prompt?: string) => void; onEvent: () => void }) {
  const milestones = getMilestones(state.profile.goal);
  const progress = Math.round(
    (state.completedMilestones.length / milestones.length) * 100
  );
  const next = milestones.find(m => !state.completedMilestones.includes(m.id));
  return (
    <>
      <div className="dashboard-heading">
        <div>
          <div className="greeting">
            A little more direction, {state.profile.name.split(" ")[0]}.
          </div>
          <h1>
            Your future, in focus<span>.</span>
          </h1>
        </div>
        <span className="date-label">
          <span className="status-dot" /> YOUR NEXT CHAPTER IS OPEN
        </span>
      </div>
      <section className="hero-card">
        <div className="hero-copy">
          <span className="hero-kicker">
            <span /> FROM CONFUSION TO CLARITY
          </span>
          <h2>
            Big ambitions.
            <br />
            Meet your next step.
          </h2>
          <p>
            You don't need to figure it all out at once.
            <br className="desktop-break" /> Just find your direction. We'll
            connect the dots.
          </p>
          <div className="hero-actions">
            <button
              className="btn primary"
              onClick={() =>
                navigate(state.discoveryComplete ? "roadmap" : "discover")
              }
            >
              {state.discoveryComplete
                ? "Continue my journey"
                : "Find my direction"}
              <ArrowUpRight size={17} />
            </button>
            <button
              className="hero-secondary"
              onClick={() => navigate("roadmap")}
            >
              Explore my roadmap
              <ArrowRight size={15} />
            </button>
          </div>
        </div>
        <div
          className="career-orbit"
          aria-label="Your connected career journey"
        >
          <div className="orbit-ring ring-one" />
          <div className="orbit-ring ring-two" />
          <div className="orbit-ring ring-three" />
          <span className="orbit-dot od-one" />
          <span className="orbit-dot od-two" />
          <span className="orbit-plus op-one">+</span>
          <span className="orbit-plus op-two">+</span>
          <button
            className="orbit-node node-discover"
            onClick={() => navigate("discover")}
          >
            <span className="node-icon purple">
              <Compass size={23} />
            </span>
            <span>
              Discover <ArrowUpRight size={12} />
            </span>
          </button>
          <button
            className="orbit-node node-build"
            onClick={() => navigate("build")}
          >
            <span className="node-icon orange">
              <Code2 size={23} />
            </span>
            <span>
              Build <ArrowUpRight size={12} />
            </span>
          </button>
          <button className="orbit-center" onClick={() => navigate("identity")}>
            <BrandMark />
            <strong>Limitless you.</strong>
            <span>ONE CONNECTED FUTURE</span>
          </button>
          <button
            className="orbit-node node-grow"
            onClick={() => navigate("opportunities")}
          >
            <span className="node-icon green">
              <Zap size={23} />
            </span>
            <span>
              Grow <ArrowUpRight size={12} />
            </span>
          </button>
          <span className="orbit-caption">
            <span /> A future built around you
          </span>
        </div>
        <span className="hero-number">01 — YOUR JOURNEY STARTS HERE</span>
      </section>
      <section className="stats-grid" aria-label="Your career at a glance">
        {[
          {
            title: "Journey progress",
            value: `${progress}%`,
            detail: `${state.completedMilestones.length} of 5 milestones completed`,
            icon: Route,
            color: "purple",
          },
          {
            title: "Skills in your stack",
            value: String(state.profile.skills.length).padStart(2, "0"),
            detail: "A little better, every day",
            icon: Zap,
            color: "orange",
          },
          {
            title: "Projects built",
            value: String(state.projects.length).padStart(2, "0"),
            detail: "Turn your learning into proof",
            icon: Code2,
            color: "blue",
          },
          {
            title: "Saved opportunities",
            value: String(state.savedOpportunities.length).padStart(2, "0"),
            detail: "Your next door could be here",
            icon: Target,
            color: "green",
          },
        ].map((stat, i) => (
          <button
            className="stat-card panel"
            key={stat.title}
            onClick={() => navigate(["roadmap", "learn", "build", "saved"][i])}
          >
            <div className="stat-top">
              <span>{stat.title}</span>
              <stat.icon size={17} className={`stat-icon ${stat.color}`} />
            </div>
            <strong>{stat.value}</strong>
            <span className="stat-detail">{stat.detail}</span>
          </button>
        ))}
      </section>
      <div className="dashboard-body">
        <div className="journey-section">
          <div className="section-heading">
            <div>
              <h2>Your career. All connected.</h2>
              <p>Eight powerful tools. One bigger picture.</p>
            </div>
            <span className="section-index">
              THE ECOSYSTEM <ArrowDownRight size={15} />
            </span>
          </div>
          <div className="modules-grid">
            {modules.map((module, i) => {
              const Icon = iconMap[module.icon];
              return (
                <button
                  className="module-card"
                  key={module.id}
                  onClick={() => navigate(module.id)}
                >
                  <div className="module-top">
                    <span className={`module-icon ${module.color}`}>
                      <Icon size={21} strokeWidth={1.7} />
                    </span>
                    {i === 0 && !state.discoveryComplete ? (
                      <span className="start-tag">START HERE</span>
                    ) : (
                      <span className="module-index">0{i + 1}</span>
                    )}
                  </div>
                  <h3>{module.title}</h3>
                  <p>{module.description}</p>
                  <span className="module-link">
                    {i === 0 && state.discoveryComplete
                      ? "Revisit discovery"
                      : "Let's explore"}
                    <ArrowUpRight size={14} />
                  </span>
                </button>
              );
            })}
          </div>
        </div>
        <aside className="agent-preview">
          <div className="agent-preview-top">
            <div className="agent-spark">
              <Sparkles size={25} strokeWidth={1.5} />
            </div>
            <span className="agent-badge">
              <i /> ALWAYS IN YOUR CORNER
            </span>
          </div>
          <span className="eyebrow">MEET YOUR AI CAREER AGENT</span>
          <h2>
            A little guidance.
            <br />A big difference.
          </h2>
          <p>
            Big questions or small next steps.
            <br />
            Orbit's here to help you move forward.
          </p>
          <div className="agent-suggestions">
            <button onClick={() => onAsk("What should I focus on this week?")}>
              What should I focus on this week?
              <ArrowUpRight size={15} />
            </button>
            <button onClick={() => onAsk("Help me find my career direction")}>
              Help me find my direction
              <ArrowUpRight size={15} />
            </button>
          </div>
          <button className="agent-open" onClick={() => onAsk()}>
            Let's talk about your future
            <ArrowRight size={17} />
          </button>
          <span className="agent-footnote">
            <Sparkles size={11} /> A smarter next step starts with a
            conversation.
          </span>
        </aside>
      </div>
      <div className="dashboard-bottom">
        <section className="panel next-steps">
          <div className="section-heading">
            <div>
              <h2>A path, not a guessing game.</h2>
              <p>Your roadmap to {state.profile.goal.toLowerCase()}.</p>
            </div>
            <button className="text-button" onClick={() => navigate("roadmap")}>
              View roadmap
              <ArrowUpRight size={15} />
            </button>
          </div>
          <div className="roadmap-preview">
            {milestones.slice(0, 3).map((m, i) => (
              <button
                className={`roadmap-preview-item ${state.completedMilestones.includes(m.id) ? "done" : ""} ${next?.id === m.id ? "current" : ""}`}
                key={m.id}
                onClick={() => navigate(m.module)}
              >
                <span className="milestone-circle">
                  {state.completedMilestones.includes(m.id) ? (
                    <Check size={15} />
                  ) : (
                    `0${i + 1}`
                  )}
                </span>
                <div>
                  <span className="milestone-category">{m.category}</span>
                  <strong>{m.title}</strong>
                  <span>
                    {m.duration} <span className="mid-dot">·</span>{" "}
                    {state.completedMilestones.includes(m.id)
                      ? "Completed"
                      : next?.id === m.id
                        ? "Your next step"
                        : "Coming up"}
                  </span>
                </div>
                <ArrowRight size={16} />
              </button>
            ))}
          </div>
        </section>
        <button className="event-spotlight" onClick={onEvent}>
          <div className="event-top">
            <span className="eyebrow">BUILT FOR THE NEXT GENERATION</span>
            <ArrowUpRight size={21} />
          </div>
          <div className="event-body">
            <div className="event-date">
              <strong>04</strong>
              <span>DEC 2026</span>
            </div>
            <div>
              <span className="event-tag">CAREER OS · CAMPUS EDITION</span>
              <h3>
                Think big. Build smart.
                <br />
                <span>Create impact.</span>
              </h3>
            </div>
          </div>
          <div className="event-location">
            <MapPin size={14} />
            <span>ACE Engineering College, Hyderabad</span>
          </div>
        </button>
      </div>
      <footer className="dashboard-footer">
        <span>Not another job portal. Your career operating system.</span>
        <span>
          Built around your potential.
          <span className="footer-asterisk">✳</span>
        </span>
      </footer>
    </>
  );
}
