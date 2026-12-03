import type { CSSProperties, ReactNode } from "react";

type Stage = {
  id: string;
  title: string;
  body: string;
  icon: ReactNode;
  detail?: ReactNode;
  final?: boolean;
};

const stroke = { fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round", strokeLinejoin: "round" } as const;

const icons = {
  mining: <svg viewBox="0 0 24 24" {...stroke}><ellipse cx="12" cy="5.5" rx="7" ry="2.5" /><path d="M5 5.5v6c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5v-6" /><path d="M5 11.5v6c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5v-6" /></svg>,
  signal: <svg viewBox="0 0 24 24" {...stroke}><circle cx="12" cy="12" r="1.6" /><path d="M8.2 8.2a5.4 5.4 0 0 0 0 7.6M15.8 8.2a5.4 5.4 0 0 1 0 7.6" /><path d="M5.2 5.2a9.6 9.6 0 0 0 0 13.6M18.8 5.2a9.6 9.6 0 0 1 0 13.6" /></svg>,
  clean: <svg viewBox="0 0 24 24" {...stroke}><path d="M4 5h16l-6 7.5V19l-4-2v-4.5z" /></svg>,
  enrich: <svg viewBox="0 0 24 24" {...stroke}><path d="m12 3 8.5 4.5L12 12 3.5 7.5z" /><path d="m3.5 12 8.5 4.5 8.5-4.5" /><path d="m3.5 16.5 8.5 4.5 8.5-4.5" /></svg>,
  score: <svg viewBox="0 0 24 24" {...stroke}><path d="M4 17a8 8 0 1 1 16 0" /><path d="m12 17 4-5" /><path d="M4 17h16" /></svg>,
  crm: <svg viewBox="0 0 24 24" {...stroke}><rect x="3.5" y="4" width="17" height="16" rx="2" /><path d="M3.5 9h17M9 9v11" /><path d="m13 14.5 1.6 1.6 3-3.2" /></svg>,
  research: <svg viewBox="0 0 24 24" {...stroke}><circle cx="10.5" cy="10.5" r="6" /><path d="m15 15 5.5 5.5" /><path d="M8 10.5h5M10.5 8v5" /></svg>,
  dm: <svg viewBox="0 0 24 24" {...stroke}><path d="M4 5.5h16v10H9l-5 4z" /><path d="M8 9.5h8M8 12.5h5" /></svg>,
  brain: <svg viewBox="0 0 24 24" {...stroke}><path d="M9 4.5a3 3 0 0 0-3 3 3 3 0 0 0-1.5 5.3A3 3 0 0 0 9 18v1.5M15 4.5a3 3 0 0 1 3 3 3 3 0 0 1 1.5 5.3A3 3 0 0 1 15 18v1.5" /><path d="M9 4.5a3 3 0 0 1 3 1.5 3 3 0 0 1 3-1.5M12 6v13.5" /></svg>,
  harness: <svg viewBox="0 0 24 24" {...stroke}><path d="M12 3 4.5 6v5.5c0 4.5 3.2 8 7.5 9.5 4.3-1.5 7.5-5 7.5-9.5V6z" /><path d="m9 12 2 2 4-4.5" /></svg>,
  tools: <svg viewBox="0 0 24 24" {...stroke}><path d="M14.5 6.5a4 4 0 0 0-5.3 5.3L4 17l3 3 5.2-5.2a4 4 0 0 0 5.3-5.3l-2.5 2.5-2.5-.5-.5-2.5z" /></svg>,
};

const stages: Stage[] = [
  { id: "data-mining", title: "Data mining", body: "Collect raw account and contact data from the sources your market lives in.", icon: icons.mining },
  { id: "signals", title: "Signals", body: "Spot the events that show an account is ready for a conversation.", icon: icons.signal },
  { id: "pre-processing", title: "Pre-processing", body: "Clean, dedupe and normalize records before anything is spent on them.", icon: icons.clean },
  { id: "enrichment", title: "Enrichment", body: "Fill in company context, roles and verified contact details.", icon: icons.enrich },
  {
    id: "scoring",
    title: "Scoring",
    body: "Two passes, one score.",
    icon: icons.score,
    detail: (
      <div className="score-fork" aria-label="Two scoring passes">
        <div className="score-lane"><span className="lane-dot" aria-hidden="true" /><strong>Deterministic</strong><small>Rule-based</small></div>
        <div className="score-lane"><span className="lane-dot" aria-hidden="true" /><strong>Agentic</strong><small>Context-aware</small></div>
      </div>
    ),
  },
  {
    id: "crm-update",
    title: "CRM update",
    body: "Write the results back to every record.",
    icon: icons.crm,
    detail: <ul className="flow-chips" aria-label="Fields written to the CRM"><li>Score</li><li>Signals</li><li>ICP fit</li></ul>,
  },
  { id: "account-research", title: "Agentic account research", body: "An agent researches each account that clears the bar.", icon: icons.research },
  { id: "personalized-dm", title: "Personalized DM", body: "Every message is about the exact problem they are trying to solve.", icon: icons.dm, final: true },
];

const marketingLayers: Stage[] = [
  {
    id: "mkt-data",
    title: "Data",
    body: "One pipeline that gathers everything a decision needs.",
    icon: icons.mining,
  },
  {
    id: "mkt-brain",
    title: "Brain",
    body: "The learning loop. Reads the context, forms a hypothesis, designs the experiment and learns from the outcome.",
    icon: icons.brain,
    detail: <ul className="flow-chips" aria-label="Context the Brain reads"><li>Brand history</li><li>Competitors</li><li>Industry data</li></ul>,
  },
  {
    id: "mkt-harness",
    title: "Harness",
    body: "Where the agents live. Gives them memory and holds them to the rules.",
    icon: icons.harness,
    detail: <ul className="flow-chips" aria-label="What the Harness provides"><li>Memory</li><li>Rules</li><li>Quality control</li><li>Human approval</li></ul>,
  },
  {
    id: "mkt-tools",
    title: "Tools",
    body: "The execution layer that changes things in the real world.",
    icon: icons.tools,
    final: true,
    detail: <ul className="flow-chips" aria-label="What the Tools change"><li>Ad budgets</li><li>Audience segments</li><li>Campaign launches</li></ul>,
  },
];

const checkpoints = [
  { title: "Approve the experiment design", body: "A person checks the quality of every experiment before it runs." },
  { title: "Validate the learning", body: "A person confirms the AI’s conclusion matches what really happened." },
];

const outcomes = [
  { title: "Faster learning loops", body: "No slow hand-overs between team members." },
  { title: "More experiments", body: "Far more tests every month than a team runs by hand." },
  { title: "Human oversight", body: "Two approval checkpoints on every loop." },
];

function SystemHeading({ index, id, children }: { index: number; id: string; children: ReactNode }) {
  return (
    <div className="system-heading">
      <p className="eyebrow">Case study {String(index).padStart(2, "0")}</p>
      <h2 id={id}>{children}</h2>
    </div>
  );
}

export default function Work() {
  return (
    <section className="work-section wrap" id="selected-work" aria-label="Case studies">
      <div className="system-block" role="region" aria-labelledby="gtm-system-heading">
        <SystemHeading index={1} id="gtm-system-heading">GTM engineering <span className="accent-word">system</span></SystemHeading>
        <div className="flow-system">
          <div className="flow-bar">
            <span className="flow-live" aria-hidden="true" />
            <span>Signal-based GTM workflow</span>
            <span className="flow-count">{stages.length} stages</span>
          </div>
          <div className="flow" role="list" aria-label="GTM workflow stages">
            {stages.map((stage, index) => (
              <FlowNode key={stage.id} stage={stage} index={index} />
            )).flatMap((node, index) => (index === 3 ? [node, <div key="return" className="flow-return" aria-hidden="true"><span className="ret-down" /><span className="ret-across" /><span className="ret-drop" /></div>] : [node]))}
          </div>
        </div>
      </div>

      <div className="system-block" id="marketing-system" role="region" aria-labelledby="marketing-system-heading">
        <SystemHeading index={2} id="marketing-system-heading">Marketing engineering <span className="accent-word">system</span></SystemHeading>
        <div className="flow-system">
          <div className="flow-bar">
            <span className="flow-live" aria-hidden="true" />
            <span>Self-learning marketing system</span>
            <span className="flow-count">{marketingLayers.length} layers</span>
          </div>
          <div className="flow" role="list" aria-label="Marketing system layers">
            {marketingLayers.map((layer, index) => <FlowNode key={layer.id} stage={layer} index={index} />)}
            <div className="flow-loop" role="listitem">
              <span className="loop-down" aria-hidden="true" /><span className="loop-across" aria-hidden="true" /><span className="loop-up" aria-hidden="true" />
              <span className="loop-label"><span aria-hidden="true">↻ </span>Outcomes feed back into the Brain</span>
            </div>
          </div>

          <div className="system-footer">
            <div className="checkpoints" role="list" aria-label="Human approval checkpoints">
              {checkpoints.map((checkpoint, index) => (
                <div className="checkpoint" role="listitem" key={checkpoint.title}>
                  <span className="checkpoint-mark" aria-hidden="true">✓</span>
                  <div><small>Human checkpoint {index + 1}</small><strong>{checkpoint.title}</strong><p>{checkpoint.body}</p></div>
                </div>
              ))}
            </div>
            <div className="outcomes" role="list" aria-label="What the system changes">
              {outcomes.map((outcome) => (
                <div className="outcome" role="listitem" key={outcome.title}><strong>{outcome.title}</strong><p>{outcome.body}</p></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function FlowNode({ stage, index }: { stage: Stage; index: number }) {
  return (
    <article
      role="listitem"
      className={`flow-node${stage.final ? " is-final" : ""}`}
      style={{ "--i": index } as CSSProperties}
      aria-labelledby={`stage-${stage.id}`}
    >
      <div className="flow-node-top">
        <span className="flow-icon" aria-hidden="true">{stage.icon}</span>
        <span className="flow-index">{String(index + 1).padStart(2, "0")}</span>
      </div>
      <h3 id={`stage-${stage.id}`}>{stage.title}</h3>
      <p>{stage.body}</p>
      {stage.detail}
    </article>
  );
}
