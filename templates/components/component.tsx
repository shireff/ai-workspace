/**
 * Template: React Component
 * Replace [ComponentName] and [description] with actual values.
 * Delete this comment block before use.
 */

interface ComponentNameProps {
  label: string;
  description?: string;
  disabled?: boolean;
  onClick: () => void;
}

export function ComponentName({
  label,
  description,
  disabled = false,
  onClick,
}: ComponentNameProps) {
  return (
    <div className="flex flex-col gap-1">
      <button
        type="button"
        onClick={onClick}
        disabled={disabled}
        className="rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {label}
      </button>

      {description && (
        <p className="text-sm text-gray-500">{description}</p>
      )}
    </div>
  );
}
