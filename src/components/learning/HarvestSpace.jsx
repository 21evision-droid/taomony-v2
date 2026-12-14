// HarvestSpace — The "Harvest" stage of the Learning Journey.
// The user selects preset phrases that represent what they gained from
// the journey as a whole.
//
// Conceptual boundary (do not merge):
//   Insight    — what the user noticed during an individual practice.
//   Harvest    — what the user gained from the journey as a whole.
//   Reflection — what the journey means to the user, in their own words.
//
// Content boundary (TAOMONY_V3_PLAN §3.8):
//   Harvest content (prompt + preset phrases) is CURATED later by the
//   product/content team. This component only renders whatever curated
//   content it is given — it never invents or generates phrases.
//
// Expected data schema (journey.content.harvest):
//   {
//     prompt:  string,                               // curated later
//     options: [{ id: string, text: string }],       // curated later
//   }
//
// Props:
//   harvest     — journey.content.harvest (may be undefined)
//   selectedIds — array of selected option ids
//   onToggle    — (optionId) => void

import { Wheat } from 'lucide-react';

function HarvestSpace({ harvest, selectedIds = [], onToggle }) {
  const options = harvest?.options || [];

  return (
    <div className="mb-6">
      {options.length === 0 ? (
        <>
          <p className="flex items-center gap-1.5 text-stone-400 text-xs uppercase tracking-wider mb-3">
            <Wheat className="size-4" />
            Harvest
          </p>
          <div className="bg-white rounded-xl p-4 border border-stone-100 text-stone-400 text-sm">
            Harvest for this journey is being curated.
          </div>
        </>
      ) : (
        <table className="w-full bg-white rounded-xl border border-stone-200 text-left">
          <thead>
            <tr className="border-b border-stone-200">
              <th colSpan={2} className="px-4 py-3 align-top">
                <span className="flex items-center gap-1.5 text-stone-400 text-xs uppercase tracking-wider">
                  <Wheat className="size-4" />
                  Harvest
                </span>
              </th>
            </tr>
          </thead>
          <tbody>
            {options.map((opt) => {
              const selected = selectedIds.includes(opt.id);
              const inputId = `harvest-${opt.id}`;
              return (
                <tr
                  key={opt.id}
                  className="border-b border-stone-100 last:border-b-0"
                >
                  <td className="px-4 py-3 w-10 align-top">
                    <input
                      id={inputId}
                      type="checkbox"
                      checked={selected}
                      onChange={() => onToggle(opt.id)}
                      className="mt-0.5 size-4 accent-stone-900"
                    />
                  </td>
                  <td className="px-4 py-3">
                    <label
                      htmlFor={inputId}
                      className="cursor-pointer text-sm text-stone-700 leading-relaxed"
                    >
                      {opt.text}
                    </label>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default HarvestSpace;
