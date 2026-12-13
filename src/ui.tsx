import { useState } from "react";
import type { InquiryRecord } from "./api";
import {
  CHAPTERS,
  GENERAL_SCRUTINY,
  NEEDS,
  QUESTIONS,
  SOURCES,
  arr,
  evaluateBadge,
  needsOf,
  rich,
  str,
  words,
  type Answers,
  type AnswerValue,
  type Chapter,
  type HostBrief,
  type NeedState,
  type Question,
  type ReportModel,
} from "./model";

const SHARE_TEXT =
  "I walked the Activate Your Next inquiry — people call it a quiz. About twenty-five minutes, written for the years after forty-four, and you leave with a report. https://activateyournext.com";

const SEAL_MIN: Record<string, number> = {
  work: 80,
  flow: 80,
  buried: 80,
  who: 50,
  mastery: 50,
  unspoken: 60,
};

function Mark({ className = "mark" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 64 64" aria-hidden="true">
      <circle className="arc" cx="32" cy="32" r="22" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="32" cy="32" r="2.4" fill="currentColor" />
    </svg>
  );
}

function totalPages() {
  return CHAPTERS.reduce((sum, chapter) => sum + chapter.pages.length, 0);
}

function fieldText(answers: Answers, id: string) {
  const value = answers[id];
  return typeof value === "string" ? value : "";
}

function pageNumber(ci: number, pi: number) {
  const prior = CHAPTERS.slice(0, ci).reduce((sum, chapter) => sum + chapter.pages.length, 0);
  return prior + pi + 1;
}

export function Welcome({
  resume,
  onBegin,
  onResume,
  onSample,
  onHost,
}: {
  resume: boolean;
  onBegin: () => void;
  onResume: () => void;
  onSample: () => void;
  onHost: () => void;
}) {
  return (
    <div className="welcome">
      <header className="topbar">
        <div className="brand">
          <Mark className="mark tiny" />
          <span>Activate Your Next</span>
        </div>
        <button className="textlike" onClick={onHost}>
          For the host
        </button>
      </header>
      <section className="hero">
        <div className="hero-copy">
          <p className="kicker">No Time to Waste · the years after forty-four</p>
          <h1>
            Activate
            <br />
            <em>your next.</em>
          </h1>
          <p className="deck">
            A private inquiry for people who have already spent decades at a post, and can feel that the next thing will not arrive as a job description.
          </p>
          <p className="deck quiet">
            About twenty-five minutes. Yes-or-no questions, and a few that ask for a real sentence. You leave with a report made of your own words, the public record on work and age, and a way to scrutinize whatever shows up next.
          </p>
          <div className="hero-actions">
            <button className="btn primary" onClick={onBegin}>
              Begin the inquiry
            </button>
            {resume && (
              <button className="btn ghost" onClick={onResume}>
                Continue where you left off
              </button>
            )}
            <button className="textlike" onClick={onSample}>
              Look at a sample report
            </button>
          </div>
        </div>
        <ol className="contents">
          <li className="contents-label">Seven movements</li>
          {CHAPTERS.map((chapter) => (
            <li key={chapter.id}>
              <span>{chapter.numeral}</span>
              {chapter.title}
            </li>
          ))}
        </ol>
      </section>

      <section className="band">
        <p>No pitch</p>
        <p>A report you keep</p>
        <p>Seals for real sentences</p>
      </section>

      <section className="section" id="receive">
        <p className="kicker">Who it is for</p>
        <h2>A long career can teach a person to stop mentioning what they wanted.</h2>
        <div className="split">
          <p>
            This walk is written for the years after forty-four, when you are already good at something and the wanting can have gone quiet under ordinary days. It is a safe inquiry. You may be brief. You may say you do not know. The seals are saved for answers with a little weight, so a shrug and a true sentence are not treated as the same thing.
          </p>
          <p>
            People share it as the Activate Your Next quiz. Walk it as an inquiry. Nothing in it assigns you a type, sells you a membership, or tells you what you must become. Younger readers are welcome. The language assumes a long stretch of duty is already behind you.
          </p>
        </div>
      </section>

      <section className="section">
        <p className="kicker">What you leave holding</p>
        <h2>A document serious enough to take into a real decision.</h2>
        <div className="cards">
          <article>
            <h3>Your words, in order</h3>
            <p>The report quotes you. The pattern is drawn from what you actually said, including the sentence you had not said out loud.</p>
          </article>
          <article>
            <h3>Categories of a next</h3>
            <p>Mastery in a new room, making, care, voice, handing a standard on, a new competence, conversation-based work, or dignified work with a floor.</p>
          </article>
          <article>
            <h3>The public record</h3>
            <p>Bureau of Labor Statistics projections and Census-based labor research, set beside your answers so a mood has to face a fact.</p>
          </article>
          <article>
            <h3>A way to scrutinize</h3>
            <p>Questions you can ask of any offer — a job, a studio, a board, a “be your own boss” invitation — before it touches your household.</p>
          </article>
        </div>
        <figure className="sheet-preview">
          <figcaption>A report reads like this. The words will be yours.</figcaption>
          <blockquote>
            “I am not finished being useful, and I do not want the next useful thing to cost me the people I stayed for.”
          </blockquote>
          <p className="sheet-meta">Primary · Hand a standard on</p>
        </figure>
      </section>

      <section className="section">
        <p className="kicker">The ideas behind your report</p>
        <h2>Used gently, and only where your answers invite them.</h2>
        <ul className="lens-index">
          <li><strong>Erik Erikson</strong><span>These years ask you to be of use, or to stall.</span></li>
          <li><strong>Albert Bandura</strong><span>People rarely attempt what they believe they cannot do.</span></li>
          <li><strong>The Five-Factor tradition</strong><span>A reading of temperament. Not a label, not a percentile.</span></li>
          <li><strong>Deci and Ryan</strong><span>Freedom, competence, and people you care about.</span></li>
          <li><strong>Mihaly Csikszentmihalyi</strong><span>The hour you lose track of is evidence.</span></li>
          <li><strong>Viktor Frankl</strong><span>Meaning is a condition, not a luxury.</span></li>
          <li><strong>Carl Jung</strong><span>The afternoon of life has a different program.</span></li>
          <li><strong>Earl Nightingale</strong><span>Attention rehearses the life you get.</span></li>
          <li><strong>Tony Robbins</strong><span>A coaching map of six needs, named as such.</span></li>
          <li><strong>Sigmund Freud</strong><span>A wish you retired may still be running.</span></li>
          <li><strong>Abraham Maslow</strong><span>Past achievement, toward something larger.</span></li>
          <li><strong>Richard Branson</strong><span>A venture has to leave someone better off.</span></li>
        </ul>
        <h3 className="subhead">How a next chapter gets built</h3>
        <ul className="lens-index">
          <li><strong>Peter Drucker</strong><span>Strengths, values, belonging, and contribution.</span></li>
          <li><strong>Charles Handy</strong><span>Start the next curve while the first still has life.</span></li>
          <li><strong>Arthur Brooks</strong><span>Later strength is wisdom, teaching, and connection.</span></li>
          <li><strong>Herminia Ibarra</strong><span>Try a possible self before you rename your life.</span></li>
          <li><strong>William Bridges</strong><span>The middle of a change is a real place.</span></li>
          <li><strong>Richard Leider</strong><span>Unpack the life, and pack again with purpose.</span></li>
          <li><strong>Marshall Goldsmith</strong><span>What got you here may not be what gets you there.</span></li>
          <li><strong>James Clear</strong><span>A new life is an ordinary Tuesday, repeated.</span></li>
          <li><strong>John Maxwell</strong><span>Influence that grows other people.</span></li>
          <li><strong>Chip Conley</strong><span>Wisdom, with a beginner’s curiosity.</span></li>
          <li><strong>Marc Freedman</strong><span>An encore that puts experience to use.</span></li>
          <li><strong>Burnett and Evans</strong><span>Prototype the life before you bet the household.</span></li>
        </ul>
      </section>

      <section className="close">
        <h2>Begin when you have a quiet half hour.</h2>
        <button className="btn primary" onClick={onBegin}>
          Begin the inquiry
        </button>
      </section>
      <footer className="colophon">
        <span>Activate Your Next</span>
        <span>An inquiry in the spirit of No Time to Waste</span>
        <button className="textlike" onClick={onHost}>
          Host ledger
        </button>
      </footer>
    </div>
  );
}

export function Preface({
  checked,
  onCheck,
  onBack,
  onBegin,
  note,
}: {
  checked: boolean;
  onCheck: (yes: boolean) => void;
  onBack: () => void;
  onBegin: () => void;
  note: string;
}) {
  return (
    <main className="solo" id="main">
      <header className="topbar">
        <div className="brand">
          <Mark className="mark tiny" />
          <span>Before you begin</span>
        </div>
      </header>
      <article className="measure rise">
        <p className="kicker">Before we begin</p>
        <h2>About twenty-five minutes, if you tell the truth.</h2>
        <p>
          There are seven short movements. Some questions are a simple yes or no. The ones that matter ask you to write a little. You can go back at any time. Your place is kept on this device.
        </p>
        <p>
          Along the way, seals are given for answers with a little weight — a specific hour, a named person, something you are good at, said plainly. A short answer can still continue. It simply waits on the seal until you feel like saying more.
        </p>
        <p>
          At the end you receive a report. It quotes you. It sets what you wrote beside labor statistics, a few ideas about adult development, and the practical strategies people use to build a next chapter. It is a reflection you can argue with. It is not a clinical test, not a personality label, and not an offer of income or membership.
        </p>
        <p>
          A copy of your answers is kept for the host of this inquiry, so the conversation can continue from what you actually wrote. It is not sold. If you ask for an hour with a second mind, that request sits beside your words. If you do not ask, you still receive the full report.
        </p>
        <label className="consent">
          <input type="checkbox" checked={checked} onChange={(event) => onCheck(event.target.checked)} />
          <span>I understand that my answers are kept for me and for the host, and that the report is a reflection — sourced, personal, and not a clinical instrument.</span>
        </label>
        {note && (
          <p className="note" role="status">
            {note}
          </p>
        )}
        <div className="nav">
          <button className="btn ghost" onClick={onBack}>
            Back
          </button>
          <button className="btn primary" onClick={onBegin}>
            I am ready
          </button>
        </div>
      </article>
    </main>
  );
}

function Field({
  question,
  solo,
  answers,
  setAnswer,
  onAdvance,
}: {
  question: Question;
  solo: boolean;
  answers: Answers;
  setAnswer: (id: string, value: AnswerValue) => void;
  onAdvance: () => void;
}) {
  const aside = "aside" in question ? question.aside : undefined;
  const label = question.label;
  const headingId = `q-${question.id}`;
  return (
    <div className={solo ? "field solo" : "field"} role="group" aria-labelledby={headingId}>
      {solo ? (
        <h2 id={headingId}>{question.prompt}</h2>
      ) : (
        <h3 id={headingId}>{label || question.prompt}</h3>
      )}
      {!solo && label && <p className="subprompt">{question.prompt}</p>}
      {aside && <p className="aside">{aside}</p>}
      {question.kind === "short" && (
        <input
          className={question.id === "name" ? "name" : "line"}
          value={fieldText(answers, question.id)}
          placeholder={question.placeholder}
          autoComplete={question.input === "email" ? "email" : "name"}
          inputMode={question.input === "email" ? "email" : "text"}
          aria-label={question.prompt}
          onChange={(event) => setAnswer(question.id, event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter") onAdvance();
          }}
        />
      )}
      {question.kind === "open" && (
        <>
          <textarea
            value={fieldText(answers, question.id)}
            placeholder={question.placeholder}
            aria-label={question.prompt}
            rows={6}
            onChange={(event) => setAnswer(question.id, event.target.value)}
          />
          {SEAL_MIN[question.id] && (
            <p className="wordcount">
              {words(str(answers, question.id))} words
              {rich(str(answers, question.id), SEAL_MIN[question.id]) ? " · enough for a seal" : " · a few more specific words will earn a seal"}
            </p>
          )}
        </>
      )}
      {question.kind === "choice" && (
        <div className="choice-grid" role="radiogroup" aria-labelledby={headingId}>
          {question.options.map((option) => {
            const on = str(answers, question.id) === option.id;
            return (
              <button key={option.id} className={on ? "choice is-on" : "choice"} role="radio" aria-checked={on} onClick={() => setAnswer(question.id, option.id)}>
                <span>{option.label}</span>
                {option.note && <small>{option.note}</small>}
              </button>
            );
          })}
        </div>
      )}
      {question.kind === "multi" && (
        <div className="choice-grid">
          {question.options.map((option) => {
            const selected = arr(answers, question.id);
            const on = selected.includes(option.id);
            return (
              <button
                key={option.id}
                className={on ? "choice is-on" : "choice"}
                aria-pressed={on}
                onClick={() =>
                  setAnswer(
                    question.id,
                    on ? selected.filter((item) => item !== option.id) : [...selected, option.id],
                  )
                }
              >
                <span>{option.label}</span>
                {option.note && <small>{option.note}</small>}
              </button>
            );
          })}
        </div>
      )}
      {question.kind === "scale" && (
        <div className="scale" role="radiogroup" aria-labelledby={headingId}>
          {[1, 2, 3, 4, 5].map((n) => {
            const on = str(answers, question.id) === String(n);
            return (
              <button key={n} className={on ? "scale-n is-on" : "scale-n"} role="radio" aria-checked={on} onClick={() => setAnswer(question.id, String(n))}>
                {n}
              </button>
            );
          })}
          <span className="scale-low">{question.low}</span>
          <span className="scale-high">{question.high}</span>
        </div>
      )}
      {question.kind === "needs" && (
        <div className="needs">
          {NEEDS.map((need) => {
            const current = needsOf(answers)[need.id];
            return (
              <div className="need" key={need.id}>
                <div>
                  <strong>{need.name}</strong>
                  <em>{need.line}</em>
                </div>
                <div className="segment" role="radiogroup" aria-label={need.name}>
                  {(["fed", "quiet", "hungry"] as NeedState[]).map((state) => (
                    <button
                      key={state}
                      className={current === state ? "is-on" : ""}
                      role="radio"
                      aria-checked={current === state}
                      onClick={() => {
                        const next: Record<string, NeedState> = {};
                        for (const [key, value] of Object.entries(needsOf(answers))) {
                          if (value) next[key] = value;
                        }
                        next[need.id] = state;
                        setAnswer("needs", next);
                      }}
                    >
                      {state}
                    </button>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export function InquiryScreen({
  answers,
  setAnswer,
  ci,
  pi,
  furthest,
  finished,
  note,
  onGoto,
  onReport,
  onBack,
  onNext,
  onReset,
  onHost,
}: {
  answers: Answers;
  setAnswer: (id: string, value: AnswerValue) => void;
  ci: number;
  pi: number;
  furthest: number;
  finished: boolean;
  note: string;
  onGoto: (ci: number) => void;
  onReport: () => void;
  onBack: () => void;
  onNext: () => void;
  onReset: () => void;
  onHost: () => void;
}) {
  const chapter = CHAPTERS[ci];
  const page = chapter.pages[pi];
  const questions = page.questions.map((id) => QUESTIONS[id]);
  const solo = questions.length === 1 && !page.title;
  const last = ci === CHAPTERS.length - 1 && pi === chapter.pages.length - 1;
  const current = pageNumber(ci, pi);
  const total = totalPages();
  const [armReset, setArmReset] = useState(false);

  return (
    <div className="inquiry">
      <aside className="rail">
        <div className="brand">
          <Mark className="mark tiny" />
          <span>Activate Your Next</span>
        </div>
        <nav aria-label="Movements">
          {CHAPTERS.map((item, index) => {
            const earned = evaluateBadge(item.id, answers);
            return (
              <button key={item.id} className={index === ci ? "rail-item is-on" : "rail-item"} disabled={index > furthest} onClick={() => onGoto(index)}>
                <span>{item.numeral}</span>
                <span>{item.title}</span>
                {earned && <i aria-label="Seal earned" />}
              </button>
            );
          })}
        </nav>
        <div className="rail-foot">
          {finished && (
            <button className="textlike" onClick={onReport}>
              Your report
            </button>
          )}
          <button className="textlike" onClick={() => (armReset ? onReset() : setArmReset(true))}>
            {armReset ? "Confirm start over" : "Start over"}
          </button>
          <button className="textlike" onClick={onHost}>
            Host ledger
          </button>
        </div>
      </aside>
      <main className="stage" id="main">
        <p className="progress" aria-hidden="true">
          <span style={{ width: `${(current / total) * 100}%` }} />
        </p>
        <article className="rise" key={`${ci}-${pi}`}>
          <p className="kicker">
            {chapter.numeral} · {chapter.title}
            <span className="count">
              {current} of {total}
            </span>
          </p>
          {page.epigraph && <p className="epigraph">{page.epigraph}</p>}
          {page.title && <h2 className="page-title">{page.title}</h2>}
          {questions.map((question) => (
            <Field key={question.id} question={question} solo={solo} answers={answers} setAnswer={setAnswer} onAdvance={onNext} />
          ))}
          {note && (
            <p className="note" role="status">
              {note}
            </p>
          )}
          <div className="nav">
            <button className="btn ghost" onClick={onBack}>
              Back
            </button>
            <button className="btn primary" onClick={onNext}>
              {last ? "Prepare my report" : "Continue"}
            </button>
          </div>
          <p className="whisper">Your place is kept on this device. Take the time the sentence needs.</p>
        </article>
      </main>
    </div>
  );
}

export function SealScreen({
  chapter,
  earned,
  onReturn,
  onContinue,
}: {
  chapter: Chapter;
  earned: boolean;
  onReturn: () => void;
  onContinue: () => void;
}) {
  return (
    <main className="seal-moment" id="main">
      <div className="rise">
        <Mark className={earned ? "mark draw" : "mark ghost"} />
        <p className="kicker">{earned ? "Seal earned" : "Seal withheld"}</p>
        <h2>{chapter.badge}</h2>
        <p className="seal-line">{earned ? chapter.earned : chapter.withheld}</p>
        {!earned && chapter.withheld && <p className="aside">You can keep going. Nothing is lost. Come back whenever you want, and the seal will still be here.</p>}
        <div className="nav center">
          {!earned && chapter.id !== "shape" && (
            <button className="btn primary" onClick={onReturn}>
              Return and say more
            </button>
          )}
          <button className={earned || chapter.id === "shape" ? "btn primary" : "btn ghost"} onClick={onContinue}>
            {earned ? "Carry it forward" : "Continue without this seal"}
          </button>
        </div>
      </div>
    </main>
  );
}

export function WitnessScreen({ onContinue }: { onContinue: () => void }) {
  return (
    <main className="seal-moment" id="main">
      <div className="rise">
        <Mark className="mark draw" />
        <p className="kicker">The last seal</p>
        <h2>Witness</h2>
        <p className="seal-line">Six seals. You stayed with the questions long enough to be read closely. This one is for the willingness, not for a single answer.</p>
        <div className="nav center">
          <button className="btn primary" onClick={onContinue}>
            Read my report
          </button>
        </div>
      </div>
    </main>
  );
}

async function shareReport() {
  if (navigator.share) {
    try {
      await navigator.share({ title: "Activate Your Next", text: SHARE_TEXT, url: "https://activateyournext.com" });
      return;
    } catch {
      /* fall through to copy */
    }
  }
  await navigator.clipboard.writeText(SHARE_TEXT);
}

export function ReportScreen({
  model,
  saveState,
  sample,
  onRevise,
  onHome,
  onRetry,
  onCloseSample,
  addendum,
}: {
  model: ReportModel;
  saveState?: "idle" | "saved" | "local";
  sample?: boolean;
  onRevise?: () => void;
  onHome?: () => void;
  onRetry?: () => void;
  onCloseSample?: () => void;
  addendum?: HostBrief | null;
}) {
  const [copied, setCopied] = useState(false);
  const [shareNote, setShareNote] = useState("");
  return (
    <article className="report" id="main">
      <header className="topbar noprint">
        <div className="brand">
          <Mark className="mark tiny" />
          <span>{sample ? "Sample report" : "Your report"}</span>
        </div>
        <div className="top-actions">
          {onCloseSample && (
            <button className="btn ghost" onClick={onCloseSample}>
              Back
            </button>
          )}
          {onHome && (
            <button className="textlike" onClick={onHome}>
              Home
            </button>
          )}
          {onRevise && (
            <button className="textlike" onClick={onRevise}>
              Revise answers
            </button>
          )}
          <button className="btn ghost" onClick={() => window.print()}>
            Print or save as PDF
          </button>
        </div>
      </header>
      {sample && <p className="banner noprint">This is a sample, written to show the form. Your report will quote you.</p>}
      {addendum && (
        <section className="addendum">
          <p className="kicker">Host addendum · not part of their document</p>
          <h2>{addendum.fitLabel}</h2>
          <p>{addendum.posture}</p>
          {addendum.reasons.length > 0 && (
            <>
              <h3>Why the pattern appeared</h3>
              <ul>
                {addendum.reasons.map((reason) => (
                  <li key={reason}>{reason}</li>
                ))}
              </ul>
            </>
          )}
          {addendum.cautions.length > 0 && (
            <>
              <h3>Before you write</h3>
              <ul>
                {addendum.cautions.map((reason) => (
                  <li key={reason}>{reason}</li>
                ))}
              </ul>
            </>
          )}
          <h3>If you send anything</h3>
          <blockquote>{addendum.opener}</blockquote>
          <button
            className="btn ghost noprint"
            onClick={() => {
              void navigator.clipboard.writeText(addendum.opener);
              setCopied(true);
            }}
          >
            {copied ? "Copied" : "Copy the note"}
          </button>
          <ol className="score-list">
            {addendum.scores.map((score) => (
              <li key={score.id}>
                <span>{score.title}</span>
                <b>{score.score}</b>
              </li>
            ))}
          </ol>
        </section>
      )}
      <header className="report-cover">
        <p className="kicker">Activate Your Next</p>
        <h1>{model.name}</h1>
        <p className="dateline">
          {model.dateLabel} · Reading: {model.firmness}
          {model.witness ? " · Witness" : ""}
        </p>
        <p>{model.firmnessNote}</p>
      </header>
      {model.movedBy && (
        <blockquote className="pull">
          At this point in my life, I am most moved by {model.movedBy.replace(/^I am most moved by\s+/i, "")}
        </blockquote>
      )}
      <section className="outcome" aria-label="Your reading">
        <p className="kicker">The reading</p>
        <h2>Likelihood of success</h2>
        <p className="likelihood">
          <strong>{model.outcome.likelihood}</strong>
          <span>out of 100</span>
        </p>
        <p className="band">{model.outcome.band}</p>
        <p>{model.outcome.summary}</p>
        <h3>How this number was reached</h3>
        <ol className="thought">
          {model.outcome.thought.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ol>
        <div className="swot">
          <article>
            <h3>Strengths</h3>
            {model.outcome.strengths.map((point) => (
              <p key={point.heading}>
                <strong>{point.heading}.</strong> {point.text}
              </p>
            ))}
          </article>
          <article>
            <h3>Weaknesses</h3>
            {model.outcome.weaknesses.map((point) => (
              <p key={point.heading}>
                <strong>{point.heading}.</strong> {point.text}
              </p>
            ))}
          </article>
          <article>
            <h3>Opportunities</h3>
            {model.outcome.opportunities.map((point) => (
              <p key={point.heading}>
                <strong>{point.heading}.</strong> {point.text}
              </p>
            ))}
          </article>
          <article>
            <h3>Threats</h3>
            {model.outcome.threats.map((point) => (
              <p key={point.heading}>
                <strong>{point.heading}.</strong> {point.text}
              </p>
            ))}
          </article>
        </div>
      </section>
      <section>
        <p className="kicker">How to read this</p>
        <p>
          This is a letter made from your answers. It reads them through a few ideas that have earned their place — Erikson on being of use in these years, Bandura on trusting that you can learn, the public numbers on how people your age actually work, and a practical strategy for building the next chapter. Where the writing was thin, the reading says so. Take it into a decision as a second mind. Argue with it.
        </p>
        {model.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        {model.portfolio && <p>Two centers of gravity showed up together. A portfolio is a respectable form of next. Most later lives are not one clean noun.</p>}
      </section>
      <section>
        <p className="kicker">What is asking to be next</p>
        {model.paths.map((path) => (
          <article className="path" key={path.id}>
            <p className="weight">{path.weight}</p>
            <h2>{path.title}</h2>
            <p className="dek">{path.dek}</p>
            <h3>Why it surfaced</h3>
            <p>{path.why}</p>
            <h3>What the public record says</h3>
            <p>{path.record}</p>
            <h3>How to scrutinize it</h3>
            <ul>
              {path.scrutiny.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <h3>Twenty-one days</h3>
            <p>{path.experiment}</p>
          </article>
        ))}
      </section>
      {model.held && (
        <section className="held">
          <p className="kicker">A pattern that appeared, and should wait</p>
          <h2>{model.held.title}</h2>
          <p>{model.held.why}</p>
          {model.heldReasons.map((reason) => (
            <p key={reason}>{reason}</p>
          ))}
          <p>{model.held.record}</p>
          <ul>
            {model.held.scrutiny.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
      )}
      <section>
        <p className="kicker">Any offer, before it enters the house</p>
        <ul>
          {GENERAL_SCRUTINY.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <p>Numbers in this document are national. When a number matters to a real decision, look up the current Occupational Outlook for your own state. A projection is not a promise of local demand.</p>
      </section>
      <section>
        <p className="kicker">Temperament, in plain language</p>
        <p>
          These notes borrow the five broad traits used in modern personality research. They are a reading of what you just said. No percentile is claimed, and no inventory was administered.
        </p>
        <div className="temper">
          {model.temperament.map((note) => (
            <article key={note.trait}>
              <h3>{note.trait}</h3>
              <p>{note.reading}</p>
            </article>
          ))}
        </div>
      </section>
      <section>
        <p className="kicker">The lenses, in proportion</p>
        {model.lenses.map((lens) => (
          <article key={lens.name} className="lens">
            <h3>{lens.name}</h3>
            <p>{lens.text}</p>
          </article>
        ))}
        {model.also.length > 0 && (
          <p className="also">
            Also on the table: {model.also.join(" · ")}.
          </p>
        )}
      </section>
      <section>
        <p className="kicker">How a next chapter is built</p>
        <p>
          These are practical strategies for a life that already has a long chapter behind it. Four of them fit what you wrote. The others stay nearby, in case a later reading wants them.
        </p>
        {model.strategies.map((lens) => (
          <article key={lens.name} className="lens">
            <h3>{lens.name}</h3>
            <p>{lens.text}</p>
          </article>
        ))}
        {model.strategyAlso.length > 0 && (
          <p className="also">
            Also nearby: {model.strategyAlso.join(" · ")}.
          </p>
        )}
      </section>
      <section>
        <p className="kicker">Seals</p>
        <ul className="seal-row">
          {model.seals.map((seal) => (
            <li key={seal.id} className={seal.earned ? "earned" : "quiet"}>
              <Mark className="mark tiny" />
              <strong>{seal.name}</strong>
              <span>{seal.earned ? seal.line : "Not yet"}</span>
            </li>
          ))}
          <li className={model.witness ? "earned" : "quiet"}>
            <Mark className="mark tiny" />
            <strong>Witness</strong>
            <span>{model.witness ? "You stayed long enough to be read closely." : "Reserved for the full set of writing seals."}</span>
          </li>
        </ul>
      </section>
      <section className="sources">
        <p className="kicker">Sources</p>
        <ol>
          {SOURCES.map((source) => (
            <li key={source}>{source}</li>
          ))}
        </ol>
        <p className="colophon-line">
          Prepared for {model.name}. Activate Your Next. A reflection for private use. Not for resale. Not a clinical assessment. Not an offer of employment, income, or membership in any organization.
        </p>
      </section>
      {!sample && !addendum && (
        <footer className="report-end noprint">
          {saveState === "saved" && <p>A copy is held for you on this device, and for the host.</p>}
          {saveState === "local" && (
            <p>
              Your report is ready here. The host copy could not be stored — the server was not running.{" "}
              <button className="textlike" onClick={onRetry}>
                Try again
              </button>
            </p>
          )}
          <button
            className="btn primary"
            onClick={() => {
              void shareReport().then(() => setShareNote("The invitation is copied. It does not include your answers."));
            }}
          >
            Share the inquiry
          </button>
          {shareNote && <p>{shareNote}</p>}
        </footer>
      )}
    </article>
  );
}

const FIT_ORDER = { strong: 0, possible: 1, hold: 2, none: 3 };

export function HostScreen({
  hostKey,
  rows,
  error,
  active,
  onKey,
  onOpen,
  onClose,
  onBack,
  onStatus,
  onDelete,
  onPractice,
  dev,
  briefFor,
  reportFor,
}: {
  hostKey: string;
  rows: InquiryRecord[] | null;
  error: string;
  active: InquiryRecord | null;
  onKey: (key: string) => void;
  onOpen: (id: string) => void;
  onClose: () => void;
  onBack: () => void;
  onStatus: (id: string, status: InquiryRecord["status"]) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
  onPractice: () => void;
  dev: boolean;
  briefFor: (row: InquiryRecord) => HostBrief;
  reportFor: (row: InquiryRecord) => ReportModel;
}) {
  const [draftKey, setDraftKey] = useState(hostKey);
  const [armed, setArmed] = useState(false);
  const sorted = (rows || [])
    .map((row) => ({ row, brief: briefFor(row) }))
    .sort((a, b) => FIT_ORDER[a.brief.fit] - FIT_ORDER[b.brief.fit] || (a.row.updatedAt < b.row.updatedAt ? 1 : -1));

  return (
    <main className="host" id="main">
      <header className="topbar">
        <div className="brand">
          <Mark className="mark tiny" />
          <span>Host ledger</span>
        </div>
        <button className="textlike" onClick={onBack}>
          Back to the inquiry
        </button>
      </header>
      {!rows && (
        <section className="measure">
          <p className="kicker">Private</p>
          <h2>The ledger is for the host of this inquiry.</h2>
          <p>Participants never see this page. The judgment here is about whether a conversation would be a fair use of their trust.</p>
          <form
            onSubmit={(event) => {
              event.preventDefault();
              onKey(draftKey);
            }}
          >
            <input className="line" type="password" value={draftKey} aria-label="Host key" placeholder="Host key" onChange={(event) => setDraftKey(event.target.value)} />
            <div className="nav">
              <button className="btn primary" type="submit">
                Open the ledger
              </button>
            </div>
          </form>
          {error && <p className="note">{error}</p>}
        </section>
      )}
      {rows && !active && (
        <section className="ledger">
          <div className="ledger-head">
            <div>
              <p className="kicker">People who finished</p>
              <h2>{rows.length === 0 ? "The ledger is quiet." : `${rows.length} ${rows.length === 1 ? "inquiry" : "inquiries"}`}</h2>
            </div>
            <div className="top-actions">
              {dev && (
                <button className="btn ghost" onClick={onPractice}>
                  File a practice entry
                </button>
              )}
              <button
                className="btn ghost"
                onClick={() => {
                  const blob = new Blob([JSON.stringify(rows, null, 2)], { type: "application/json" });
                  const url = URL.createObjectURL(blob);
                  const link = document.createElement("a");
                  link.href = url;
                  link.download = "activate-your-next-ledger.json";
                  link.click();
                  URL.revokeObjectURL(url);
                }}
              >
                Export
              </button>
            </div>
          </div>
          {rows.length === 0 && <p>When someone finishes on this server, their inquiry will wait here. Read it before you decide to write.</p>}
          <ul className="ledger-list">
            {sorted.map(({ row, brief }) => (
              <li key={row.id}>
                <button onClick={() => onOpen(row.id)}>
                  <span className={`fit ${brief.fit}`}>{brief.fitLabel}</span>
                  <strong>{row.name || "Unnamed"}</strong>
                  <em>{new Date(row.updatedAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}</em>
                  <span className="ask">{row.willing === "yes" ? "Asked for an hour" : "Did not ask"}</span>
                  <span className="status">{row.status}</span>
                </button>
              </li>
            ))}
          </ul>
        </section>
      )}
      {rows && active && (
        <section>
          <div className="nav noprint">
            <button className="btn ghost" onClick={onClose}>
              All inquiries
            </button>
            {(["noted", "invited", "closed"] as const).map((status) => (
              <button key={status} className="btn ghost" onClick={() => void onStatus(active.id, status)}>
                Mark {status}
              </button>
            ))}
            <button className="btn ghost" onClick={() => (armed ? void onDelete(active.id) : setArmed(true))}>
              {armed ? "Confirm removal" : "Remove"}
            </button>
          </div>
          <ReportScreen model={reportFor(active)} addendum={briefFor(active)} />
        </section>
      )}
    </main>
  );
}
