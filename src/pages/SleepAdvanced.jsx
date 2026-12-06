// SleepAdvanced — Advanced sub-module (title → videos → content skeleton →
// execution record). Reuses Basic's cycle/nightly-marking/Harvest logic and
// components through the shared SleepPracticePage, but stores its records
// separately (ADVANCED_TIER). Teaching content is not written yet — only the
// two content subsection titles exist.

import SleepPracticePage from '../components/sleep/SleepPracticePage';
import { ADVANCED_TIER } from '../data/sleepStore';
import {
  ADVANCED_VIDEOS,
  ADVANCED_CONTENT_SECTIONS,
  ADVANCED_STEPS_CONTENT,
} from '../data/sleepMock';

export default function SleepAdvanced() {
  return (
    <SleepPracticePage
      tier={ADVANCED_TIER}
      title="Advanced"
      subtitle="Inner stillness and seasonal nourishment."
      videos={ADVANCED_VIDEOS}
      routine={{ part1: [], part2: [] }}
      contentSections={ADVANCED_CONTENT_SECTIONS}
      mondaySteps={ADVANCED_STEPS_CONTENT}
      backTo="/sleep"
      videoLayout="tabs"
    />
  );
}
