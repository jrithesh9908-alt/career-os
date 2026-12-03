import { useEffect, useRef, useState } from "react";
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  Compass,
  Loader2,
  RotateCcw,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { Streamdown } from "streamdown";
import { trpc } from "@/lib/trpc";
import type { CareerProps, ChatMessage } from "@shared/career";

const prompts = [
  "What should I focus on this week?",
  "Help me find my career direction",
  "Suggest a project for my portfolio",
  "How do I prepare for my first internship?",
];
export default function OrbitChat({
  state,
  update,
  workspace,
  initialPrompt = "",
}: CareerProps & { workspace: string; initialPrompt?: string }) {
  const [input, setInput] = useState(initialPrompt);
  const [error, setError] = useState("");
  const chat = trpc.career.chat.useMutation();
  const bottom = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (initialPrompt) setInput(initialPrompt);
  }, [initialPrompt]);
  useEffect(() => {
    bottom.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [state.messages.length, chat.isPending]);
  async function send(text = input) {
    if (!text.trim() || chat.isPending) return;
    setError("");
    const history: ChatMessage[] = [
      ...state.messages,
      { role: "user" as const, content: text.trim() },
    ].slice(-20);
    try {
      const response = await chat.mutateAsync({
        workspace,
        messages: history,
        profile: state.profile,
        interests: state.interests,
        progress: `${state.completedMilestones.length}/5 milestones; completed courses: ${state.completedCourses.length}; projects: ${state.projects.map(p => p.title).join(", ")}`,
      });
      update({
        messages: [
          ...state.messages,
          { role: "user", content: text.trim() },
          { role: "assistant", content: response.content },
        ].slice(-100) as ChatMessage[],
      });
      setInput("");
    } catch (e) {
      setError(
        e instanceof Error ? e.message : "Couldn't connect. Please try again."
      );
      setInput(text);
    }
  }
  return (
    <div className="orbit-layout">
      <section className="panel orbit-chat">
        <div className="orbit-top">
          <div className="orbit-avatar">
            <Sparkles size={22} />
          </div>
          <div>
            <strong>Meet Orbit.</strong>
            <span>Your ambition. A little more direction.</span>
          </div>
          <span className="online-tag">
            <i /> Ready when you are
          </span>
        </div>
        <div className="chat-messages">
          {!state.messages.length && (
            <div className="chat-welcome">
              <div className="chat-spark">
                <Sparkles size={32} strokeWidth={1.5} />
              </div>
              <span className="eyebrow">YOUR AI CAREER ALLY</span>
              <h2>
                Big questions.
                <br />
                Let's figure them out.
              </h2>
              <p>
                Hey {state.profile.name.split(" ")[0]}, I'm Orbit. I know your
                goals and your journey. Let's make your next move a good one.
              </p>
              <div className="chat-prompts">
                {prompts.map(p => (
                  <button
                    key={p}
                    onClick={() => send(p)}
                    disabled={chat.isPending}
                  >
                    {p}
                    <ArrowUpRight size={16} />
                  </button>
                ))}
              </div>
            </div>
          )}
          {state.messages.map((m, i) => (
            <div key={i} className={`chat-message ${m.role}`}>
              <div className="message-avatar">
                {m.role === "assistant" ? (
                  <Sparkles size={16} />
                ) : (
                  state.profile.name.charAt(0)
                )}
              </div>
              <div className="message-content">
                <span className="message-author">
                  {m.role === "assistant" ? "Orbit" : "You"}
                </span>
                <Streamdown>{m.content}</Streamdown>
              </div>
            </div>
          ))}
          {chat.isPending && (
            <div className="chat-message assistant">
              <div className="message-avatar">
                <Sparkles size={16} />
              </div>
              <div className="thinking">
                <Loader2 size={16} className="spin" /> Connecting the dots...
              </div>
            </div>
          )}
          {error && (
            <div role="alert" className="chat-error">
              {error}
              <button onClick={() => send()}>
                <RotateCcw size={14} /> Try again
              </button>
            </div>
          )}
          <div ref={bottom} />
        </div>
        <form
          className="chat-composer"
          onSubmit={e => {
            e.preventDefault();
            send();
          }}
        >
          <textarea
            aria-label="Message your career agent"
            placeholder="Ask anything about your next chapter..."
            value={input}
            maxLength={3000}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                send();
              }
            }}
          />
          <button
            aria-label="Send message"
            type="submit"
            disabled={chat.isPending || !input.trim()}
          >
            {chat.isPending ? (
              <Loader2 size={19} className="spin" />
            ) : (
              <ArrowUp size={20} />
            )}
          </button>
        </form>
        <p className="ai-disclaimer">
          <ShieldCheck size={12} /> AI guidance, not a guarantee. Always verify
          important details.
        </p>
      </section>
      <aside className="orbit-context panel">
        <span className="eyebrow">CONNECTED TO YOUR JOURNEY</span>
        <h3>A guide that gets you.</h3>
        <p>Better context. More meaningful advice.</p>
        <div className="context-block">
          <Compass size={19} />
          <span>
            Your north star<strong>{state.profile.goal}</strong>
          </span>
        </div>
        <div className="context-block">
          <Check size={19} />
          <span>
            Your momentum
            <strong>{state.completedMilestones.length} of 5 milestones</strong>
          </span>
        </div>
        <div className="context-skills">
          <span className="eyebrow">YOUR SKILL STACK</span>
          <div>
            {state.profile.skills.map(s => (
              <span className="tag" key={s}>
                {s}
              </span>
            ))}
          </div>
        </div>
        <div className="context-note">
          You don't need to have it all figured out. Just take the next step.
        </div>
      </aside>
    </div>
  );
}
