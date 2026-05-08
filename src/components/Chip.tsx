interface ChipProps {
  text: string;
  category?: string;
  onClose?: () => void;
}

export default function Chip({ text, category, onClose }: ChipProps) {
  return (
    <div className="inline-flex items-center gap-2 px-3 py-1 bg-indigo-50 text-indigo-700 rounded-full text-sm font-medium border border-indigo-200">
      <span>{text}</span>
      {category && <span className="text-xs text-indigo-500">({category})</span>}
      {onClose && (
        <button
          onClick={onClose}
          className="ml-1 hover:text-indigo-900"
        >
          ✕
        </button>
      )}
    </div>
  );
}
