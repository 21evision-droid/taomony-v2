// ExplorationFlow — the interactive exploration template.
//
// Screens 1–2 (claim + platform replies) render verbatim from the sample at
// learning-journey-v2-sample-meet-yourself.html. Screens 3 ("Stay with the
// line" — person-icon YES/NO feedback) and 4 (completion + Explored mark)
// complete the flow.
//
// Finishing screen 3 with the correct answer generates the formal exploration
// record (engagement + append-only log entry) and shows screen 4. Leaving
// early on screens 1–3 generates nothing — the card stays un-Explored.

import { useMemo, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { getExplorationTemplate } from '../data/explorationTemplates';
import { getDimensionSlugForJourney } from '../data/learningMock';
import { recordEngagement } from '../data/journeyStore';
import {
  DAILY_LIMIT,
  getDailyClaimState,
  getExplorationRecords,
  recordDailyClaims,
  setDailyBypass,
  appendExplorationRecord,
} from '../data/explorationLogStore';

const TAO_TEXT = {
  note: "That’s 3 — enough for one day. The rest will be here tomorrow.",
  bypass: 'Keep going anyway',
  go: 'Tao perspective in brief →',
  next: 'Next →',
  finish: 'Finish',
  progressSingle: 'Tao perspective in brief',
  closeHint:
    "The Finish button lights up once you’ve found it — then it closes the exploration.",
};

// Scoped copy of the sample's design system (all selectors under `.xflow`).
const XFLOW_CSS = `
.xflow { min-height: 100%; background: #f4efe7; color: #2e2a24; font-family: Georgia, 'Times New Roman', serif; }
.xflow * { box-sizing: border-box; }
.xflow .card { max-width: 560px; margin: 48px auto; background: #fffdf8; border: 1px solid #e3d9c6; border-radius: 16px; padding: 28px 28px 32px; box-shadow: 0 4px 24px rgba(60,45,20,.08); }
.xflow .kicker { font-family: system-ui, sans-serif; font-size: 12px; letter-spacing: .14em; color: #8a7a5c; margin: 0 0 6px; }
.xflow h1 { font-size: 26px; line-height: 1.25; margin: 0 0 4px; font-weight: 600; }
.xflow .sub { font-family: system-ui, sans-serif; font-size: 14px; color: #7a6f5d; margin: 0 0 20px; }
.xflow .prompt { font-family: system-ui, sans-serif; font-size: 16px; font-weight: 600; margin: 0 0 14px; }
.xflow label.opt { display: flex; gap: 12px; align-items: flex-start; padding: 13px 14px; margin: 0 0 10px; border: 1px solid #e3d9c6; border-radius: 12px; cursor: pointer; font-size: 17px; line-height: 1.4; background: #fff; }
.xflow label.opt:hover { border-color: #b9a67e; }
.xflow label.opt:has(input:checked) { border-color: #8a7a5c; background: #faf5ea; }
.xflow label.opt:has(input:disabled) { cursor: default; }
.xflow label.opt:has(input:disabled) span { color: #a9a08c; }
.xflow label.opt:has(input:disabled):hover { border-color: #e3d9c6; }
.xflow label.opt input { width: 20px; height: 20px; margin-top: 2px; accent-color: #8a7a5c; flex: none; }
.xflow label.opt.none { border-style: dashed; color: #6b6152; }
.xflow button { font-family: system-ui, sans-serif; font-size: 16px; font-weight: 600; background: #2e2a24; color: #fff; border: 0; border-radius: 999px; padding: 12px 26px; cursor: pointer; margin-top: 8px; }
.xflow button:disabled { opacity: .35; cursor: default; }
.xflow button.ghost { background: transparent; color: #2e2a24; border: 1px solid #cbbfa4; }
.xflow button.app-primary { width: 100%; margin-top: 18px; background: #2e2a24; color: #fff; border-radius: 12px; padding: 12px 16px; font-size: 14px; font-weight: 500; }
.xflow button.app-primary:hover { background: #1f1c18; }
.xflow button.app-secondary { width: 100%; margin-top: 10px; background: transparent; color: #2e2a24; border: 1px solid #cbbfa4; border-radius: 12px; padding: 12px 16px; font-size: 14px; font-weight: 500; }
.xflow button.app-secondary:hover { background: #faf5ea; }
.xflow .progress { font-family: system-ui, sans-serif; font-size: 13px; color: #8a7a5c; margin: 0 0 12px; }
.xflow .quote { font-size: 21px; line-height: 1.45; font-style: italic; margin: 6px 0 18px; }
.xflow .reply { border-top: 1px solid #e3d9c6; padding-top: 18px; font-family: system-ui, sans-serif; font-size: 16px; line-height: 1.65; }
.xflow .reply b { color: #6b5433; }
.xflow .done { text-align: center; }
.xflow .done .big { font-size: 22px; line-height: 1.5; font-style: italic; margin: 18px 0; }
.xflow .badge { display: inline-block; font-family: system-ui, sans-serif; font-size: 14px; font-weight: 600; color: #4c6b3c; background: #eef3e6; border: 1px solid #c8d8b8; border-radius: 999px; padding: 8px 16px; }
.xflow .row { display: flex; gap: 10px; margin-top: 18px; }
.xflow .note { font-family: system-ui, sans-serif; font-size: 13px; color: #9a8d76; margin-top: 20px; }
.xflow .laozi { margin-top: 26px; padding-top: 18px; border-top: 1px solid #e3d9c6; display: flex; gap: 14px; align-items: flex-start; justify-content: center; }
.xflow .laozi .icon { flex: none; width: 26px; height: 26px; margin-top: 1px; }
.xflow .laozi .q { font-size: 17px; font-style: italic; line-height: 1.55; margin: 0; text-align: left; white-space: pre-line; }
.xflow .laozi .a { font-family: system-ui, sans-serif; font-size: 12px; letter-spacing: .1em; color: #8a7a5c; margin: 8px 0 0; text-align: left; }
.xflow .person { position: relative; flex: none; width: 36px; height: 36px; border-radius: 50%; background: #f4efe7; border: 1px solid #e3d9c6; display: flex; align-items: center; justify-content: center; }
.xflow .person svg { width: 22px; height: 22px; }
.xflow .react { position: absolute; top: 50%; left: 50%; transform: translate(-50%,-50%); font-family: system-ui, sans-serif; font-size: 8.5px; font-weight: 800; letter-spacing: .05em; padding: 2px 5px; border-radius: 999px; color: #fff; pointer-events: none; }
.xflow .react.up { background: #4c6b3c; animation: xflowGlowYes 1s ease-in-out infinite alternate; }
.xflow .react.down { background: #a34a3a; animation: xflowGlowNo 1s ease-in-out infinite alternate; }
@keyframes xflowGlowYes { from { transform: translate(-50%,-50%) scale(1); box-shadow: 0 0 4px 2px rgba(124,174,84,.55); text-shadow: 0 0 2px rgba(255,255,255,.4); } to { transform: translate(-50%,-50%) scale(1.2); box-shadow: 0 0 16px 7px rgba(124,174,84,.9); text-shadow: 0 0 6px rgba(255,255,255,.9); } }
@keyframes xflowGlowNo { from { transform: translate(-50%,-50%) scale(1); box-shadow: 0 0 4px 2px rgba(196,96,74,.5); text-shadow: 0 0 2px rgba(255,255,255,.4); } to { transform: translate(-50%,-50%) scale(1.2); box-shadow: 0 0 16px 7px rgba(196,96,74,.85); text-shadow: 0 0 6px rgba(255,255,255,.9); } }
@keyframes xflowPersonHop { 0% { transform: translateY(0) scale(1); } 35% { transform: translateY(-11px) scale(1.12); } 60% { transform: translateY(0) scale(.94); } 100% { transform: translateY(0) scale(1); } }
@keyframes xflowRingPulse { from { box-shadow: 0 0 0 0 rgba(76,107,60,.45); } to { box-shadow: 0 0 0 7px rgba(76,107,60,0); } }
.xflow .anscard { position: relative; border: 1px solid #e3d9c6; border-radius: 12px; background: #fff; padding: 16px 16px 14px; cursor: pointer; }
.xflow .anscard.right { border-color: #4c6b3c; background: #eef3e6; }
.xflow .anscard .person { animation: xflowRingPulse 1.6s ease-in-out infinite alternate; }
.xflow .anscard.right .person { animation: xflowPersonHop .7s ease-out, xflowRingPulse 1.1s ease-in-out .7s infinite alternate; }
.xflow .anscard.wrong { opacity: .75; }
.xflow .ansarrow { position: absolute; top: 8px; right: 8px; width: 34px; height: 34px; border-radius: 50%; border: 1px solid #cbbfa4; background: #faf5ea; color: #6b5433; font-size: 17px; font-weight: 700; padding: 0; margin: 0; line-height: 1; }
.xflow .ansarrow:hover { border-color: #8a7a5c; }
.xflow .anscard.redo { cursor: default; }
.xflow .anscard.redo .person { animation: none; }
.xflow .redo-line { font-family: system-ui, sans-serif; text-align: center; font-style: italic; font-size: 13px; color: #b0a58f; margin: 18px 0 0; }
.xflow .anscount { font-family: system-ui, sans-serif; font-size: 12px; color: #8a7a5c; margin: 0 34px 10px 0; }
.xflow .ansbody { display: flex; gap: 12px; align-items: flex-start; font-size: 17px; line-height: 1.4; padding-right: 26px; }
.xflow .anshint { font-family: system-ui, sans-serif; font-size: 12px; color: #9a8d76; margin: 10px 0 0; }
.xflow [hidden] { display: none !important; }
`;

function TaijiIcon() {
  return (
    <svg className="icon" viewBox="0 0 48 48" aria-hidden="true">
      <circle cx="24" cy="24" r="20" fill="#fffdf8" stroke="#8a7a5c" strokeWidth="2" />
      <path
        d="M24 4 A20 20 0 0 1 24 44 A10 10 0 0 1 24 24 A10 10 0 0 0 24 4 Z"
        fill="#8a7a5c"
      />
      <circle cx="24" cy="14" r="3.2" fill="#fffdf8" />
      <circle cx="24" cy="34" r="3.2" fill="#8a7a5c" />
    </svg>
  );
}

function PersonIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="7.5" r="3.4" fill="#8a7a5c" />
      <path d="M4.5 20c1.2-4 4-5.6 7.5-5.6s6.3 1.6 7.5 5.6z" fill="#8a7a5c" />
    </svg>
  );
}

function ExplorationFlow() {
  const { journeyId, order } = useParams();
  const navigate = useNavigate();
  const template = getExplorationTemplate(journeyId, order);

  const [step, setStep] = useState('claim'); // 'claim' | 'reply' | 'line' | 'done'
  const [checked, setChecked] = useState(() => new Set());
  const [none, setNone] = useState(false);
  const [bypass, setBypass] = useState(
    () => getDailyClaimState(journeyId, order).bypassed
  );
  const [picked, setPicked] = useState([]);
  const [idx, setIdx] = useState(0);
  const [ansIdx, setAnsIdx] = useState(0);
  const [ansResult, setAnsResult] = useState(null); // null | 'yes' | 'no'

  // Redo state: this journey+order already has a finished record in the log.
  const isRedo = useMemo(
    () =>
      getExplorationRecords(journeyId).some((r) => r.order === Number(order)),
    [journeyId, order]
  );

  if (!template) {
    return (
      <div className="flex flex-col items-center justify-center h-full bg-[#f4efe7] px-5">
        <p className="text-stone-400 text-sm">Exploration not found.</p>
        <Link
          to={`/learning/journey/${journeyId}`}
          className="mt-3 text-stone-600 text-sm underline"
        >
          Back to Journey
        </Link>
      </div>
    );
  }

  const {
    kicker,
    title,
    subtitle,
    prompt,
    sentences,
    noneText,
    noneLead,
    noneBody,
    taoQuote,
    taoAttribution,
    lineTitle,
    lineSubtitle,
    lineExplanation,
    answerPrompt,
    answerHint,
    answers,
    answerRightLead,
    answerRightBody,
    doneBig,
    doneBadge,
    doneNote,
  } = template;

  // Daily pacing: "3 a day" soft limit + "Keep going anyway" bypass.
  const claimedToday = getDailyClaimState(journeyId, order).claimedToday;
  const remainingToday = bypass
    ? Infinity
    : Math.max(0, DAILY_LIMIT - claimedToday);
  const capped = !bypass && checked.size >= remainingToday;

  const anyChecked = checked.size > 0 || none;

  const toggleSentence = (i) => {
    if (none) return; // mutually exclusive with "None of these"
    const next = new Set(checked);
    if (next.has(i)) {
      next.delete(i);
    } else if (!bypass && next.size >= remainingToday) {
      return; // capped — unchecked boxes are disabled anyway
    } else {
      next.add(i);
    }
    setChecked(next);
  };

  const toggleNone = () => {
    if (none) {
      setNone(false);
    } else {
      setChecked(new Set());
      setNone(true);
    }
  };

  const handleBypass = () => {
    setBypass(true);
    setDailyBypass(journeyId, order);
  };

  const handleGo = () => {
    if (none) {
      setPicked([{ text: `${noneText}.`, lead: noneLead, body: noneBody }]);
    } else {
      const indices = [...checked].sort((a, b) => a - b);
      setPicked(
        indices.map((i) => ({
          text: sentences[i].text,
          lead: sentences[i].lead,
          body: sentences[i].body,
        }))
      );
      recordDailyClaims(journeyId, order, indices.length);
    }
    setIdx(0);
    setStep('reply');
  };

  const item = picked[idx];
  const isLast = idx === picked.length - 1;

  const handleAnsNext = (e) => {
    e.stopPropagation();
    if (ansResult === 'yes') return;
    setAnsIdx((v) => (v + 1) % answers.length);
    setAnsResult(null);
  };

  const handleAnsPick = () => {
    if (ansResult === 'yes') return;
    setAnsResult(answers[ansIdx].right ? 'yes' : 'no');
  };

  // Lit Finish only: generate the formal record, then show screen 4.
  const handleFinish = () => {
    if (!isRedo && ansResult !== 'yes') return;
    recordEngagement(journeyId, Number(order), 'explored');
    appendExplorationRecord({
      journeyId,
      order: Number(order),
      title,
      completedAt: new Date().toISOString(),
      claimed: none ? 'none' : picked.map((p) => p.text),
      pairs: none
        ? [{ sentence: `${noneText}.`, response: `${noneLead} ${noneBody}` }]
        : picked.map((p) => ({
            sentence: p.text,
            response: `${p.lead} ${p.body}`,
          })),
    });
    setStep('done');
  };

  const handleBack = () => navigate(`/learning/journey/${journeyId}`);

  const dimensionSlug = getDimensionSlugForJourney(journeyId);
  const backToChallenges = dimensionSlug
    ? `/learning/${dimensionSlug}`
    : '/learning';
  const handleChallenges = () => navigate(backToChallenges);

  return (
    <>
      <style>{XFLOW_CSS}</style>
      <div className="xflow">
        <div className="card">
          {/* Screen 1 — claim */}
          {step === 'claim' && (
            <section>
              <p className="kicker">{kicker}</p>
              <h1>{title}</h1>
              <p className="sub">{subtitle}</p>
              <p className="prompt">{prompt}</p>

              {sentences.map((s, i) => {
                const isChecked = checked.has(i);
                const disabled = none || (capped && !isChecked);
                return (
                  <label key={i} className="opt">
                    <input
                      type="checkbox"
                      checked={isChecked}
                      disabled={disabled}
                      onChange={() => toggleSentence(i)}
                    />
                    <span>{s.text}</span>
                  </label>
                );
              })}

              <label className="opt none">
                <input type="checkbox" checked={none} onChange={toggleNone} />
                <span>{noneText}</span>
              </label>

              <p className="note" hidden={!capped || none}>
                {TAO_TEXT.note}
              </p>
              <div className="row">
                <button
                  type="button"
                  className="ghost"
                  hidden={!capped || none}
                  onClick={handleBypass}
                >
                  {TAO_TEXT.bypass}
                </button>
              </div>

              <button type="button" disabled={!anyChecked} onClick={handleGo}>
                {TAO_TEXT.go}
              </button>

              <div className="laozi">
                <TaijiIcon />
                <div>
                  <p className="q">“{taoQuote}”</p>
                  <p className="a">{taoAttribution}</p>
                </div>
              </div>
            </section>
          )}

          {/* Screen 2 — platform responds, one at a time */}
          {step === 'reply' && item && (
            <section>
              <p className="kicker">{kicker}</p>
              <p className="progress">
                {picked.length > 1
                  ? `Tao perspective in brief · ${idx + 1} of ${picked.length}`
                  : TAO_TEXT.progressSingle}
              </p>
              <p className="quote">“{item.text}”</p>
              <div className="reply">
                <b>{item.lead}</b> {item.body}
              </div>
              <div className="row">
                <button
                  type="button"
                  hidden={isLast}
                  onClick={() => setIdx((v) => v + 1)}
                >
                  {TAO_TEXT.next}
                </button>
                <button
                  type="button"
                  className="ghost"
                  hidden={!isLast}
                  onClick={() => setStep('line')}
                >
                  {TAO_TEXT.finish}
                </button>
              </div>
            </section>
          )}

          {/* Screen 3 — Stay with the line (person-icon YES/NO feedback) */}
          {step === 'line' && (
            <section>
              <p className="kicker">{kicker}</p>
              <h1>{lineTitle}</h1>
              <p className="sub">{lineSubtitle}</p>

              <div
                className="laozi"
                style={{
                  borderTop: 0,
                  marginTop: 0,
                  paddingTop: 0,
                  justifyContent: 'flex-start',
                }}
              >
                <TaijiIcon />
                <div>
                  <p className="q">“{taoQuote}”</p>
                  <p className="a">{taoAttribution}</p>
                </div>
              </div>

              <div className="reply" style={{ borderTop: 0, paddingTop: 6 }}>
                <p>
                  {lineExplanation.map((l, i) => (
                    <span key={i}>
                      {i > 0 && <br />}
                      <b>{l.bold}</b> {l.rest}
                    </span>
                  ))}
                </p>
              </div>

              <p className="prompt" style={{ marginTop: 20 }}>
                {answerPrompt}
              </p>

              <div
                className={`anscard${isRedo ? ' redo' : ''}${
                  ansResult === 'yes'
                    ? ' right'
                    : ansResult === 'no'
                    ? ' wrong'
                    : ''
                }`}
                onClick={isRedo ? undefined : handleAnsPick}
              >
                <button
                  type="button"
                  className="ansarrow"
                  title="Next answer"
                  aria-label="Next answer"
                  disabled={isRedo}
                  onClick={handleAnsNext}
                >
                  →
                </button>
                <p className="anscount">
                  Answer {ansIdx + 1} of {answers.length}
                </p>
                <p className="anshint" style={{ margin: '0 34px 12px 0' }} hidden={isRedo}>
                  {answerHint}
                </p>
                <div className="ansbody">
                  <span className="person">
                    <PersonIcon />
                    <span
                      className={`react${
                        ansResult === 'yes'
                          ? ' up'
                          : ansResult === 'no'
                          ? ' down'
                          : ''
                      }`}
                      hidden={!ansResult}
                    >
                      {ansResult === 'yes' ? 'YES' : ansResult === 'no' ? 'NO' : ''}
                    </span>
                  </span>
                  <span>{answers[ansIdx].text}</span>
                </div>
              </div>

              {isRedo && (
                <p className="redo-line">You've found this line before.</p>
              )}

              <div className="reply" hidden={ansResult !== 'yes'}>
                <b>{answerRightLead}</b> {answerRightBody}
              </div>

              <div className="row">
                <button
                  type="button"
                  className={ansResult === 'yes' || isRedo ? '' : 'ghost'}
                  disabled={!isRedo && ansResult !== 'yes'}
                  onClick={handleFinish}
                >
                  {TAO_TEXT.finish}
                </button>
              </div>

              <p className="note" hidden={ansResult === 'yes' || isRedo}>
                {TAO_TEXT.closeHint}
              </p>
            </section>
          )}

          {/* Screen 4 — close */}
          {step === 'done' && (
            <section>
              <div className="done">
                <p className="kicker">{kicker}</p>
                <p className="big">{doneBig}</p>
                <p>
                  <span className="badge">{doneBadge}</span>
                </p>
                <p className="note">{doneNote}</p>
                <button type="button" className="app-primary" onClick={handleBack}>
                  Back to Journey
                </button>
                <button
                  type="button"
                  className="app-secondary"
                  onClick={handleChallenges}
                >
                  Back to Challenges
                </button>
              </div>
            </section>
          )}
        </div>
      </div>
    </>
  );
}

export default ExplorationFlow;
