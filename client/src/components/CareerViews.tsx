import {
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type FormEvent,
  type ReactNode,
} from "react";
import {
  ArrowDownToLine,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Bookmark,
  BriefcaseBusiness,
  Check,
  CheckCheck,
  ChevronRight,
  Clock3,
  Code2,
  Compass,
  Download,
  ExternalLink,
  FolderOpen,
  GraduationCap,
  Lightbulb,
  MapPin,
  Monitor,
  Pencil,
  Plus,
  Route,
  Search,
  ShieldCheck,
  Sparkles,
  Target,
  Trash2,
  Trophy,
  UserRound,
  X,
} from "lucide-react";
import { toast } from "sonner";
import {
  getMilestones,
  type CareerProps,
  type Profile,
  type Project,
} from "@shared/career";
import "./career-views.css";

type ViewProps = CareerProps;
type Opportunity = {
  id: string;
  title: string;
  organization: string;
  category: string;
  description: string;
  location: string;
  url: string;
  color: string;
};
type Job = {
  id: string;
  title: string;
  company: string;
  location: string;
  type: string;
  skills: string[];
  description: string;
  url: string;
  initials: string;
  color: string;
};

const softwareResources = [
  {
    id: "mdn-web",
    title: "The web, from the ground up",
    provider: "MDN Web Docs",
    category: "Foundations",
    description:
      "Get comfortable with HTML, CSS, JavaScript, and how the web works.",
    url: "https://developer.mozilla.org/en-US/docs/Learn_web_development",
    icon: Code2,
    color: "peach",
  },
  {
    id: "react-start",
    title: "Think in components",
    provider: "React · Official documentation",
    category: "Frontend",
    description:
      "Learn components, state, and events by building small interactive interfaces.",
    url: "https://react.dev/learn",
    icon: BookOpen,
    color: "blue",
  },
  {
    id: "mdn-javascript",
    title: "Make JavaScript click",
    provider: "MDN Web Docs",
    category: "Programming",
    description:
      "Practice variables, functions, objects, and the logic behind your applications.",
    url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting",
    icon: Lightbulb,
    color: "yellow",
  },
  {
    id: "react-project",
    title: "Build your first React game",
    provider: "React · Official tutorial",
    category: "Practice",
    description:
      "Put the fundamentals together in a hands-on tic-tac-toe tutorial.",
    url: "https://react.dev/learn/tutorial-tic-tac-toe",
    icon: Target,
    color: "green",
  },
];

function resourcesForGoal(goal: string): typeof softwareResources {
  switch (goal.trim().toLowerCase()) {
    case "product designer":
      return [
        {
          id: "design-ui-ux",
          title: "Understand UI and UX",
          provider: "Figma · Official resource library",
          category: "Foundations",
          description:
            "Learn how interface design and user experience work together to solve people's problems.",
          url: "https://www.figma.com/resource-library/difference-between-ui-and-ux/",
          icon: Lightbulb,
          color: "peach",
        },
        {
          id: "design-research",
          title: "Start with the people using it",
          provider: "Figma · Official resource library",
          category: "Research",
          description:
            "Explore design research methods to understand users before choosing a solution.",
          url: "https://www.figma.com/resource-library/design-research/",
          icon: Search,
          color: "blue",
        },
        {
          id: "design-ui-principles",
          title: "Make interfaces clear and usable",
          provider: "Figma · Official design guide",
          category: "Visual design",
          description:
            "Practice hierarchy, consistency, and accessibility with practical UI design principles.",
          url: "https://www.figma.com/resource-library/ui-design-principles/",
          icon: Pencil,
          color: "yellow",
        },
        {
          id: "design-prototype",
          title: "Give your ideas a testable shape",
          provider: "Figma · Official resource library",
          category: "Prototyping",
          description:
            "Explore wireframes and prototypes, then use them to test and improve a user journey.",
          url: "https://www.figma.com/resource-library/prototype-and-wireframe/",
          icon: Target,
          color: "green",
        },
      ];
    case "data analyst":
      return [
        {
          id: "data-analytics-intro",
          title: "Find your feet in data analytics",
          provider: "Microsoft Learn · Official learning path",
          category: "Foundations",
          description:
            "Explore the analyst's role and how Power BI turns data into useful reports.",
          url: "https://learn.microsoft.com/en-us/training/paths/data-analytics-microsoft/",
          icon: Lightbulb,
          color: "peach",
        },
        {
          id: "data-sql",
          title: "Ask better questions with SQL",
          provider: "PostgreSQL · Official tutorial",
          category: "SQL",
          description:
            "Practice querying tables, joining data, and summarizing results with SQL.",
          url: "https://www.postgresql.org/docs/current/tutorial-sql.html",
          icon: Code2,
          color: "blue",
        },
        {
          id: "data-pandas",
          title: "Explore real tables with Python",
          provider: "pandas · Official tutorials",
          category: "Python",
          description:
            "Read tabular data, calculate summary statistics, and create plots with pandas.",
          url: "https://pandas.pydata.org/docs/getting_started/intro_tutorials/index.html",
          icon: BookOpen,
          color: "yellow",
        },
        {
          id: "data-power-bi-prepare",
          title: "Get your data ready for analysis",
          provider: "Microsoft Learn · Official learning path",
          category: "Data preparation",
          description:
            "Learn to collect, clean, and transform data in Power BI before drawing conclusions.",
          url: "https://learn.microsoft.com/en-us/training/paths/prepare-data-power-bi/",
          icon: Target,
          color: "green",
        },
      ];
    case "product manager":
      return [
        {
          id: "pm-foundations",
          title: "Understand the product manager's role",
          provider: "Atlassian · Official product guide",
          category: "Foundations",
          description:
            "Learn how product managers connect user needs, business goals, and a team's work.",
          url: "https://www.atlassian.com/agile/product-management",
          icon: Lightbulb,
          color: "peach",
        },
        {
          id: "pm-discovery",
          title: "Find the problem worth solving",
          provider: "Atlassian · Official product guide",
          category: "Discovery",
          description:
            "Explore product discovery and test assumptions before committing to a solution.",
          url: "https://www.atlassian.com/agile/product-management/discovery",
          icon: Search,
          color: "blue",
        },
        {
          id: "pm-roadmaps",
          title: "Turn priorities into a clear roadmap",
          provider: "Atlassian · Official product guide",
          category: "Strategy",
          description:
            "Learn to communicate product direction and align a team around outcomes.",
          url: "https://www.atlassian.com/agile/product-management/product-roadmaps",
          icon: Route,
          color: "yellow",
        },
        {
          id: "pm-analytics",
          title: "Know whether your product helps",
          provider: "Atlassian · Official product guide",
          category: "Measurement",
          description:
            "Explore product analytics and use evidence to understand behavior and improve decisions.",
          url: "https://www.atlassian.com/agile/product-management/product-analytics",
          icon: Target,
          color: "green",
        },
      ];
    default:
      return softwareResources;
  }
}

const opportunities: Opportunity[] = [
  {
    id: "opp-hackathon",
    title: "Build for your community",
    organization: "Example hackathon",
    category: "Hackathons",
    description:
      "An example of a student hackathon to look for: a small team, a meaningful problem, and a working prototype.",
    location: "Explore online or near campus",
    url: "https://devpost.com/hackathons",
    color: "purple",
  },
  {
    id: "opp-open-source",
    title: "Your first open-source contribution",
    organization: "Example open-source pathway",
    category: "Open source",
    description:
      "Start with documentation or a beginner-friendly issue. Check each project's contribution guidelines before joining.",
    location: "Online",
    url: "https://github.com/topics/good-first-issue",
    color: "green",
  },
  {
    id: "opp-community",
    title: "Meet people who build",
    organization: "Example developer community",
    category: "Communities",
    description:
      "Look for a local developer group to exchange ideas, attend sessions, and find collaborators.",
    location: "Find a local chapter",
    url: "https://gdg.community.dev/",
    color: "blue",
  },
  {
    id: "opp-student",
    title: "Explore student learning programs",
    organization: "Example student pathway",
    category: "Student programs",
    description:
      "Browse student resources and learning programs. Eligibility and availability are set by each provider.",
    location: "Online",
    url: "https://www.google.com/about/careers/applications/students",
    color: "yellow",
  },
  {
    id: "opp-competitions",
    title: "Learn through a data challenge",
    organization: "Kaggle · Example competition pathway",
    category: "Competitions",
    description:
      "Explore Kaggle's official competition directory for practical data challenges. Check each competition's rules, eligibility, and current schedule; this is not a specific open listing.",
    location: "Online · Check individual competition rules",
    url: "https://www.kaggle.com/competitions",
    color: "peach",
  },
  {
    id: "opp-scholarships",
    title: "Explore support for your next chapter",
    organization: "National Scholarship Portal · Example directory pathway",
    category: "Scholarships",
    description:
      "Browse India's official National Scholarship Portal for scholarship schemes. Verify eligibility, required documents, and current application dates on the portal; no award or availability is implied.",
    location: "India · Scheme-specific eligibility",
    url: "https://scholarships.gov.in/",
    color: "green",
  },
];

const jobs: Job[] = [
  {
    id: "job-google-swe",
    title: "Software Engineering Intern",
    company: "Google",
    location: "India · Example location",
    type: "Internship",
    skills: ["Data structures", "Python", "Problem solving"],
    description:
      "An illustrative software engineering internship profile: practice writing clean code, solving problems, and collaborating on a team. This is not a posted Google vacancy.",
    url: "https://www.google.com/about/careers/applications/",
    initials: "G",
    color: "blue",
  },
  {
    id: "job-microsoft-swe",
    title: "Graduate Software Engineer",
    company: "Microsoft",
    location: "Hyderabad · Example location",
    type: "Entry level",
    skills: ["JavaScript", "React", "Git"],
    description:
      "An illustrative entry-level engineering role: build features, review code, and learn from an engineering team. This is not a posted Microsoft vacancy.",
    url: "https://careers.microsoft.com/",
    initials: "M",
    color: "purple",
  },
  {
    id: "job-google-ux",
    title: "UX Design Intern",
    company: "Google",
    location: "India · Example location",
    type: "Internship",
    skills: ["Figma", "User research", "Prototyping"],
    description:
      "An illustrative design internship profile: explore user needs, turn ideas into prototypes, and communicate design decisions. This is not a posted Google vacancy.",
    url: "https://www.google.com/about/careers/applications/",
    initials: "G",
    color: "peach",
  },
  {
    id: "job-microsoft-data",
    title: "Data & Analytics Intern",
    company: "Microsoft",
    location: "India · Example location",
    type: "Internship",
    skills: ["Python", "SQL", "Data analysis"],
    description:
      "An illustrative analytics internship profile: explore data, ask useful questions, and explain findings clearly. This is not a posted Microsoft vacancy.",
    url: "https://careers.microsoft.com/",
    initials: "M",
    color: "green",
  },
];

function toggleItem(items: string[], id: string) {
  return items.includes(id)
    ? items.filter(item => item !== id)
    : [...items, id];
}
function commaList(value: string) {
  return [
    ...new Set(
      value
        .split(",")
        .map(item => item.trim())
        .filter(Boolean)
    ),
  ];
}
function safeUrl(value: string) {
  try {
    const url = new URL(value);
    if (
      !["http:", "https:"].includes(url.protocol) ||
      url.username ||
      url.password
    )
      return "";
    return url.href;
  } catch {
    return "";
  }
}
function Intro({
  eyebrow,
  title,
  children,
  action,
}: {
  eyebrow: string;
  title: string;
  children: ReactNode;
  action?: ReactNode;
}) {
  return (
    <header className="page-intro cv-intro">
      <div>
        <span className="eyebrow cv-eyebrow">{eyebrow}</span>
        <h1>{title}</h1>
        <p>{children}</p>
      </div>
      {action}
    </header>
  );
}
function Empty({
  icon,
  title,
  children,
  action,
}: {
  icon: ReactNode;
  title: string;
  children: ReactNode;
  action?: ReactNode;
}) {
  return (
    <div className="panel cv-empty">
      <span className="cv-empty-icon">{icon}</span>
      <h2>{title}</h2>
      <p>{children}</p>
      {action}
    </div>
  );
}
function Modal({
  title,
  children,
  onClose,
}: {
  title: string;
  children: ReactNode;
  onClose: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  useEffect(() => {
    const dialog = ref.current;
    dialog?.showModal();
    return () => {
      if (dialog?.open) dialog.close();
    };
  }, []);
  return (
    <dialog
      ref={ref}
      className="cv-modal"
      aria-labelledby={titleId}
      onCancel={onClose}
      onClick={event => {
        if (event.target === event.currentTarget) {
          const rect = event.currentTarget.getBoundingClientRect();
          if (
            event.clientX < rect.left ||
            event.clientX > rect.right ||
            event.clientY < rect.top ||
            event.clientY > rect.bottom
          )
            onClose();
        }
      }}
    >
      <div className="cv-modal-head">
        <h2 id={titleId}>{title}</h2>
        <button
          type="button"
          className="cv-icon-button"
          aria-label="Close dialog"
          onClick={onClose}
        >
          <X size={20} />
        </button>
      </div>
      {children}
    </dialog>
  );
}
function SaveButton({
  id,
  saved,
  onToggle,
}: {
  id: string;
  saved: string[];
  onToggle: (id: string) => void;
}) {
  const active = saved.includes(id);
  return (
    <button
      type="button"
      className={`cv-icon-button ${active ? "cv-is-saved" : ""}`}
      aria-label={active ? "Remove bookmark" : "Save bookmark"}
      aria-pressed={active}
      onClick={() => onToggle(id)}
    >
      <Bookmark size={19} fill={active ? "currentColor" : "none"} />
    </button>
  );
}

function Discover({ state, update, navigate }: ViewProps) {
  const [step, setStep] = useState(0);
  const [interests, setInterests] = useState(state.interests);
  const [strengths, setStrengths] = useState<string[]>([]);
  const [style, setStyle] = useState("");
  const [goal, setGoal] = useState("");
  const [complete, setComplete] = useState(false);
  const interestOptions = [
    "Building technology",
    "Design & creativity",
    "Data & patterns",
    "Helping people",
    "Business & ideas",
    "Science & research",
    "Writing & storytelling",
    "Solving problems",
  ];
  const strengthOptions = [
    "Analytical thinking",
    "Creative thinking",
    "Communication",
    "Attention to detail",
    "Teamwork",
    "Taking initiative",
  ];
  const suggestions = useMemo(() => {
    const options = [];
    if (
      interests.includes("Design & creativity") ||
      strengths.includes("Creative thinking")
    )
      options.push({
        title: "Product Designer",
        text: "Turn empathy and creative thinking into useful digital experiences.",
      });
    if (
      interests.includes("Data & patterns") ||
      interests.includes("Science & research")
    )
      options.push({
        title: "Data Analyst",
        text: "Find the story in data and turn questions into clear insights.",
      });
    if (
      interests.includes("Business & ideas") ||
      interests.includes("Helping people")
    )
      options.push({
        title: "Product Manager",
        text: "Connect people, problems, and ideas to help a team build the right thing.",
      });
    options.push({
      title: "Software Engineer",
      text: "Build thoughtful tools and turn real-world problems into working software.",
    });
    options.push({
      title: "Data Analyst",
      text: "Explore patterns, ask better questions, and make data useful.",
    });
    options.push({
      title: "Product Designer",
      text: "Create interfaces that make everyday tasks simpler and more human.",
    });
    return options
      .filter(
        (item, index, all) =>
          all.findIndex(other => other.title === item.title) === index
      )
      .slice(0, 3);
  }, [interests, strengths]);
  function finish() {
    if (!goal) return;
    update({
      interests,
      discoveryComplete: true,
      profile: { ...state.profile, goal },
      completedMilestones: [
        ...new Set([...state.completedMilestones, "discover"]),
      ],
    });
    setComplete(true);
    toast.success("Your direction is saved. Let's make it happen.");
  }
  if (complete)
    return (
      <div className="cv-view">
        <Intro
          eyebrow="Discover yourself"
          title="A direction to make your own."
        >
          This is a starting point, not a label. You can always change your
          path.
        </Intro>
        <section className="panel cv-discovery-success">
          <div className="cv-success-symbol">
            <Check size={32} />
          </div>
          <span className="eyebrow">YOUR NEXT CHAPTER</span>
          <h2>{goal}</h2>
          <p>
            You bring {interests.slice(0, 2).join(" and ").toLowerCase()} to the
            table. Your roadmap is ready for the next small step.
          </p>
          <div className="cv-actions">
            <button className="btn primary" onClick={() => navigate("roadmap")}>
              Explore my roadmap <ArrowRight size={17} />
            </button>
            <button
              className="btn secondary"
              onClick={() => {
                setComplete(false);
                setStep(0);
              }}
            >
              Revisit my choices
            </button>
          </div>
        </section>
      </div>
    );
  return (
    <div className="cv-view">
      <Intro
        eyebrow="Discover yourself"
        title="Your next chapter starts with you."
      >
        A few thoughtful questions. A little more clarity about what comes next.
      </Intro>
      <div className="cv-discovery-layout">
        <section className="panel cv-discovery">
          <div className="cv-step-track" aria-label={`Step ${step + 1} of 3`}>
            {["Your interests", "Your strengths", "Your direction"].map(
              (label, index) => (
                <div
                  key={label}
                  className={index <= step ? "cv-step cv-active" : "cv-step"}
                >
                  <span>{index < step ? <Check size={14} /> : index + 1}</span>
                  <small>{label}</small>
                </div>
              )
            )}
          </div>
          <div className="cv-discovery-content">
            <span className="eyebrow">STEP 0{step + 1} / 03</span>
            <h2>
              {
                [
                  "What pulls you in?",
                  "How do you do your best work?",
                  "A few paths worth exploring.",
                ][step]
              }
            </h2>
            <p className="cv-subtext">
              {
                [
                  "Pick the things you enjoy, even if you're just a little curious. Choose at least one.",
                  "Choose at least one strength and a learning style. There are no right answers.",
                  "Based on your selections, here are a few starting points. Choose a direction to try.",
                ][step]
              }
            </p>
            {step === 0 && (
              <div className="cv-choice-grid">
                {interestOptions.map((item, index) => (
                  <button
                    type="button"
                    key={item}
                    className={`cv-choice ${interests.includes(item) ? "cv-selected" : ""}`}
                    aria-pressed={interests.includes(item)}
                    onClick={() => setInterests(toggleItem(interests, item))}
                  >
                    <span className="cv-choice-number">0{index + 1}</span>
                    {item}
                    <span className="cv-choice-check">
                      {interests.includes(item) ? (
                        <Check size={15} />
                      ) : (
                        <Plus size={15} />
                      )}
                    </span>
                  </button>
                ))}
              </div>
            )}
            {step === 1 && (
              <div className="cv-strengths">
                <h3>What comes naturally to you?</h3>
                <div className="cv-chips">
                  {strengthOptions.map(item => (
                    <button
                      type="button"
                      key={item}
                      aria-pressed={strengths.includes(item)}
                      className={`cv-filter ${strengths.includes(item) ? "cv-selected" : ""}`}
                      onClick={() => setStrengths(toggleItem(strengths, item))}
                    >
                      {strengths.includes(item) && <Check size={14} />}
                      {item}
                    </button>
                  ))}
                </div>
                <h3>How do you like to learn?</h3>
                <div className="cv-style-grid">
                  {[
                    "Build as I go",
                    "Understand, then practice",
                    "Learn with others",
                  ].map(item => (
                    <button
                      type="button"
                      key={item}
                      className={`cv-style ${style === item ? "cv-selected" : ""}`}
                      aria-pressed={style === item}
                      onClick={() => setStyle(item)}
                    >
                      {item}
                      {style === item && <Check size={16} />}
                    </button>
                  ))}
                </div>
              </div>
            )}
            {step === 2 && (
              <div className="cv-goals">
                {suggestions.map((item, index) => (
                  <button
                    type="button"
                    key={item.title}
                    className={`cv-goal ${goal === item.title ? "cv-selected" : ""}`}
                    aria-pressed={goal === item.title}
                    onClick={() => setGoal(item.title)}
                  >
                    <span className="cv-goal-icon">
                      <Target size={21} />
                    </span>
                    <span>
                      <small>
                        {index === 0
                          ? "A PATH TO EXPLORE"
                          : "ANOTHER POSSIBILITY"}
                      </small>
                      <strong>{item.title}</strong>
                      <span>{item.text}</span>
                    </span>
                    <span className="cv-radio">
                      {goal === item.title && <span />}
                    </span>
                  </button>
                ))}
                <p className="cv-fine-print">
                  Suggestions use your selected interests and strengths, not a
                  formal career assessment.
                </p>
              </div>
            )}
          </div>
          <div className="cv-discovery-footer">
            <button
              type="button"
              className="cv-text-button"
              disabled={step === 0}
              onClick={() => setStep(step - 1)}
            >
              <ArrowLeft size={16} /> Back
            </button>
            <button
              type="button"
              className="btn primary"
              disabled={
                step === 0
                  ? !interests.length
                  : step === 1
                    ? !strengths.length || !style
                    : !goal
              }
              onClick={() => (step < 2 ? setStep(step + 1) : finish())}
            >
              {step === 2 ? "Save my direction" : "Continue"}
              <ArrowRight size={16} />
            </button>
          </div>
        </section>
        <aside className="cv-discovery-aside">
          <span className="cv-aside-icon">
            <Compass size={26} strokeWidth={1.5} />
          </span>
          <h3>
            Clarity comes
            <br />
            from exploring.
          </h3>
          <p>
            You don't need to have it all figured out. Start with what sparks
            your curiosity.
          </p>
          <div className="cv-aside-note">
            <span className="cv-mini-line" />
            <p>
              Your path can evolve.
              <br />
              That's part of the process.
            </p>
          </div>
          {state.discoveryComplete && (
            <div className="cv-discovery-previous">
              <CheckCheck size={17} />
              <span>
                Current direction
                <br />
                <strong>{state.profile.goal}</strong>
              </span>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}

function Roadmap({ state, update, navigate }: ViewProps) {
  const milestones = getMilestones(state.profile.goal);
  const count = milestones.filter(item =>
    state.completedMilestones.includes(item.id)
  ).length;
  return (
    <div className="cv-view">
      <Intro eyebrow="Your roadmap" title="Big dreams. Small, doable steps.">
        A path toward {state.profile.goal || "your next chapter"}. Move at your
        own pace.
      </Intro>
      <section className="panel cv-roadmap-summary">
        <div className="cv-summary-icon">
          <Route size={25} />
        </div>
        <div>
          <span className="eyebrow">YOUR JOURNEY</span>
          <h2>
            {count === milestones.length
              ? "Look how far you've come."
              : "Every step is a step forward."}
          </h2>
          <p>
            {count} of {milestones.length} milestones complete
          </p>
        </div>
        <div className="cv-progress-wrap">
          <strong>
            {Math.round((count / milestones.length) * 100)}
            <small>%</small>
          </strong>
          <progress
            max={milestones.length}
            value={count}
            aria-label="Roadmap progress"
          />
        </div>
      </section>
      <div className="cv-roadmap-list">
        {milestones.map((item, index) => {
          const done = state.completedMilestones.includes(item.id);
          return (
            <article
              className={`panel cv-milestone ${done ? "cv-milestone-done" : ""}`}
              key={item.id}
            >
              <label className="cv-milestone-check">
                <input
                  type="checkbox"
                  checked={done}
                  aria-label={`Mark ${item.title} ${done ? "incomplete" : "complete"}`}
                  onChange={() =>
                    update({
                      completedMilestones: toggleItem(
                        state.completedMilestones,
                        item.id
                      ),
                    })
                  }
                />
                <span>
                  {done ? (
                    <Check size={19} />
                  ) : (
                    String(index + 1).padStart(2, "0")
                  )}
                </span>
              </label>
              <div className="cv-milestone-copy">
                <div className="cv-meta">
                  <span className="eyebrow">{item.category}</span>
                  <span>
                    <Clock3 size={12} />
                    {item.duration}
                  </span>
                  {done && (
                    <span className="cv-completed-label">Completed</span>
                  )}
                </div>
                <h2>{item.title}</h2>
                <p>{item.description}</p>
              </div>
              <button
                className="cv-icon-button cv-milestone-link"
                aria-label={`Open ${item.title}`}
                onClick={() => navigate(item.module)}
              >
                <ArrowUpRight size={21} />
              </button>
            </article>
          );
        })}
      </div>
      <p className="cv-footnote">
        <ShieldCheck size={15} />
        Your roadmap is flexible. Check off milestones when they feel complete
        to you.
      </p>
    </div>
  );
}

function Learn({ state, update, navigate }: ViewProps) {
  const resources = resourcesForGoal(state.profile.goal);
  const [filter, setFilter] = useState("All resources");
  const doneCount = resources.filter(item =>
    state.completedCourses.includes(item.id)
  ).length;
  const shown = resources.filter(
    item =>
      filter === "All resources" ||
      (filter === "Completed"
        ? state.completedCourses.includes(item.id)
        : !state.completedCourses.includes(item.id))
  );
  return (
    <div className="cv-view">
      <Intro
        eyebrow="Learn & upskill"
        title="A little learning. A lot of possibility."
      >
        Build a strong foundation with practical, self-paced resources.
      </Intro>
      <section className="cv-learning-banner">
        <div>
          <span className="eyebrow">
            YOUR LEARNING PATH · {state.profile.goal || "Software Engineer"}
          </span>
          <h2>Start curious. Stay consistent.</h2>
          <p>
            Official guides and practical learning resources. No rush, no
            finish-line pressure.
          </p>
        </div>
        <div className="cv-learning-count">
          <strong>
            {doneCount}
            <span> / {resources.length}</span>
          </strong>
          <span>resources completed</span>
        </div>
      </section>
      <div className="cv-toolbar">
        <div className="cv-chips">
          {["All resources", "To learn", "Completed"].map(item => (
            <button
              key={item}
              className={`cv-filter ${filter === item ? "cv-filter-active" : ""}`}
              aria-pressed={filter === item}
              onClick={() => setFilter(item)}
            >
              {item}
            </button>
          ))}
        </div>
        <span className="cv-result-count">{shown.length} resources</span>
      </div>
      {shown.length ? (
        <div className="cv-resource-grid">
          {shown.map(item => {
            const done = state.completedCourses.includes(item.id);
            const Icon = item.icon;
            return (
              <article className="panel cv-resource" key={item.id}>
                <div className="cv-card-top">
                  <span className={`cv-tile cv-${item.color}`}>
                    <Icon size={24} strokeWidth={1.7} />
                  </span>
                  <span className="tag">{item.category}</span>
                </div>
                <span className="cv-provider">{item.provider}</span>
                <h2>{item.title}</h2>
                <p>{item.description}</p>
                <div className="cv-resource-footer">
                  <a
                    className="cv-text-link"
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Open resource <ArrowUpRight size={16} />
                  </a>
                  <button
                    className={`cv-complete-button ${done ? "cv-done" : ""}`}
                    aria-pressed={done}
                    onClick={() => {
                      update({
                        completedCourses: toggleItem(
                          state.completedCourses,
                          item.id
                        ),
                      });
                      toast.success(
                        done
                          ? "Resource marked as to learn"
                          : "One more step forward. Nice work!"
                      );
                    }}
                  >
                    {done ? <CheckCheck size={16} /> : <Check size={16} />}
                    {done ? "Completed" : "Mark complete"}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <Empty
          icon={<BookOpen size={28} />}
          title={
            filter === "Completed"
              ? "Your next learning win starts here."
              : "All caught up."
          }
          action={
            <button
              className="btn secondary"
              onClick={() => setFilter("All resources")}
            >
              View all resources
            </button>
          }
        >
          {filter === "Completed"
            ? "Open a resource and mark it complete when you're ready."
            : "Revisit any resource whenever you need a refresher."}
        </Empty>
      )}
      <div className="panel cv-bottom-prompt">
        <div>
          <h3>Make what you learn stick.</h3>
          <p>A small project can turn a new skill into something real.</p>
        </div>
        <button className="btn secondary" onClick={() => navigate("build")}>
          Build something <ArrowRight size={16} />
        </button>
      </div>
    </div>
  );
}

const blankProject = { title: "", description: "", url: "", tags: "" };
function Build({ state, update }: ViewProps) {
  const [editing, setEditing] = useState<string | null>(null);
  const [form, setForm] = useState(blankProject);
  const [error, setError] = useState("");
  function open(project?: Project) {
    setEditing(project?.id ?? "new");
    setForm(
      project ? { ...project, tags: project.tags.join(", ") } : blankProject
    );
    setError("");
  }
  function save(event: FormEvent) {
    event.preventDefault();
    if (!form.title.trim() || !form.description.trim()) {
      setError("Add a project title and a short description.");
      return;
    }
    const projectUrl = form.url.trim() ? safeUrl(form.url.trim()) : "";
    if (form.url.trim() && !projectUrl) {
      setError(
        "Use a complete http:// or https:// URL, or leave the link empty."
      );
      return;
    }
    if (
      form.title.trim().length > 150 ||
      form.description.trim().length > 2000
    ) {
      setError(
        "Keep the title within 150 characters and description within 2,000."
      );
      return;
    }
    if (form.url.trim().length > 1000 || projectUrl.length > 1000) {
      setError("Keep the complete project URL within 1,000 characters.");
      return;
    }
    const tags = commaList(form.tags);
    if (tags.length > 20 || tags.some(tag => tag.length > 80)) {
      setError(
        "Add up to 20 skills or tools, with at most 80 characters each."
      );
      return;
    }
    if (editing === "new" && state.projects.length >= 50) {
      setError(
        "Your showcase supports up to 50 projects. Edit or remove one first."
      );
      return;
    }
    const project: Project = {
      id:
        editing === "new"
          ? (globalThis.crypto?.randomUUID?.() ?? `project-${Date.now()}`)
          : editing!,
      title: form.title.trim(),
      description: form.description.trim(),
      url: projectUrl,
      tags,
    };
    update({
      projects:
        editing === "new"
          ? [...state.projects, project]
          : state.projects.map(item => (item.id === editing ? project : item)),
    });
    setEditing(null);
    toast.success(
      editing === "new" ? "Project added to your showcase" : "Project updated"
    );
  }
  function remove(project: Project) {
    if (
      window.confirm(
        `Remove “${project.title}” from your showcase? This cannot be undone.`
      )
    ) {
      update({
        projects: state.projects.filter(item => item.id !== project.id),
      });
      toast.success("Project removed");
    }
  }
  return (
    <div className="cv-view">
      <Intro
        eyebrow="Build & showcase"
        title="Less someday. More something real."
        action={
          <button className="btn primary" onClick={() => open()}>
            <Plus size={17} />
            Add a project
          </button>
        }
      >
        Give your ideas a home. Show what you can do, one project at a time.
      </Intro>
      <div className="section-heading cv-section-heading">
        <h2>
          Your projects{" "}
          <span className="cv-count-pill">{state.projects.length}</span>
        </h2>
        <span className="cv-subtle">Progress worth showing.</span>
      </div>
      {state.projects.length ? (
        <div className="cv-project-grid">
          {state.projects.map((project, index) => (
            <article className="panel cv-project" key={project.id}>
              <div className={`cv-project-art cv-art-${index % 3}`}>
                <Code2 size={42} strokeWidth={1.2} />
                <span>PROJECT {String(index + 1).padStart(2, "0")}</span>
                <div className="cv-project-actions">
                  <button
                    className="cv-icon-button"
                    aria-label={`Edit ${project.title}`}
                    onClick={() => open(project)}
                  >
                    <Pencil size={16} />
                  </button>
                  <button
                    className="cv-icon-button"
                    aria-label={`Delete ${project.title}`}
                    onClick={() => remove(project)}
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
              <div className="cv-project-copy">
                <h2>{project.title}</h2>
                <p>{project.description}</p>
                <div className="cv-chips">
                  {project.tags.map(tag => (
                    <span className="tag" key={tag}>
                      {tag}
                    </span>
                  ))}
                </div>
                {safeUrl(project.url) && (
                  <a
                    className="cv-text-link"
                    href={safeUrl(project.url)}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    View project <ArrowUpRight size={16} />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      ) : (
        <Empty
          icon={<FolderOpen size={30} />}
          title="Your first project belongs here."
          action={
            <button className="btn primary" onClick={() => open()}>
              <Plus size={16} />
              Add your first project
            </button>
          }
        >
          A class assignment, a weekend experiment, a solution for a friend. It
          all counts.
        </Empty>
      )}
      <section className="cv-build-ideas">
        <span className="eyebrow">NEED A STARTING POINT?</span>
        <h2>Small ideas. Real potential.</h2>
        <div className="cv-idea-grid">
          {[
            {
              title: "Campus resource finder",
              text: "Help students find useful places, clubs, or study material.",
            },
            {
              title: "Personal expense tracker",
              text: "Turn everyday spending into clear, useful insights.",
            },
            {
              title: "Your portfolio website",
              text: "Tell your story through a clean, personal corner of the web.",
            },
          ].map(item => (
            <button
              className="cv-idea"
              key={item.title}
              onClick={() => {
                open();
                setForm({
                  ...blankProject,
                  title: item.title,
                  description: item.text,
                });
              }}
            >
              <Lightbulb size={19} />
              <strong>{item.title}</strong>
              <p>{item.text}</p>
              <span>
                Start this idea <ArrowUpRight size={15} />
              </span>
            </button>
          ))}
        </div>
      </section>
      {editing !== null && (
        <Modal
          title={editing === "new" ? "Add a project" : "Edit your project"}
          onClose={() => setEditing(null)}
        >
          <form className="cv-form" onSubmit={save}>
            <p className="cv-subtext">
              Tell the story behind what you built. Fields marked * are
              required.
            </p>
            <label className="field">
              Project title *
              <input
                autoFocus
                required
                maxLength={150}
                placeholder="Something you're proud of"
                value={form.title}
                onChange={e => setForm({ ...form, title: e.target.value })}
              />
            </label>
            <label className="field">
              Description *
              <textarea
                required
                rows={4}
                maxLength={2000}
                placeholder="What did you build? What problem does it solve?"
                value={form.description}
                onChange={e =>
                  setForm({ ...form, description: e.target.value })
                }
              />
            </label>
            <label className="field">
              Project or repository link
              <input
                inputMode="url"
                maxLength={1000}
                placeholder="https://github.com/you/project"
                value={form.url}
                onChange={e => {
                  setForm({ ...form, url: e.target.value });
                  setError("");
                }}
              />
              <small>Optional. Use a complete http:// or https:// link.</small>
            </label>
            <label className="field">
              Skills & tools
              <input
                placeholder="React, TypeScript, Figma"
                value={form.tags}
                onChange={e => setForm({ ...form, tags: e.target.value })}
              />
              <small>
                Separate with commas. Up to 20 entries, 80 characters each.
              </small>
            </label>
            {error && (
              <p className="cv-error" role="alert">
                {error}
              </p>
            )}
            <div className="cv-form-actions">
              <button
                type="button"
                className="btn secondary"
                onClick={() => setEditing(null)}
              >
                Cancel
              </button>
              <button className="btn primary" type="submit">
                <Check size={16} />
                Save project
              </button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
}

function Opportunities({ state, update }: ViewProps) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All opportunities");
  const [eventOpen, setEventOpen] = useState(false);
  const shown = opportunities.filter(
    item =>
      (category === "All opportunities" || category === item.category) &&
      `${item.title} ${item.organization} ${item.category} ${item.description}`
        .toLowerCase()
        .includes(query.trim().toLowerCase())
  );
  function save(id: string) {
    update({ savedOpportunities: toggleItem(state.savedOpportunities, id) });
  }
  return (
    <div className="cv-view">
      <Intro
        eyebrow="Opportunities"
        title="Good things happen when you show up."
      >
        Find communities, challenges, and experiences that help you grow.
      </Intro>
      <section className="cv-event-banner">
        <div className="cv-event-date">
          <strong>04</strong>
          <span>DEC 2026</span>
        </div>
        <div>
          <span className="eyebrow">
            CAMPUS SPOTLIGHT · USER-SUPPLIED EVENT
          </span>
          <h2>A new chapter, together.</h2>
          <p>ACE Engineering College · Hyderabad</p>
        </div>
        <button className="btn secondary" onClick={() => setEventOpen(true)}>
          Event details <ArrowUpRight size={16} />
        </button>
      </section>
      <div className="cv-disclosure">
        <Lightbulb size={17} />
        <p>
          <strong>A little inspiration, not a live feed.</strong> The cards
          below are examples of pathways to explore, not verified or currently
          open opportunities. Links open general discovery pages.
        </p>
      </div>
      <div className="cv-toolbar">
        <label className="cv-search">
          <Search size={18} />
          <input
            aria-label="Search opportunities"
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Search opportunities…"
          />
          {query && (
            <button
              aria-label="Clear opportunity search"
              onClick={() => setQuery("")}
            >
              <X size={15} />
            </button>
          )}
        </label>
        <label className="cv-select">
          <span className="cv-sr-only">Filter by category</span>
          <select value={category} onChange={e => setCategory(e.target.value)}>
            {[
              "All opportunities",
              "Hackathons",
              "Open source",
              "Communities",
              "Student programs",
              "Competitions",
              "Scholarships",
            ].map(item => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </label>
      </div>
      <div className="cv-results-heading">
        <h2>Explore a little further</h2>
        <span>{shown.length} examples</span>
      </div>
      {shown.length ? (
        <div className="cv-opportunity-grid">
          {shown.map(item => (
            <OpportunityCard
              key={item.id}
              item={item}
              saved={state.savedOpportunities}
              onToggle={save}
            />
          ))}
        </div>
      ) : (
        <Empty
          icon={<Search size={28} />}
          title="No examples match just yet."
          action={
            <button
              className="btn secondary"
              onClick={() => {
                setQuery("");
                setCategory("All opportunities");
              }}
            >
              Clear filters
            </button>
          }
        >
          Try a different search or explore another category.
        </Empty>
      )}
      {eventOpen && (
        <Modal title="Campus spotlight" onClose={() => setEventOpen(false)}>
          <div className="cv-event-detail">
            <span className="cv-tile cv-green">
              <GraduationCap size={27} />
            </span>
            <h3>A new chapter, together.</h3>
            <p>
              <strong>4 December 2026</strong>
            </p>
            <p>
              <MapPin size={16} />
              ACE Engineering College, Hyderabad
            </p>
            <div className="cv-disclosure">
              <p>
                This date and location were supplied for this workspace. A
                session time, organizer, agenda, and registration link have not
                been provided or verified. Confirm details with your college
                before making plans.
              </p>
            </div>
            <button className="btn primary" onClick={() => setEventOpen(false)}>
              Got it <Check size={16} />
            </button>
          </div>
        </Modal>
      )}
    </div>
  );
}
function OpportunityCard({
  item,
  saved,
  onToggle,
}: {
  item: Opportunity;
  saved: string[];
  onToggle: (id: string) => void;
}) {
  return (
    <article className="panel cv-opportunity">
      <div className="cv-card-top">
        <span className={`cv-tile cv-${item.color}`}>
          <Trophy size={23} strokeWidth={1.6} />
        </span>
        <SaveButton id={item.id} saved={saved} onToggle={onToggle} />
      </div>
      <div className="cv-card-labels">
        <span className="tag">{item.category}</span>
        <span className="cv-example">Example</span>
      </div>
      <h2>{item.title}</h2>
      <span className="cv-provider">{item.organization}</span>
      <p>{item.description}</p>
      <span className="cv-location">
        <MapPin size={14} />
        {item.location}
      </span>
      <a
        className="cv-text-link"
        href={item.url}
        target="_blank"
        rel="noopener noreferrer"
      >
        Explore the directory <ArrowUpRight size={16} />
      </a>
    </article>
  );
}

function Identity({ state, update, navigate }: ViewProps) {
  const [draft, setDraft] = useState<Profile>({ ...state.profile });
  const [skills, setSkills] = useState(state.profile.skills.join(", "));
  const [achievements, setAchievements] = useState(
    (state.profile.achievements ?? []).join("\n")
  );
  const [dirty, setDirty] = useState(false);
  function change(
    key: keyof Omit<Profile, "skills" | "achievements">,
    value: string
  ) {
    setDraft({ ...draft, [key]: value });
    setDirty(true);
  }
  const previewSkills = commaList(skills);
  const previewAchievements = achievements
    .split(/\r?\n/)
    .map(item => item.trim())
    .filter(Boolean);
  function save(event: FormEvent) {
    event.preventDefault();
    if (!draft.name.trim() || !draft.headline.trim() || !draft.goal.trim()) {
      toast.error(
        "Add your name, professional headline, and career direction."
      );
      return;
    }
    if (
      draft.name.trim().length > 100 ||
      draft.headline.trim().length > 200 ||
      draft.college.length > 200 ||
      draft.year.length > 100 ||
      draft.goal.trim().length > 120 ||
      draft.bio.length > 2000
    ) {
      toast.error("Keep each profile field within its character limit.");
      return;
    }
    if (
      previewSkills.length > 40 ||
      previewSkills.some(skill => skill.length > 80)
    ) {
      toast.error("Add up to 40 skills, with at most 80 characters each.");
      return;
    }
    if (
      previewAchievements.length > 30 ||
      previewAchievements.some(item => item.length > 200)
    ) {
      toast.error(
        "Add up to 30 achievements, with at most 200 characters each."
      );
      return;
    }
    const profile = {
      ...draft,
      name: draft.name.trim(),
      headline: draft.headline.trim(),
      goal: draft.goal.trim(),
      skills: previewSkills,
      achievements: previewAchievements,
    };
    update({
      profile,
      completedMilestones: [
        ...new Set([...state.completedMilestones, "identity"]),
      ],
    });
    setDraft(profile);
    setDirty(false);
    toast.success("Your professional identity is saved");
  }
  return (
    <div className="cv-view">
      <Intro
        eyebrow="Professional identity"
        title="Your story. Told with confidence."
      >
        Bring together who you are, what you're learning, and what you're
        building.
      </Intro>
      <div className="cv-identity-layout">
        <section className="panel cv-identity-editor">
          <div className="section-heading">
            <h2>The person behind the potential</h2>
            <Pencil size={17} />
          </div>
          <p className="cv-fine-print">
            Starting details are examples. Make this profile yours.
          </p>
          <form className="cv-form" onSubmit={save}>
            <div className="cv-form-row">
              <label className="field">
                Your name *
                <input
                  required
                  maxLength={100}
                  value={draft.name}
                  onChange={e => change("name", e.target.value)}
                />
              </label>
              <label className="field">
                Career direction *
                <input
                  required
                  maxLength={120}
                  value={draft.goal}
                  onChange={e => change("goal", e.target.value)}
                  placeholder="e.g. Software Engineer"
                />
              </label>
            </div>
            <label className="field">
              Professional headline *
              <input
                required
                maxLength={200}
                value={draft.headline}
                onChange={e => change("headline", e.target.value)}
                placeholder="What would you like people to know first?"
              />
            </label>
            <label className="field">
              College / institution
              <input
                maxLength={200}
                value={draft.college}
                onChange={e => change("college", e.target.value)}
              />
            </label>
            <label className="field">
              Year & field of study
              <input
                maxLength={100}
                value={draft.year}
                onChange={e => change("year", e.target.value)}
                placeholder="3rd year · Computer Science"
              />
            </label>
            <label className="field">
              A little about you
              <textarea
                rows={4}
                maxLength={2000}
                value={draft.bio}
                onChange={e => change("bio", e.target.value)}
                placeholder="Your interests, your approach, what you're working toward…"
              />
            </label>
            <label className="field">
              Skills
              <input
                value={skills}
                onChange={e => {
                  setSkills(e.target.value);
                  setDirty(true);
                }}
                placeholder="JavaScript, Communication, Python"
              />
              <small>
                Separate with commas. Up to 40 skills, 80 characters each. Keep
                it honest; growing skills count too.
              </small>
            </label>
            <label className="field">
              Achievements
              <textarea
                rows={4}
                value={achievements}
                onChange={e => {
                  setAchievements(e.target.value);
                  setDirty(true);
                }}
                placeholder="Add your own achievements, one per line"
              />
              <small>
                Optional. One achievement per line; up to 30 entries, 200
                characters each. Only include things you have actually done.
              </small>
            </label>
            <div className="cv-editor-save">
              <span>
                {dirty
                  ? "Unsaved changes · preview updated"
                  : "Preview reflects your profile"}
              </span>
              <button type="submit" className="btn primary">
                <Check size={16} />
                Save profile
              </button>
            </div>
          </form>
        </section>
        <aside className="cv-preview-column">
          <div className="cv-preview-label">
            <Monitor size={15} />
            <span className="eyebrow">LIVE PREVIEW · NOT A PUBLIC PAGE</span>
          </div>
          <section className="panel cv-profile-preview">
            <div className="cv-profile-cover">
              <span>OPEN TO POSSIBILITIES</span>
              <ArrowUpRight size={26} />
            </div>
            <div className="cv-profile-body">
              <div className="cv-profile-avatar">
                {draft.name
                  .trim()
                  .split(/\s+/)
                  .map(word => word[0])
                  .slice(0, 2)
                  .join("")
                  .toUpperCase() || <UserRound size={24} />}
              </div>
              <h2>{draft.name || "Your name"}</h2>
              <p className="cv-profile-headline">
                {draft.headline || "Your professional headline"}
              </p>
              {draft.college && (
                <p className="cv-profile-college">
                  <GraduationCap size={14} />
                  {draft.college}
                </p>
              )}
              {draft.year && <p className="cv-profile-year">{draft.year}</p>}
              {draft.goal && (
                <span className="cv-direction">
                  <Target size={13} />
                  Working toward {draft.goal}
                </span>
              )}
              {draft.bio && (
                <div className="cv-profile-section">
                  <h3>A little about me</h3>
                  <p>{draft.bio}</p>
                </div>
              )}
              <div className="cv-profile-section">
                <h3>Skills I'm bringing</h3>
                <div className="cv-chips">
                  {previewSkills.length ? (
                    previewSkills.map(skill => (
                      <span className="tag" key={skill}>
                        {skill}
                      </span>
                    ))
                  ) : (
                    <p>Add your skills to see them here.</p>
                  )}
                </div>
              </div>
              <div className="cv-profile-section">
                <h3>Achievements</h3>
                {previewAchievements.length ? (
                  <ul className="cv-achievements">
                    {previewAchievements.map((achievement, index) => (
                      <li key={index}>{achievement}</li>
                    ))}
                  </ul>
                ) : (
                  <p>
                    Your own achievements will appear here when you add them.
                  </p>
                )}
              </div>
              <div className="cv-profile-section">
                <h3>
                  Things I've built <span>{state.projects.length}</span>
                </h3>
                {state.projects.length ? (
                  state.projects.map(project => (
                    <div className="cv-preview-project" key={project.id}>
                      <Code2 size={17} />
                      <div>
                        <strong>{project.title}</strong>
                        <p>{project.description}</p>
                        {safeUrl(project.url) && (
                          <a
                            href={safeUrl(project.url)}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            View project <ArrowUpRight size={13} />
                          </a>
                        )}
                      </div>
                    </div>
                  ))
                ) : (
                  <button
                    className="cv-text-button"
                    onClick={() => navigate("build")}
                  >
                    Add your first project <Plus size={14} />
                  </button>
                )}
              </div>
            </div>
          </section>
          <p className="cv-preview-note">
            <ShieldCheck size={14} />
            <span>
              Browser-specific cloud workspace: local cache plus cloud sync, not
              account or device sync. Clearing site data loses workspace access.
              Nothing is published. JSON export in Settings is a backup, not a
              restore feature.
            </span>
          </p>
        </aside>
      </div>
    </div>
  );
}

function Jobs({ state, update }: ViewProps) {
  const [query, setQuery] = useState("");
  const [type, setType] = useState("All roles");
  const [selected, setSelected] = useState<Job | null>(null);
  const shown = jobs.filter(
    item =>
      (type === "All roles" || type === item.type) &&
      `${item.title} ${item.company} ${item.location} ${item.skills.join(" ")}`
        .toLowerCase()
        .includes(query.trim().toLowerCase())
  );
  function save(id: string) {
    update({ savedOpportunities: toggleItem(state.savedOpportunities, id) });
  }
  return (
    <div className="cv-view">
      <Intro
        eyebrow="Internships & jobs"
        title="Your next beginning is out there."
      >
        Explore role examples, understand the skills, and take a thoughtful next
        step.
      </Intro>
      <div className="cv-disclosure">
        <BriefcaseBusiness size={18} />
        <p>
          <strong>Sample listings, not live vacancies.</strong> These
          illustrative roles are not verified openings. Company, location, and
          skills show what a search might look like. Official links go to
          general career pages; check current roles and eligibility there.
        </p>
      </div>
      <div className="cv-toolbar">
        <label className="cv-search">
          <Search size={18} />
          <input
            aria-label="Search sample jobs"
            placeholder="Search by role, company, skill, or location…"
            value={query}
            onChange={e => setQuery(e.target.value)}
          />
          {query && (
            <button aria-label="Clear job search" onClick={() => setQuery("")}>
              <X size={15} />
            </button>
          )}
        </label>
        <label className="cv-select">
          <span className="cv-sr-only">Filter by role type</span>
          <select value={type} onChange={e => setType(e.target.value)}>
            {["All roles", "Internship", "Entry level"].map(item => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </label>
      </div>
      <div className="cv-results-heading">
        <h2>A world of possible next steps</h2>
        <span>{shown.length} sample roles</span>
      </div>
      {shown.length ? (
        <div className="cv-job-list">
          {shown.map(item => (
            <JobCard
              key={item.id}
              job={item}
              saved={state.savedOpportunities}
              onToggle={save}
              onDetails={() => setSelected(item)}
            />
          ))}
        </div>
      ) : (
        <Empty
          icon={<Search size={28} />}
          title="A different search might open a door."
          action={
            <button
              className="btn secondary"
              onClick={() => {
                setQuery("");
                setType("All roles");
              }}
            >
              Clear filters
            </button>
          }
        >
          No sample roles match those filters. Try a skill like React or Python.
        </Empty>
      )}
      <div className="panel cv-bottom-prompt">
        <div>
          <h3>A small reminder before you apply</h3>
          <p>
            Verify the role on the company's website. Never pay a fee to apply
            for a job.
          </p>
        </div>
        <ShieldCheck size={26} />
      </div>
      {selected && (
        <JobDetails
          job={selected}
          saved={state.savedOpportunities}
          onToggle={save}
          onClose={() => setSelected(null)}
        />
      )}
    </div>
  );
}
function JobCard({
  job,
  saved,
  onToggle,
  onDetails,
}: {
  job: Job;
  saved: string[];
  onToggle: (id: string) => void;
  onDetails: () => void;
}) {
  return (
    <article className="panel cv-job">
      <span className={`cv-company-icon cv-${job.color}`}>{job.initials}</span>
      <div className="cv-job-content">
        <div className="cv-card-labels">
          <span className="cv-provider">{job.company}</span>
          <span className="cv-example">Sample role</span>
        </div>
        <button className="cv-job-title" onClick={onDetails}>
          {job.title}
        </button>
        <div className="cv-job-meta">
          <span>
            <MapPin size={13} />
            {job.location}
          </span>
          <span>
            <BriefcaseBusiness size={13} />
            {job.type}
          </span>
        </div>
        <div className="cv-chips">
          {job.skills.map(skill => (
            <span className="tag" key={skill}>
              {skill}
            </span>
          ))}
        </div>
      </div>
      <div className="cv-job-actions">
        <SaveButton id={job.id} saved={saved} onToggle={onToggle} />
        <button className="btn secondary" onClick={onDetails}>
          View details <ArrowUpRight size={16} />
        </button>
      </div>
    </article>
  );
}
function JobDetails({
  job,
  saved,
  onToggle,
  onClose,
}: {
  job: Job;
  saved: string[];
  onToggle: (id: string) => void;
  onClose: () => void;
}) {
  return (
    <Modal title="Explore this role example" onClose={onClose}>
      <div className="cv-job-detail">
        <div className="cv-detail-heading">
          <span className={`cv-company-icon cv-${job.color}`}>
            {job.initials}
          </span>
          <div>
            <span className="cv-provider">{job.company} · Sample role</span>
            <h3>{job.title}</h3>
          </div>
          <SaveButton id={job.id} saved={saved} onToggle={onToggle} />
        </div>
        <div className="cv-job-meta">
          <span>
            <MapPin size={14} />
            {job.location}
          </span>
          <span>
            <BriefcaseBusiness size={14} />
            {job.type}
          </span>
        </div>
        <div className="cv-disclosure">
          <p>
            <strong>Example only — not a live or verified vacancy.</strong> No
            application deadline, compensation, or availability is implied.
          </p>
        </div>
        <h4>What this kind of work could involve</h4>
        <p>{job.description}</p>
        <h4>Skills worth exploring</h4>
        <div className="cv-chips">
          {job.skills.map(skill => (
            <span className="tag" key={skill}>
              {skill}
            </span>
          ))}
        </div>
        <p className="cv-subtext">
          The link below opens {job.company}'s general career page, not an
          application for this example. Search there for current openings and
          their actual requirements.
        </p>
        <a
          className="btn primary"
          href={job.url}
          target="_blank"
          rel="noopener noreferrer"
        >
          Visit {job.company} Careers <ExternalLink size={16} />
        </a>
      </div>
    </Modal>
  );
}

function Saved({ state, update, navigate }: ViewProps) {
  const [selected, setSelected] = useState<Job | null>(null);
  const savedOpps = opportunities.filter(item =>
    state.savedOpportunities.includes(item.id)
  );
  const savedJobs = jobs.filter(item =>
    state.savedOpportunities.includes(item.id)
  );
  const known = new Set([...opportunities, ...jobs].map(item => item.id));
  const unavailable = state.savedOpportunities.filter(id => !known.has(id));
  const total = savedOpps.length + savedJobs.length + unavailable.length;
  function save(id: string) {
    update({ savedOpportunities: toggleItem(state.savedOpportunities, id) });
  }
  return (
    <div className="cv-view">
      <Intro
        eyebrow="Your collection"
        title="Keep a little possibility for later."
      >
        Your bookmarked opportunities and role examples, together in one place.
      </Intro>
      {total === 0 ? (
        <Empty
          icon={<Bookmark size={30} />}
          title="Something will catch your eye."
          action={
            <button
              className="btn primary"
              onClick={() => navigate("opportunities")}
            >
              Explore opportunities <ArrowRight size={16} />
            </button>
          }
        >
          Tap the bookmark on an opportunity or sample job to keep it here.
        </Empty>
      ) : (
        <>
          <div className="cv-disclosure">
            <Bookmark size={17} />
            <p>
              Your bookmarks contain example pathways and sample roles, not
              verified openings. Check availability on the linked official
              sites.
            </p>
          </div>
          {savedOpps.length > 0 && (
            <section className="cv-saved-section">
              <div className="section-heading cv-section-heading">
                <h2>
                  Opportunity examples{" "}
                  <span className="cv-count-pill">{savedOpps.length}</span>
                </h2>
                <button
                  className="cv-text-button"
                  onClick={() => navigate("opportunities")}
                >
                  Explore more <ArrowRight size={15} />
                </button>
              </div>
              <div className="cv-opportunity-grid">
                {savedOpps.map(item => (
                  <OpportunityCard
                    key={item.id}
                    item={item}
                    saved={state.savedOpportunities}
                    onToggle={save}
                  />
                ))}
              </div>
            </section>
          )}
          {savedJobs.length > 0 && (
            <section className="cv-saved-section">
              <div className="section-heading cv-section-heading">
                <h2>
                  Sample roles{" "}
                  <span className="cv-count-pill">{savedJobs.length}</span>
                </h2>
                <button
                  className="cv-text-button"
                  onClick={() => navigate("jobs")}
                >
                  Explore more <ArrowRight size={15} />
                </button>
              </div>
              <div className="cv-job-list">
                {savedJobs.map(job => (
                  <JobCard
                    key={job.id}
                    job={job}
                    saved={state.savedOpportunities}
                    onToggle={save}
                    onDetails={() => setSelected(job)}
                  />
                ))}
              </div>
            </section>
          )}
          {unavailable.length > 0 && (
            <section className="panel cv-unavailable">
              <h2>Older bookmarks</h2>
              <p>These items aren't in the current example collection.</p>
              {unavailable.map(id => (
                <div key={id}>
                  <span>{id}</span>
                  <button className="cv-text-button" onClick={() => save(id)}>
                    Remove <X size={14} />
                  </button>
                </div>
              ))}
            </section>
          )}
        </>
      )}
      {selected && (
        <JobDetails
          job={selected}
          saved={state.savedOpportunities}
          onToggle={save}
          onClose={() => setSelected(null)}
        />
      )}
    </div>
  );
}

function Settings({ state, navigate }: ViewProps) {
  function exportWorkspace() {
    try {
      const blob = new Blob(
        [
          JSON.stringify(
            {
              version: 1,
              exportedAt: new Date().toISOString(),
              workspace: state,
            },
            null,
            2
          ),
        ],
        { type: "application/json" }
      );
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement("a");
      anchor.href = url;
      anchor.download = "career-os-workspace.json";
      document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
      toast.success("Your workspace export is ready");
    } catch {
      toast.error("Couldn't export your workspace. Please try again.");
    }
  }
  return (
    <div className="cv-view">
      <Intro eyebrow="Workspace settings" title="Your space. Your way.">
        A few things to know about the place where your next chapter is taking
        shape.
      </Intro>
      <div className="cv-settings-grid">
        <section className="panel cv-setting-card">
          <span className="cv-tile cv-green">
            <Monitor size={23} />
          </span>
          <div>
            <span className="eyebrow">THIS BROWSER, THIS WORKSPACE</span>
            <h2>A personal space, without an account.</h2>
            <p>
              Your profile, learning progress, projects, and bookmarks use a
              local cache plus cloud sync in a browser-specific cloud workspace.
              There is no sign-in, account sync, or device sync.
            </p>
            <div className="cv-setting-note">
              <ShieldCheck size={18} />
              <p>
                A different browser or device will have a different workspace.
                Clearing site data loses access to this workspace, even if a
                cloud copy remains. Closing a private-browsing session can also
                lose access. Export a backup before clearing site data.
              </p>
            </div>
          </div>
        </section>
        <section className="panel cv-setting-card">
          <span className="cv-tile cv-blue">
            <ArrowDownToLine size={23} />
          </span>
          <div>
            <span className="eyebrow">KEEP A COPY OF YOUR PROGRESS</span>
            <h2>A little backup. A lot of peace of mind.</h2>
            <p>
              Download a JSON copy of your profile, interests, milestones,
              completed resources, projects, bookmarks, and chat history. Store
              it somewhere safe; it may contain personal information.
            </p>
            <button className="btn primary" onClick={exportWorkspace}>
              <Download size={16} />
              Export workspace
            </button>
            <p className="cv-fine-print">
              This JSON export is a backup for your records, separate from cloud
              sync. Importing and restoring a workspace from this file are not
              available; it cannot restore access after site data is cleared.
            </p>
          </div>
        </section>
        <section className="panel cv-setting-card">
          <span className="cv-tile cv-purple">
            <UserRound size={23} />
          </span>
          <div>
            <span className="eyebrow">MAKE IT FEEL LIKE YOU</span>
            <h2>Your identity can keep evolving.</h2>
            <p>
              Update your career direction, skills, or professional story
              whenever you need to. Your profile preview is private, not a
              published website.
            </p>
            <button
              className="btn secondary"
              onClick={() => navigate("identity")}
            >
              Edit professional identity <ArrowRight size={16} />
            </button>
          </div>
        </section>
        <section className="panel cv-setting-card">
          <span className="cv-tile cv-yellow">
            <Lightbulb size={23} />
          </span>
          <div>
            <span className="eyebrow">A NOTE ON OPPORTUNITIES</span>
            <h2>Explore with an open, careful mind.</h2>
            <p>
              Opportunity cards and job listings are illustrative examples, not
              a live vacancy feed. Always check official sources for current
              openings, eligibility, and application instructions.
            </p>
            <button
              className="cv-text-button"
              onClick={() => navigate("opportunities")}
            >
              Explore the collection <ArrowRight size={15} />
            </button>
          </div>
        </section>
      </div>
      <p className="cv-footnote">
        <Sparkles size={15} />
        CAREER OS · A little clarity for whatever comes next.
      </p>
    </div>
  );
}

export default function CareerViews({
  page,
  ...props
}: CareerProps & { page: string }) {
  switch (page) {
    case "discover":
      return <Discover {...props} />;
    case "roadmap":
      return <Roadmap {...props} />;
    case "learn":
      return <Learn {...props} />;
    case "build":
      return <Build {...props} />;
    case "opportunities":
      return <Opportunities {...props} />;
    case "identity":
      return <Identity {...props} />;
    case "jobs":
      return <Jobs {...props} />;
    case "saved":
      return <Saved {...props} />;
    case "settings":
      return <Settings {...props} />;
    default:
      return (
        <div className="cv-view">
          <Empty
            icon={<Compass size={28} />}
            title="Let's find your next step."
            action={
              <button
                className="btn primary"
                onClick={() => props.navigate("roadmap")}
              >
                View your roadmap <ChevronRight size={16} />
              </button>
            }
          >
            Choose a section to keep exploring your career journey.
          </Empty>
        </div>
      );
  }
}
