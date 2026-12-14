// DimensionCard — Pure UI component for a single Life Dimension.
// Receives data via props. No data fetching, filtering, or navigation logic.
// The card displays: icon letter, title, subtitle.

import { Link } from 'react-router-dom';

function DimensionCard({ dimension }) {
  const { slug, titleEn, subtitleEn } = dimension;

  return (
    <Link
      to={`/learning/${slug}`}
      className="flex items-start gap-4 bg-white rounded-xl p-5 shadow-sm border border-stone-100 hover:shadow-md hover:border-stone-200 transition-all group"
    >
      {/* Icon — first letter of the Dimension name */}
      <div className="flex items-center justify-center size-11 rounded-xl bg-stone-900 text-white shrink-0 group-hover:bg-stone-800 transition-colors">
        <span className="text-lg font-['Playfair_Display']">
          {titleEn.charAt(0)}
        </span>
      </div>

      {/* Text */}
      <div className="min-w-0">
        <h3 className="font-['Playfair_Display'] text-base text-stone-900 mb-0.5">
          {titleEn}
        </h3>
        <p className="text-stone-400 text-xs leading-relaxed">{subtitleEn}</p>
      </div>
    </Link>
  );
}

export default DimensionCard;
