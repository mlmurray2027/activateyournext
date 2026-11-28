import { useEffect, useMemo, useRef, useState } from "react";
import { deleteInquiry, getHostKey, loadInquiries, patchInquiry, saveInquiry, setHostKey, type InquiryRecord } from "./api";
import {
  CHAPTERS,
  arr,
  buildBrief,
  buildReport,
  evaluateBadge,
  pageError,
  sampleInvite,
  sampleReader,
  str,
  witnessEarned,
  type Answers,
  type AnswerValue,
} from "./model";
import { HostScreen, InquiryScreen, Preface, ReportScreen, SealScreen, Welcome, WitnessScreen } from "./ui";

type Phase =
  | { t: "welcome" }
  | { t: "preface" }
  | { t: "page"; ci: number; pi: number }
  | { t: "seal"; ci: number }
  | { t: "witness" }
  | { t: "report" }
  | { t: "sample" }
  | { t: "host" };

interface Draft {
  answers: Answers;
  phase: Phase;
  furthest: number;
  finished: boolean;
  bookmark: Phase;
}

const DRAFT_KEY = "ayn-draft";

function blank(): Draft {
  return { answers: {}, phase: { t: "welcome" }, furthest: 0, finished: false, bookmark: { t: "welcome" } };
}

function loadDraft(): Draft {
  try {
    const raw = localStorage.getItem(DRAFT_KEY);
    if (!raw) return blank();
    const parsed = JSON.parse(raw) as Partial<Draft>;
    const phase = parsed.phase;
    if (!phase || phase.t === "host" || phase.t === "sample") return { ...blank(), answers: parsed.answers || {} };
    if (phase.t === "page" && (!CHAPTERS[phase.ci] || !CHAPTERS[phase.ci].pages[phase.pi])) return blank();
    if (phase.t === "seal" && !CHAPTERS[phase.ci]) return blank();
    const bookmark = parsed.bookmark && parsed.bookmark.t !== "host" && parsed.bookmark.t !== "sample" ? parsed.bookmark : phase;
    return {
      answers: parsed.answers || {},
      phase,
      furthest: typeof parsed.furthest === "number" ? parsed.furthest : 0,
      finished: Boolean(parsed.finished),
      bookmark,
    };
  } catch {
    return blank();
  }
}

function meta() {
  let id = localStorage.getItem("ayn-id");
  if (!id) {
    id = crypto.randomUUID();
    localStorage.setItem("ayn-id", id);
  }
  let createdAt = localStorage.getItem("ayn-created");
  if (!createdAt) {
    createdAt = new Date().toISOString();
    localStorage.setItem("ayn-created", createdAt);
  }
  return { id, createdAt };
}

export function App() {
  const initial = useMemo(loadDraft, []);
  const [answers, setAnswers] = useState<Answers>(initial.answers);
  const [phase, setPhase] = useState<Phase>(location.hash === "#host" ? { t: "host" } : initial.phase);
  const [furthest, setFurthest] = useState(initial.furthest);
  const [finished, setFinished] = useState(initial.finished);
  const [bookmark, setBookmark] = useState<Phase>(initial.bookmark);
  const [note, setNote] = useState("");
  const [saveState, setSaveState] = useState<"idle" | "saved" | "local">("idle");
  const [hostKey, setHostKeyState] = useState(getHostKey);
  const [rows, setRows] = useState<InquiryRecord[] | null>(null);
  const [hostError, setHostError] = useState("");
  const [activeId, setActiveId] = useState<string | null>(null);
  const returnPhase = useRef<Phase>({ t: "welcome" });

  useEffect(() => {
    if (phase.t === "host" || phase.t === "sample") return;
    localStorage.setItem(DRAFT_KEY, JSON.stringify({ answers, phase, furthest, finished, bookmark }));
  }, [answers, phase, furthest, finished, bookmark]);

  useEffect(() => {
    const titles: Record<Phase["t"], string> = {
      welcome: "Activate Your Next",
      preface: "Before you begin · Activate Your Next",
      page: "The inquiry · Activate Your Next",
      seal: "A seal · Activate Your Next",
      witness: "Witness · Activate Your Next",
      report: "Your report · Activate Your Next",
      sample: "A sample report · Activate Your Next",
      host: "Host ledger · Activate Your Next",
    };
    document.title = titles[phase.t];
    window.scrollTo(0, 0);
  }, [phase]);

  useEffect(() => {
    const onHash = () => {
      if (location.hash === "#host") setPhase({ t: "host" });
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  function setAnswer(id: string, value: AnswerValue) {
    setAnswers((current) => ({ ...current, [id]: value }));
    setNote("");
  }

  function remember(next: Phase) {
    if (next.t === "page" || next.t === "seal" || next.t === "witness" || next.t === "report" || next.t === "preface") {
      setBookmark(next);
    }
  }

  function go(ci: number, pi: number) {
    const next: Phase = { t: "page", ci, pi };
    setPhase(next);
    remember(next);
    setFurthest((current) => Math.max(current, ci));
    setNote("");
  }

  function forward() {
    if (phase.t !== "page") return;
    const chapter = CHAPTERS[phase.ci];
    const page = chapter.pages[phase.pi];
    const problem = pageError(page.questions, answers);
    if (problem) {
      setNote(problem);
      return;
    }
    if (phase.pi < chapter.pages.length - 1) {
      go(phase.ci, phase.pi + 1);
      return;
    }
    const next: Phase = { t: "seal", ci: phase.ci };
    setPhase(next);
    remember(next);
  }

  function back() {
    setNote("");
    if (phase.t === "preface") {
      setPhase({ t: "welcome" });
      return;
    }
    if (phase.t === "witness") {
      setPhase({ t: "seal", ci: CHAPTERS.length - 1 });
      return;
    }
    if (phase.t === "seal") {
      const chapter = CHAPTERS[phase.ci];
      go(phase.ci, chapter.pages.length - 1);
      return;
    }
    if (phase.t !== "page") return;
    if (phase.pi > 0) {
      go(phase.ci, phase.pi - 1);
      return;
    }
    if (phase.ci === 0) {
      setPhase({ t: "preface" });
      return;
    }
    const previous = CHAPTERS[phase.ci - 1];
    go(phase.ci - 1, previous.pages.length - 1);
  }

  async function openReport() {
    setFinished(true);
    setFurthest(CHAPTERS.length - 1);
    const next: Phase = { t: "report" };
    setPhase(next);
    remember(next);
    const { id, createdAt } = meta();
    try {
      await saveInquiry({
        id,
        createdAt,
        updatedAt: new Date().toISOString(),
        name: str(answers, "name"),
        email: str(answers, "email"),
        willing: str(answers, "willing"),
        status: "new",
        answers,
      });
      setSaveState("saved");
    } catch {
      setSaveState("local");
    }
  }

  function afterSeal() {
    if (phase.t !== "seal") return;
    if (phase.ci < CHAPTERS.length - 1) {
      go(phase.ci + 1, 0);
      return;
    }
    if (witnessEarned(answers)) {
      const next: Phase = { t: "witness" };
      setPhase(next);
      remember(next);
    } else void openReport();
  }

  function reset() {
    localStorage.removeItem(DRAFT_KEY);
    localStorage.setItem("ayn-id", crypto.randomUUID());
    localStorage.setItem("ayn-created", new Date().toISOString());
    setAnswers({});
    setPhase({ t: "welcome" });
    setBookmark({ t: "welcome" });
    setFurthest(0);
    setFinished(false);
    setNote("");
    setSaveState("idle");
  }

  async function refreshHost(key = hostKey) {
    setHostError("");
    try {
      setRows(await loadInquiries(key));
    } catch (error) {
      setRows(null);
      setHostError(error instanceof Error && error.message === "key" ? "That key does not open the ledger." : "The ledger could not be opened. Is the site running?");
    }
  }

  async function filePractice() {
    const now = new Date().toISOString();
    await saveInquiry({
      id: crypto.randomUUID(),
      createdAt: now,
      updatedAt: now,
      name: str(sampleInvite, "name"),
      email: str(sampleInvite, "email"),
      willing: str(sampleInvite, "willing"),
      status: "new",
      answers: sampleInvite,
    });
    await refreshHost();
  }

  const report = useMemo(() => (phase.t === "report" ? buildReport(answers) : null), [phase, answers]);
  const sample = useMemo(() => (phase.t === "sample" ? buildReport(sampleReader) : null), [phase]);

  return (
    <>
      {phase.t === "welcome" && (
        <Welcome
          resume={finished || furthest > 0 || Object.keys(answers).length > 0}
          onBegin={() => setPhase({ t: "preface" })}
          onResume={() => {
            if (bookmark.t !== "welcome") setPhase(bookmark);
            else if (finished) setPhase({ t: "report" });
            else if (furthest > 0) setPhase({ t: "page", ci: furthest, pi: 0 });
            else setPhase({ t: "preface" });
          }}
          onSample={() => {
            returnPhase.current = phase;
            setPhase({ t: "sample" });
          }}
          onHost={() => {
            location.hash = "host";
            setPhase({ t: "host" });
          }}
        />
      )}
      {phase.t === "preface" && (
        <Preface
          checked={str(answers, "consent") === "yes"}
          onCheck={(yes) => setAnswer("consent", yes ? "yes" : "")}
          onBack={back}
          onBegin={() => {
            if (str(answers, "consent") !== "yes") {
              setNote("The inquiry starts once that sentence is true for you.");
              return;
            }
            go(0, 0);
          }}
          note={note}
        />
      )}
      {phase.t === "page" && (
        <InquiryScreen
          answers={answers}
          setAnswer={setAnswer}
          ci={phase.ci}
          pi={phase.pi}
          furthest={furthest}
          finished={finished}
          note={note}
          onGoto={(ci) => go(ci, 0)}
          onReport={() => void openReport()}
          onBack={back}
          onNext={forward}
          onReset={reset}
          onHost={() => {
            location.hash = "host";
            setPhase({ t: "host" });
          }}
        />
      )}
      {phase.t === "seal" && (
        <SealScreen
          chapter={CHAPTERS[phase.ci]}
          earned={evaluateBadge(CHAPTERS[phase.ci].id, answers)}
          onReturn={() => {
            const backTo = [2, 2, 0, 1, 1, 0, 1][phase.ci] ?? 0;
            if (phase.ci === 1 && arr(answers, "motives").length < 2) {
              go(1, 0);
              return;
            }
            go(phase.ci, backTo);
          }}
          onContinue={afterSeal}
        />
      )}
      {phase.t === "witness" && <WitnessScreen onContinue={() => void openReport()} />}
      {phase.t === "report" && report && (
        <ReportScreen
          model={report}
          saveState={saveState}
          onRevise={() => go(0, 0)}
          onHome={() => setPhase({ t: "welcome" })}
          onRetry={() => void openReport()}
        />
      )}
      {phase.t === "sample" && sample && (
        <ReportScreen
          model={sample}
          sample
          onCloseSample={() => setPhase(returnPhase.current.t === "sample" ? { t: "welcome" } : returnPhase.current)}
        />
      )}
      {phase.t === "host" && (
        <HostScreen
          hostKey={hostKey}
          rows={rows}
          error={hostError}
          active={rows?.find((row) => row.id === activeId) || null}
          onKey={(key) => {
            setHostKey(key);
            setHostKeyState(key);
            void refreshHost(key);
          }}
          onOpen={(id) => setActiveId(id)}
          onClose={() => setActiveId(null)}
          onBack={() => {
            history.replaceState(null, "", location.pathname + location.search);
            setPhase(bookmark.t === "host" ? { t: "welcome" } : bookmark);
          }}
          onStatus={async (id, status) => {
            await patchInquiry(hostKey, id, status);
            await refreshHost();
          }}
          onDelete={async (id) => {
            await deleteInquiry(hostKey, id);
            setActiveId(null);
            await refreshHost();
          }}
          onPractice={() => void filePractice()}
          dev={import.meta.env.DEV}
          briefFor={(row) => buildBrief(row.answers)}
          reportFor={(row) => buildReport(row.answers, new Date(row.updatedAt))}
        />
      )}
    </>
  );
}
