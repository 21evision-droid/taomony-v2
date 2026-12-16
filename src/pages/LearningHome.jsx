// LearningHome — 6 Life Dimensions on a circular wheel.
// The primary entry point for the Learning module.
// Users enter through their life experiences, not Tao Te Ching chapters.
//
// Data flow: learningMock.js → LearningHome → TaoWheel → dimension

import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { LIFE_DIMENSIONS } from '../data/learningMock';
import TaoWheel from '../components/learning/TaoWheel';

function LearningHome() {
  const navigate = useNavigate();
  const dimensions = [...LIFE_DIMENSIONS].sort(
    (a, b) => a.sortOrder - b.sortOrder
  );
  const segments = dimensions.map((d) => ({
    label: d.titleEn,
  }));

  const [selectedSlug, setSelectedSlug] = useState(dimensions[0].slug);

  const handleSelect = (label) => {
    const dim = dimensions.find((d) => d.titleEn === label);
    if (dim) setSelectedSlug(dim.slug);
  };

  return (
    <div className="flex flex-col h-full px-5 pt-12 pb-6">
      {/* Header */}
      <div className="mb-6 text-center">
        <h1 className="font-['Playfair_Display'] text-2xl text-stone-900 mb-2">
          Explore Your Life Through Tao
        </h1>
        <p className="text-stone-600 text-sm leading-relaxed">
          Choose what resonates with you
        </p>
      </div>

      {/* Life Dimension wheel */}
      <TaoWheel segments={segments} onSelect={handleSelect} />

      <p className="mt-2 text-center text-xs text-[#2b2b26]">
        Drag to turn · Tap a theme to bring it to the top
      </p>

      <button
        onClick={() => navigate(`/learning/${selectedSlug}`)}
        className="mt-5 self-center py-3 px-[34px] rounded-full bg-[#2b2b26] text-[#f7f3eb] text-[15px] font-medium hover:bg-[#3d3d36] transition-colors"
      >
        Enter
      </button>
      {/* Future: Tao Guide AI entry */}
      <div className="mt-6">
        <p className="text-stone-700 text-xs text-center">
          Not sure where to start? Ask Tao Guide →
        </p>
      </div>

    </div>
  );
}

export default LearningHome;
