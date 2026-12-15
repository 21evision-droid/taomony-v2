// MeditationGroupPractice — placeholder page for the Virtual Group Practice
// entry (虚拟共修). Name and content to be finalized later.

import { Link } from 'react-router-dom';

export default function MeditationGroupPractice() {
  return (
    <div className="flex flex-col min-h-full px-5 pt-12 pb-6">
      <Link
        to="/meditate"
        className="text-stone-400 text-xs hover:text-stone-600 transition-colors"
      >
        &larr; Meditation
      </Link>
      <h1 className="font-['Playfair_Display'] text-xl text-stone-900 mt-4">
        Virtual Group Practice
      </h1>
      <p className="text-stone-400 text-sm mt-2">Coming soon</p>
    </div>
  );
}
