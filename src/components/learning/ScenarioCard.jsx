// ScenarioCard — Pure UI component for a single Scenario Tag.
// Displays the user's life situation, NOT Tao wisdom.
// The description must feel like "this is my experience" — not "this is a lesson."
//
// Props: { scenario } from learningMock.js

import { Link } from 'react-router-dom';

function ScenarioCard({ scenario }) {
  const { slug, titleEn, descriptionEn } = scenario;

  return (
    <Link
      to={`/learning/scenario/${slug}`}
      className="block bg-white rounded-xl px-5 py-4 border border-stone-100 shadow-sm hover:shadow-md hover:border-stone-200 transition-all group"
    >
      <h3 className="font-['Playfair_Display'] text-base text-stone-900 mb-1.5">
        {titleEn}
      </h3>
      <p className="text-stone-400 text-xs leading-relaxed">
        {descriptionEn}
      </p>
    </Link>
  );
}

export default ScenarioCard;
