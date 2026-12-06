import {
  BarChart3,
  CalendarDays,
  Check,
  FileText,
  Heart,
  MessageCircle,
  MessagesSquare,
  Megaphone,
  Send,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import { Reveal } from "@/components/reveal";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { Eyebrow, SectionHeading } from "@/components/ui/section-heading";
import { contactHref } from "@/lib/inquiry";
import { meroimsOtherAgents, meroimsSocialMediaAgent } from "@/lib/meroims";

const otherAgentIcons: Record<string, LucideIcon> = {
  "business-conversation": MessagesSquare,
  "reports-forecasts": BarChart3,
  "accounting-helper": FileText,
};

const week = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const scheduled = new Set([0, 2, 4, 5]);

/** Illustrative preview of the Social Media Agent at work. */
function SocialAgentPreview() {
  return (
    <div
      role="img"
      aria-label="Example: the Social Media Agent drafts a post for a new product and schedules it in a weekly content calendar"
      className="bg-ink-raised relative overflow-hidden rounded-2xl border border-white/10 shadow-[0_40px_120px_-40px_rgb(16_185_129/0.45)]"
    >
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
        <span className="flex items-center gap-2 text-sm font-medium text-white">
          <Megaphone aria-hidden="true" className="h-4 w-4 text-emerald-300" />
          Social Media Agent
        </span>
        <span className="flex items-center gap-1.5 font-mono text-[10px] tracking-wider text-emerald-300 uppercase">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
          Working
        </span>
      </div>

      <div className="flex flex-col gap-4 p-4 sm:p-5">
        {/* Request */}
        <p className="ml-auto max-w-[85%] rounded-2xl rounded-br-sm bg-white/10 px-4 py-2.5 text-sm text-slate-100">
          New winter jackets arrived. Make a post for this weekend.
        </p>

        {/* Drafted post */}
        <div className="max-w-[92%] rounded-2xl rounded-bl-sm border border-emerald-400/20 bg-emerald-400/5 p-4">
          <p className="flex items-center gap-1.5 font-mono text-[10px] tracking-wider text-emerald-300 uppercase">
            <Sparkles aria-hidden="true" className="h-3 w-3" />
            Draft ready
          </p>
          <p className="mt-2 text-sm leading-6 text-slate-100">
            Winter is here, and so are our new jackets. Warm, light, and in
            stock now. Visit us this weekend or order online.
          </p>
          <p className="mt-1 text-sm text-emerald-300">
            #WinterCollection #ShopLocal
          </p>
          <div className="mt-3 flex items-center gap-4 border-t border-white/10 pt-3 text-xs text-slate-400">
            <span className="flex items-center gap-1">
              <Heart aria-hidden="true" className="h-3.5 w-3.5" />
              Likes
            </span>
            <span className="flex items-center gap-1">
              <MessageCircle aria-hidden="true" className="h-3.5 w-3.5" />
              Replies by agent
            </span>
            <span className="ml-auto flex items-center gap-1 text-emerald-300">
              <Send aria-hidden="true" className="h-3.5 w-3.5" />
              Sat, 10:00 AM
            </span>
          </div>
        </div>

        {/* Calendar */}
        <div className="rounded-xl border border-white/10 p-3">
          <p className="flex items-center gap-1.5 text-xs font-medium text-slate-300">
            <CalendarDays aria-hidden="true" className="h-3.5 w-3.5" />
            This week&apos;s content plan
          </p>
          <ul className="mt-3 grid grid-cols-7 gap-1.5">
            {week.map((day, index) => (
              <li
                key={day}
                className={
                  scheduled.has(index)
                    ? "flex flex-col items-center gap-1 rounded-lg bg-emerald-400/15 py-2 text-[11px] font-medium text-emerald-200"
                    : "flex flex-col items-center gap-1 rounded-lg bg-white/5 py-2 text-[11px] text-slate-500"
                }
              >
                {day}
                <span
                  className={
                    scheduled.has(index)
                      ? "h-1.5 w-1.5 rounded-full bg-emerald-400"
                      : "h-1.5 w-1.5 rounded-full bg-white/10"
                  }
                />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default function AiAgentsHighlight() {
  const agent = meroimsSocialMediaAgent;
  return (
    <section
      id="ai-agents"
      aria-labelledby="ai-agents-title"
      className="bg-surface scroll-mt-16 py-20 sm:py-28"
    >
      <Container className="flex flex-col gap-14">
        <SectionHeading
          eyebrow="MeroIMS AI Agents"
          id="ai-agents-title"
          title="AI agents that do the work for your business"
          description="Built by AK Research Lab and connected to your MeroIMS data. Start with the Social Media Agent, and add agents for conversations, reports, and accounting."
        />

        {/* Featured: Social Media Agent */}
        <Reveal
          as="div"
          className="bg-ink relative isolate grid gap-10 overflow-hidden rounded-3xl p-6 sm:p-10 lg:grid-cols-[1fr_1.05fr] lg:items-center lg:p-12"
        >
          <div
            aria-hidden="true"
            className="bg-tech-grid absolute inset-0 -z-10"
          />
          <div
            aria-hidden="true"
            className="absolute -top-24 -left-24 -z-10 h-[320px] w-[520px] rounded-full bg-emerald-500/20 blur-[110px]"
          />

          <div className="flex flex-col items-start gap-6">
            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-full bg-emerald-400 px-2.5 py-0.5 text-xs font-semibold text-slate-950">
                Featured agent
              </span>
              <Eyebrow tone="dark">AI Agents</Eyebrow>
            </div>
            <h3 className="text-3xl leading-tight font-semibold tracking-tight text-balance text-white sm:text-4xl">
              {agent.name}
            </h3>
            <p className="text-base leading-7 text-slate-300">
              {agent.summary}
            </p>
            <ul className="grid w-full gap-3 sm:grid-cols-2">
              {agent.points.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2.5 text-sm leading-6 text-slate-200"
                >
                  <span className="mt-1 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-emerald-400/20">
                    <Check
                      aria-hidden="true"
                      className="h-3 w-3 text-emerald-300"
                      strokeWidth={3}
                    />
                  </span>
                  {point}
                </li>
              ))}
            </ul>
            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
              <ButtonLink
                href={contactHref("ai-agents")}
                size="lg"
                arrow
                className="bg-emerald-500 shadow-none hover:bg-emerald-400"
              >
                Get the Social Media Agent
              </ButtonLink>
              <ButtonLink
                href="/solutions#products"
                size="lg"
                variant="outline-dark"
              >
                See all products
              </ButtonLink>
            </div>
          </div>

          <SocialAgentPreview />
        </Reveal>

        {/* Other agents */}
        <ul className="grid gap-5 md:grid-cols-3">
          {meroimsOtherAgents.map((other, index) => {
            const Icon = otherAgentIcons[other.id] ?? Sparkles;
            return (
              <Reveal
                as="li"
                index={index}
                key={other.id}
                className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-6 transition-all hover:-translate-y-0.5 hover:border-emerald-200 hover:shadow-[0_20px_40px_-24px_rgb(15_23_42/0.25)]"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                  <Icon aria-hidden="true" className="h-5 w-5" />
                </span>
                <h3 className="text-lg font-semibold text-slate-950">
                  {other.name}
                </h3>
                <p className="text-sm leading-6 text-slate-600">
                  {other.summary}
                </p>
              </Reveal>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
