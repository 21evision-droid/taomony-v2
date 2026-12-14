// TaoPerspectiveView — Pure display component for the Tao Perspective.
// Renders the platform-curated interpretation of a life situation through Tao.
// The perspective is modern, accessible language — not academic or AI-generated.
//
// This component MUST appear BEFORE any Tao Te Ching chapter reference.
// The user experiences "a new way of seeing" before "an ancient source."

function TaoPerspectiveView({ perspective }) {
  if (!perspective) return null;

  const { currentPerception, perspectiveShift, innerTransformation } =
    perspective;
  const text = [currentPerception, perspectiveShift, innerTransformation]
    .filter(Boolean)
    .join('\n\n');

  if (!text) return null;

  return (
    <div className="bg-white rounded-xl p-5 shadow-sm border border-stone-100">
      <p className="text-stone-400 text-xs uppercase tracking-wider mb-1">
        Tao Perspective
      </p>
      <p className="text-stone-400 text-xs mb-3">
        Seeing them from a Taoist perspective
      </p>
      <p className="text-stone-700 text-sm leading-relaxed whitespace-pre-line">
        {text}
      </p>
    </div>
  );
}

export default TaoPerspectiveView;
