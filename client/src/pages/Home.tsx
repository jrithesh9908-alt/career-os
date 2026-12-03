import { lazy, Suspense, useEffect, useState } from "react";
import { useLocation } from "wouter";
import {
  ArrowDownToLine,
  ArrowRight,
  ArrowUpRight,
  Bell,
  Bookmark,
  CalendarDays,
  Check,
  ChevronDown,
  ChevronRight,
  Command,
  HelpCircle,
  LayoutDashboard,
  Loader2,
  MapPin,
  Menu,
  Search,
  Settings2,
  Sparkles,
  X,
} from "lucide-react";
import { toast } from "sonner";
import { modules } from "@shared/career";
import { useCareerWorkspace } from "@/lib/useCareerWorkspace";
import CareerDashboard, {
  BrandMark,
  iconMap,
} from "@/components/CareerDashboard";
const CareerViews = lazy(() => import("@/components/CareerViews"));
const OrbitChat = lazy(() => import("@/components/OrbitChat"));
import NotFound from "./NotFound";

const labels: Record<string, string> = {
  dashboard: "Overview",
  discover: "Discover",
  roadmap: "Your Roadmap",
  learn: "Learn & Upskill",
  build: "Build & Showcase",
  opportunities: "Opportunities",
  identity: "Professional Identity",
  jobs: "Internships & Jobs",
  agent: "AI Career Agent",
  saved: "Saved opportunities",
  settings: "Workspace settings",
};
export default function Home() {
  const [location, setLocation] = useLocation();
  const page = location === "/" ? "dashboard" : location.slice(1).split("?")[0];
  const { state, update, workspace, sync, retry } = useCareerWorkspace();
  const [mobileNav, setMobileNav] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [noticeOpen, setNoticeOpen] = useState(false);
  const [noticeRead, setNoticeRead] = useState(false);
  const [eventOpen, setEventOpen] = useState(false);
  const [helpOpen, setHelpOpen] = useState(false);
  const [agentPrompt, setAgentPrompt] = useState("");
  function navigate(next: string) {
    setLocation(next === "dashboard" ? "/" : `/${next}`);
    setMobileNav(false);
    setSearchOpen(false);
    setNoticeOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
  function ask(prompt = "") {
    setAgentPrompt(prompt);
    navigate("agent");
  }
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setSearchOpen(v => !v);
      }
      if (e.key === "Escape") {
        setSearchOpen(false);
        setEventOpen(false);
        setHelpOpen(false);
        setNoticeOpen(false);
        setMobileNav(false);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  useEffect(() => {
    document.title = `${labels[page] || "Not found"} — CAREER OS`;
  }, [page]);
  const props = { state, update, navigate };
  function addCalendar() {
    const text = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//CAREER OS//Campus Edition//EN",
      "BEGIN:VEVENT",
      "UID:careeros-ace-20261204",
      "DTSTAMP:20261203T000000Z",
      "DTSTART;VALUE=DATE:20261204",
      "DTEND;VALUE=DATE:20261205",
      "SUMMARY:CAREER OS — Think big. Build smart. Create impact.",
      "LOCATION:ACE Engineering College\\, Hyderabad",
      "DESCRIPTION:From career confusion to career clarity. Eight modules. One connected ecosystem. Event time to be confirmed with the college.",
      "END:VEVENT",
      "END:VCALENDAR",
    ].join("\r\n");
    const url = URL.createObjectURL(
      new Blob([text], { type: "text/calendar;charset=utf-8" })
    );
    const a = document.createElement("a");
    a.href = url;
    a.download = "career-os-campus.ics";
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    toast.success("Calendar file downloaded. Add it to your calendar.");
  }
  if (!labels[page]) return <NotFound />;
  return (
    <div className="app-shell">
      {mobileNav && (
        <button
          className="nav-backdrop"
          aria-label="Close navigation"
          onClick={() => setMobileNav(false)}
        />
      )}
      <aside className={`sidebar ${mobileNav ? "open" : ""}`}>
        <button
          className="wordmark"
          onClick={() => navigate("dashboard")}
          aria-label="CAREER OS home"
        >
          <BrandMark />
          <span>
            career<span className="wordmark-os">OS</span>
          </span>
          <span className="brand-period">.</span>
        </button>
        <div className="workspace-label">YOUR PERSONAL LAUNCHPAD</div>
        <nav className="main-nav" aria-label="Main navigation">
          <button
            className={`nav-item ${page === "dashboard" ? "active" : ""}`}
            onClick={() => navigate("dashboard")}
          >
            <LayoutDashboard size={19} strokeWidth={1.7} />
            <span>Overview</span>
            {page === "dashboard" && <span className="active-indicator" />}
          </button>
          <div className="nav-section-label">
            YOUR CAREER ECOSYSTEM <span>08</span>
          </div>
          {modules.map(m => {
            const Icon = iconMap[m.icon];
            return (
              <button
                key={m.id}
                className={`nav-item ${page === m.id ? "active" : ""}`}
                onClick={() => navigate(m.id)}
              >
                <Icon size={19} strokeWidth={1.65} />
                <span>{m.title}</span>
                {m.id === "agent" && <span className="ai-nav-pill">AI</span>}
                {page === m.id && <span className="active-indicator" />}
              </button>
            );
          })}
          <div className="nav-divider" />
          <button
            className={`nav-item ${page === "saved" ? "active" : ""}`}
            onClick={() => navigate("saved")}
          >
            <Bookmark size={19} strokeWidth={1.7} />
            <span>Saved for later</span>
            {state.savedOpportunities.length > 0 && (
              <span className="saved-count">
                {state.savedOpportunities.length}
              </span>
            )}
          </button>
        </nav>
        <div className="sidebar-bottom">
          <button className="sidebar-event" onClick={() => setEventOpen(true)}>
            <div>
              <span className="event-live-dot" /> SOMETHING BIG IS COMING
              <ArrowUpRight size={13} />
            </div>
            <strong>Your future starts here.</strong>
            <span>
              04 Dec '26 <span>·</span> ACE, Hyderabad
            </span>
            <span className="sidebar-event-link">
              Meet CAREER OS
              <ArrowRight size={13} />
            </span>
          </button>
          <button
            className={`nav-item ${page === "settings" ? "active" : ""}`}
            onClick={() => navigate("settings")}
          >
            <Settings2 size={18} strokeWidth={1.7} />
            <span>Settings</span>
          </button>
          <button className="nav-item" onClick={() => setHelpOpen(true)}>
            <HelpCircle size={18} strokeWidth={1.7} />
            <span>A little help?</span>
            <ArrowUpRight size={14} />
          </button>
          <button className="sidebar-user" onClick={() => navigate("identity")}>
            <span className="user-avatar">
              {state.profile.name.slice(0, 2).toUpperCase()}
            </span>
            <span>
              <strong>{state.profile.name}</strong>
              <span>Building my next chapter</span>
            </span>
            <ChevronDown size={15} />
          </button>
        </div>
      </aside>
      <div className="workspace-main">
        <header className="topbar">
          <div className="breadcrumb">
            <button
              className="mobile-menu"
              aria-label="Open navigation"
              onClick={() => setMobileNav(true)}
            >
              <Menu size={22} />
            </button>
            <LayoutDashboard size={16} />
            <span>My workspace</span>
            <ChevronRight size={12} />
            <strong>{labels[page]}</strong>
          </div>
          <div className="topbar-actions">
            <button
              className="workspace-search"
              onClick={() => {
                setQuery("");
                setSearchOpen(true);
              }}
            >
              <Search size={16} />
              <span>Search your workspace...</span>
              <kbd>
                <Command size={10} /> K
              </kbd>
            </button>
            <button
              onClick={() => {
                if (sync === "local") retry();
              }}
              className={`sync-status ${sync}`}
              title={
                sync === "local"
                  ? "Saved on this browser. Click to retry cloud sync."
                  : sync === "saving"
                    ? "Syncing changes"
                    : "Your personal workspace"
              }
            >
              <span />
              {sync === "saving"
                ? "Saving"
                : sync === "local"
                  ? "Retry sync"
                  : sync === "loading"
                    ? "Connecting"
                    : "All synced"}
            </button>
            <div className="notification-wrap">
              <button
                className="notification-button"
                aria-label="View notifications"
                onClick={() => {
                  setNoticeOpen(v => !v);
                  setNoticeRead(true);
                }}
              >
                <Bell size={19} strokeWidth={1.6} />
                {!noticeRead && <i />}
              </button>
              {noticeOpen && (
                <div className="notification-popover panel">
                  <div className="section-heading">
                    <h2>Your little nudges</h2>
                    <Check size={16} />
                  </div>
                  <button
                    onClick={() =>
                      navigate(state.discoveryComplete ? "roadmap" : "discover")
                    }
                  >
                    <span className="module-icon purple">
                      <Sparkles size={17} />
                    </span>
                    <div>
                      <strong>
                        {state.discoveryComplete
                          ? "Keep your momentum going"
                          : "Your story starts with discovery"}
                      </strong>
                      <p>
                        {state.discoveryComplete
                          ? "Your next roadmap milestone is waiting."
                          : "Find a career path that feels like you."}
                      </p>
                    </div>
                    <ChevronRight size={14} />
                  </button>
                  <button
                    onClick={() => {
                      setNoticeOpen(false);
                      setEventOpen(true);
                    }}
                  >
                    <span className="module-icon green">
                      <CalendarDays size={17} />
                    </span>
                    <div>
                      <strong>CAREER OS · Campus edition</strong>
                      <p>4 December 2026 · ACE, Hyderabad</p>
                    </div>
                    <ChevronRight size={14} />
                  </button>
                </div>
              )}
            </div>
            <div className="topbar-separator" />
            <button
              className="topbar-profile"
              aria-label="Open your professional profile"
              onClick={() => navigate("identity")}
            >
              <span className="user-avatar">
                {state.profile.name.slice(0, 2).toUpperCase()}
              </span>
              <ChevronDown size={13} />
            </button>
          </div>
        </header>
        <main className={`main-content page-${page}`}>
          <Suspense
            fallback={
              <div className="workspace-loading">
                <Loader2 size={22} className="spin" />
                <span>Connecting your next chapter...</span>
              </div>
            }
          >
            {page === "dashboard" ? (
              <CareerDashboard
                {...props}
                onAsk={ask}
                onEvent={() => setEventOpen(true)}
              />
            ) : page === "agent" ? (
              <>
                <div className="page-intro">
                  <span className="eyebrow">YOUR AMBITION HAS A CO-PILOT</span>
                  <h1>A clearer next step, together.</h1>
                  <p>
                    Not just answers. Guidance that connects your entire
                    journey.
                  </p>
                </div>
                <OrbitChat
                  {...props}
                  workspace={workspace}
                  initialPrompt={agentPrompt}
                />
              </>
            ) : (
              <CareerViews key={page} {...props} page={page} />
            )}
          </Suspense>
        </main>
      </div>
      {searchOpen && (
        <div className="modal-backdrop" onClick={() => setSearchOpen(false)}>
          <section
            className="search-modal panel"
            role="dialog"
            aria-modal="true"
            aria-label="Search your workspace"
            onClick={e => e.stopPropagation()}
          >
            <div className="search-modal-input">
              <Search size={21} />
              <input
                autoFocus
                placeholder="Where do you want to go?"
                aria-label="Search modules"
                value={query}
                onChange={e => setQuery(e.target.value)}
              />
              <button
                aria-label="Close search"
                onClick={() => setSearchOpen(false)}
              >
                <kbd>esc</kbd>
              </button>
            </div>
            <div className="search-results">
              <span className="eyebrow">
                {query
                  ? "MATCHING DESTINATIONS"
                  : "YOUR CAREER, ONE CLICK AWAY"}
              </span>
              {Object.entries(labels)
                .filter(([id, label]) =>
                  `${label} ${modules.find(m => m.id === id)?.description || ""}`
                    .toLowerCase()
                    .includes(query.toLowerCase())
                )
                .map(([id, label]) => (
                  <button key={id} onClick={() => navigate(id)}>
                    <span>{label}</span>
                    <ArrowUpRight size={17} />
                  </button>
                ))}
              {!Object.entries(labels).some(([, label]) =>
                label.toLowerCase().includes(query.toLowerCase())
              ) &&
                query && (
                  <p className="search-hint">
                    Try “learn”, “jobs”, “roadmap”, or explore the destinations
                    above.
                  </p>
                )}
            </div>
            <div className="search-modal-footer">
              <span>Find your next move.</span>
              <span>
                <Command size={11} /> K to search · Esc to close
              </span>
            </div>
          </section>
        </div>
      )}
      {eventOpen && (
        <div className="modal-backdrop" onClick={() => setEventOpen(false)}>
          <section
            className="event-modal panel"
            role="dialog"
            aria-modal="true"
            aria-label="CAREER OS campus event"
            onClick={e => e.stopPropagation()}
          >
            <button
              className="modal-close"
              aria-label="Close event details"
              onClick={() => setEventOpen(false)}
            >
              <X size={21} />
            </button>
            <div className="event-modal-brand">
              <BrandMark />
              <span className="eyebrow">INTRODUCING CAREER OS</span>
            </div>
            <h2>
              From career confusion
              <br />
              to career <span>clarity.</span>
            </h2>
            <p>
              Eight modules. One connected ecosystem.
              <br />
              Unlimited possibilities.
            </p>
            <div className="event-modal-details">
              <div>
                <CalendarDays size={22} />
                <span>
                  MARK YOUR CALENDAR<strong>4 December 2026</strong>
                </span>
              </div>
              <div>
                <MapPin size={22} />
                <span>
                  MEET US HERE
                  <strong>ACE Engineering College, Hyderabad</strong>
                </span>
              </div>
            </div>
            <div className="event-module-tags">
              {modules.map(m => (
                <span key={m.id}>{m.title}</span>
              ))}
            </div>
            <p className="event-manifesto">
              No ordinary job portals. No basic resume builders. No ordinary
              chatbots.
            </p>
            <h3>Think big. Build smart. Create impact.</h3>
            <button className="btn primary" onClick={addCalendar}>
              Add to my calendar
              <ArrowDownToLine size={17} />
            </button>
            <span className="event-time-note">
              All-day reminder · Confirm event timings with the college.
            </span>
          </section>
        </div>
      )}
      {helpOpen && (
        <div className="modal-backdrop" onClick={() => setHelpOpen(false)}>
          <section
            className="help-modal panel"
            role="dialog"
            aria-modal="true"
            aria-label="Using CAREER OS"
            onClick={e => e.stopPropagation()}
          >
            <button
              className="modal-close"
              aria-label="Close help"
              onClick={() => setHelpOpen(false)}
            >
              <X size={20} />
            </button>
            <span className="module-icon lime">
              <HelpCircle size={24} />
            </span>
            <h2>You don't need a perfect plan.</h2>
            <p>
              Start with Discover to explore your interests. Pick a direction,
              follow your Roadmap, and turn new skills into real projects. Your
              profile, progress, and saved opportunities stay connected.
            </p>
            <p>
              Your private workspace belongs to this browser. There's no account
              to create. Export your progress in Settings, and avoid storing
              sensitive information.
            </p>
            <button
              className="btn primary"
              onClick={() => {
                setHelpOpen(false);
                ask("I'm new here. How should I start my career journey?");
              }}
            >
              Let Orbit show me around
              <Sparkles size={17} />
            </button>
          </section>
        </div>
      )}
    </div>
  );
}
