// SleepBasic — Basic sub-module (title → videos → execution record).
// Thin wrapper over the shared SleepPracticePage; all page logic lives there.

import SleepPracticePage from '../components/sleep/SleepPracticePage';
import { BASIC_TIER } from '../data/sleepStore';
import {
  BASIC_VIDEOS,
  BASIC_VIDEO_SLOGAN,
  PART1_ACTIONS,
  PART2_METHODS,
} from '../data/sleepMock';

export default function SleepBasic() {
  return (
    <SleepPracticePage
      tier={BASIC_TIER}
      title="Basic"
      subtitle="Prepare the body, then settle your attention."
      videos={BASIC_VIDEOS}
      routine={{
        part1: PART1_ACTIONS,
        part2: PART2_METHODS,
        title: 'Key Takeaways from the Video',
      }}
      contentSections={null}
      backTo="/sleep"
      dailyQuotes={null}
      videoLayout="tabs"
      videoSlogan={BASIC_VIDEO_SLOGAN}
    />
  );
}
