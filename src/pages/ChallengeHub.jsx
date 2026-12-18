// ChallengeHub — the public Challenge landing page.
// Shows the filling table (join any day), the user's seat once joined, the
// latest results from the rolling table, and the archived past tables. Phase 1
// is mock data; "Go to the table" still routes to the old Challenge table page
// (the mountain check-in flow lands in batch 3).

import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';
import { PLAN_A, PLAN_B } from '../data/challengeMock';
import {
  TOTAL_SEATS,
  TOTAL_DAYS,
  USERNAME,
  FILLING_TABLE,
  ROLLING_TABLE,
  PAST_TABLES,
  getJoin,
  joinChallenge,
  dayOfChallenge,
} from '../data/challengeHub';

const DISCLAIMER =
  'By joining, your check-in days will be published under your username. ' +
  'Your weight-loss result is published only if you choose to share it. ' +
  'Your starting weight is never published.';

const RULES = [
  '1. Join any day. Plan A: Breakfast + Dinner Solution plus Meditation, goal lose 5 kg in 4 weeks. Plan B: Advanced Solution plus Meditation, goal lose 3 kg in 4 weeks.',
  '2. You take a seat at a table of 16. When a table fills, a new one opens — there is always a seat for you.',
  '3. Your 28 days start the day you join. Each day, go up the mountain, fill in your check-in beside the table, choose an empty seat number, and take your seat.',
  '4. Check in as many days as you can — come as many days as you come; your check-in days are published.',
  '5. When you complete your 28 days, your result is published in real time: check-in days, and weight loss if you share it, until everyone at the table is done.',
  '6. Past tables keep all 16 results, including those who did not share a weight loss.',
];

const CARD =
  'bg-[#fffdf6]/90 border border-[#d8cbb2] rounded-[20px] px-[18px] py-4 shadow-[0_8px_24px_rgba(58,47,29,0.12)]';
const MUTED = 'text-[#8a7a5f]';
const INK = 'text-[#3d362b]';
const H2 = "font-['Playfair_Display'] text-base text-[#3d362b]";

function fmtKg(kg) {
  if (kg == null) return '—';
  return `${kg.toFixed(1).replace('-', '−')} kg`;
}

function SeatDots({ taken }) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {Array.from({ length: TOTAL_SEATS }).map((_, i) => (
        <span
          key={i}
          className={`size-2 rounded-full ${
            i < taken ? 'bg-[#b07d2b]' : 'bg-[#e8dfca]'
          }`}
        />
      ))}
    </div>
  );
}

function NamePills({ names, self }) {
  const shown = self ? [self, ...names.slice(0, 5)] : names.slice(0, 5);
  const hidden = (self ? names.length + 1 : names.length) - shown.length;

  return (
    <div className="flex flex-wrap items-center gap-1.5">
      {shown.map((name) => {
        const isSelf = self && name === self;
        return isSelf ? (
          <span
            key={name}
            className="inline-flex items-center gap-1 rounded-full bg-[#3d362b] text-[#f7efdd] text-xs px-2.5 py-1"
          >
            {name}
            <span className="text-[#b07d2b] font-medium">· you</span>
          </span>
        ) : (
          <span
            key={name}
            className="inline-flex items-center rounded-full bg-[#f1e8d5] text-[#3d362b] text-xs px-2.5 py-1"
          >
            {name}
          </span>
        );
      })}
      {hidden > 0 && (
        <span className="text-xs text-[#8a7a5f]">+{hidden} more</span>
      )}
    </div>
  );
}

function PlanPicker({ selected, onSelect }) {
  return (
    <div className="grid grid-cols-2 gap-2">
      {[PLAN_A, PLAN_B].map((plan) => {
        const on = selected === plan.id;
        return (
          <button
            key={plan.id}
            type="button"
            onClick={() => onSelect(plan.id)}
            className={`rounded-xl border p-3 text-left transition-colors cursor-pointer ${
              on
                ? 'border-[#3d362b] bg-[#fffdf6]'
                : 'border-[#d8cbb2] bg-[#fffdf6]/60'
            }`}
          >
            <p className={`text-sm font-semibold ${on ? INK : MUTED}`}>
              {plan.name}
            </p>
            <p className={`text-[11px] mt-0.5 ${MUTED}`}>{plan.goal}</p>
          </button>
        );
      })}
    </div>
  );
}

function HowItWorks() {
  const [open, setOpen] = useState(false);

  return (
    <div className="text-center">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="inline-flex items-center gap-1 text-sm text-[#8a7a5f] hover:text-[#3d362b] transition-colors cursor-pointer"
      >
        How it works
        <ChevronDown
          size={14}
          className={`transition-transform duration-200 ${
            open ? 'rotate-180' : ''
          }`}
        />
      </button>
      {open && (
        <ol className="mt-3 text-left text-[13px] text-[#8a7a5f] space-y-1.5">
          {RULES.map((rule) => (
            <li key={rule}>{rule}</li>
          ))}
        </ol>
      )}
    </div>
  );
}

function VisitorCard({ onJoin }) {
  const [plan, setPlan] = useState('A');
  const taken = FILLING_TABLE.members.length;

  return (
    <div className={`${CARD} mt-3`}>
      <p className={`${MUTED} text-sm`}>Now filling · Table {FILLING_TABLE.id}</p>
      <p className={`${INK} font-semibold mt-1`}>
        {taken} of {TOTAL_SEATS} seats taken
      </p>
      <p className={`${MUTED} text-[13px] mt-0.5`}>
        when this table fills, a new one opens — you never wait for a start date
      </p>

      <div className="mt-3">
        <SeatDots taken={taken} />
      </div>
      <div className="mt-3">
        <NamePills names={FILLING_TABLE.members} />
      </div>

      <div className="mt-4">
        <PlanPicker selected={plan} onSelect={setPlan} />
      </div>

      <button
        type="button"
        onClick={() => onJoin(plan)}
        className="mt-4 w-full py-3 rounded-[14px] bg-[#3d362b] text-[#f7efdd] text-sm font-medium hover:bg-[#2c2620] transition-colors cursor-pointer"
      >
        Join &amp; go to the table
      </button>

      <p className="text-[11px] text-[#8a7a5f] text-center mt-3 leading-relaxed">
        {DISCLAIMER}
      </p>

      <div className="mt-3">
        <HowItWorks />
      </div>
    </div>
  );
}

function JoinedCard({ join, onGo }) {
  const plan = join.planChoice === 'A' ? PLAN_A : PLAN_B;
  const taken = FILLING_TABLE.members.length + 1;
  const day = dayOfChallenge(join);
  const goalShort = plan.goal.replace(/^Goal:\s*/, '');

  return (
    <div className={`${CARD} mt-3`}>
      <p className={`${MUTED} text-sm`}>Your table · Table {FILLING_TABLE.id}</p>
      <p className={`${INK} font-semibold mt-1`}>
        Day {day} of {TOTAL_DAYS} · {taken} of {TOTAL_SEATS} seats taken
      </p>
      <p className={`${MUTED} text-[13px] mt-0.5`}>
        your plan: {plan.name}, {goalShort}
      </p>

      <div className="mt-3">
        <SeatDots taken={taken} />
      </div>
      <div className="mt-3">
        <NamePills names={FILLING_TABLE.members} self={USERNAME} />
      </div>

      <button
        type="button"
        onClick={onGo}
        className="mt-4 w-full py-3 rounded-full bg-[#3d362b]/55 backdrop-blur-[3px] text-[#f7efdd] text-sm font-medium hover:bg-[#3d362b]/70 transition-colors cursor-pointer"
      >
        ♨ Go to the table
      </button>

      <p className="text-[11px] text-[#8a7a5f] text-center mt-3">
        Results from your table appear below as each person reaches their Day{' '}
        {TOTAL_DAYS}.
      </p>
    </div>
  );
}

function LatestResultsCard() {
  const completed = ROLLING_TABLE.completed;

  return (
    <div className={`${CARD} mt-3`}>
      <p className={H2}>Latest results · Table {ROLLING_TABLE.id}</p>
      <p className={`${MUTED} text-[13px] mt-1`}>
        Only those who have completed their {TOTAL_DAYS} days · updated in real
        time until the last person finishes
      </p>

      <div className="mt-3">
        {completed.map((row) => (
          <div
            key={row.name}
            className="flex items-center py-2 border-b border-[#e8dfca] last:border-b-0"
          >
            <span className={`flex-1 ${INK} text-sm`}>{row.name}</span>
            <span className={`w-12 text-center ${MUTED} text-sm`}>
              {row.days}/{TOTAL_DAYS}
            </span>
            <span className={`w-16 text-right ${INK} text-sm`}>
              {fmtKg(row.kg)}
            </span>
          </div>
        ))}
      </div>

      <p className="text-[11px] text-[#8a7a5f] text-center mt-3">
        {completed.length} of {TOTAL_SEATS} completed so far — results appear
        here in real time as each person finishes.
      </p>
    </div>
  );
}

function PastTable({ table }) {
  const [open, setOpen] = useState(false);

  return (
    <div className={`${CARD} mt-2`}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-center justify-between cursor-pointer"
      >
        <span className={H2}>Table {table.id}</span>
        <span className="inline-flex items-center gap-1 text-[#8a7a5f] text-[13px]">
          {table.rows.length} people · all results in
          <ChevronDown
            size={14}
            className={`transition-transform duration-200 ${
              open ? 'rotate-180' : ''
            }`}
          />
        </span>
      </button>
      {open && (
        <div className="mt-2">
          {table.rows.map((row) => (
            <div
              key={row.name}
              className="flex items-center py-2 border-b border-[#e8dfca] last:border-b-0"
            >
              <span className="flex-1 flex items-center gap-1.5 text-[#3d362b] text-sm">
                {row.name}
                {row.you && (
                  <span className="text-[10px] font-medium text-[#b07d2b] border border-[#b07d2b]/40 rounded-full px-1.5 py-0.5">
                    You were in
                  </span>
                )}
              </span>
              <span className={`w-12 text-center ${MUTED} text-sm`}>
                {row.days}
              </span>
              <span className={`w-16 text-right ${INK} text-sm`}>
                {fmtKg(row.kg)}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function PastChallengesCard() {
  return (
    <div className="mt-4">
      <p className="text-[#8a7a5f] text-xs uppercase tracking-wider mb-2">
        Past challenges
      </p>
      {PAST_TABLES.map((table) => (
        <PastTable key={table.id} table={table} />
      ))}
    </div>
  );
}

export default function ChallengeHub() {
  const navigate = useNavigate();
  const [joined, setJoined] = useState(() => getJoin());

  const goTable = () => navigate('/tao-weight/challenge/table');

  const handleJoin = (planChoice) => {
    joinChallenge(planChoice);
    setJoined(getJoin());
    goTable();
  };

  return (
    <div className="flex flex-col min-h-full px-5 pt-8 pb-6">
      <Link
        to="/tao-weight"
        aria-label="Back to Tao Weight"
        className="flex size-[38px] items-center justify-center rounded-full bg-black/30 backdrop-blur-sm text-white/70 border border-white/10 text-lg hover:text-white hover:bg-black/50 transition-all mb-3"
      >
        ←
      </Link>

      <div className="text-center">
        <h1
          className="font-['Playfair_Display'] text-[34px] text-[#3d362b]"
          style={{ textShadow: '0 1px 10px rgba(247,243,235,0.9)' }}
        >
          Challenge
        </h1>
        <p className="text-[#8a7a5f] text-sm mt-1">
          A 28-day challenge · join any day
        </p>
      </div>

      {joined ? (
        <JoinedCard join={joined} onGo={goTable} />
      ) : (
        <VisitorCard onJoin={handleJoin} />
      )}

      <LatestResultsCard />
      <PastChallengesCard />
    </div>
  );
}
