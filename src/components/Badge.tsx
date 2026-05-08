interface BadgeProps {
  label: string;
  type?: 'default' | 'success' | 'warning' | 'error' | 'info';
}

export default function Badge({ label, type = 'default' }: BadgeProps) {
  const styles = {
    default: 'bg-gray-100 text-gray-800',
    success: 'bg-green-50 text-green-700',
    warning: 'bg-yellow-50 text-yellow-700',
    error: 'bg-red-50 text-red-700',
    info: 'bg-blue-50 text-blue-700',
  };

  return (
    <span className={`px-2 py-1 text-xs font-semibold rounded-full ${styles[type]}`}>
      {label}
    </span>
  );
}
