import { AlertCircle, CheckCircle, Info } from 'lucide-react';

interface AlertProps {
  type: 'success' | 'error' | 'info';
  title: string;
  message: string;
  onClose?: () => void;
}

export default function Alert({ type, title, message, onClose }: AlertProps) {
  const styles = {
    success: {
      bg: 'bg-green-50',
      border: 'border-green-200',
      icon: <CheckCircle className="text-green-600" size={20} />,
      titleColor: 'text-green-900',
      textColor: 'text-green-800',
    },
    error: {
      bg: 'bg-red-50',
      border: 'border-red-200',
      icon: <AlertCircle className="text-red-600" size={20} />,
      titleColor: 'text-red-900',
      textColor: 'text-red-800',
    },
    info: {
      bg: 'bg-blue-50',
      border: 'border-blue-200',
      icon: <Info className="text-blue-600" size={20} />,
      titleColor: 'text-blue-900',
      textColor: 'text-blue-800',
    },
  };

  const style = styles[type];

  return (
    <div className={`${style.bg} border ${style.border} rounded-lg p-4 flex gap-3`}>
      {style.icon}
      <div className="flex-1">
        <h3 className={`font-semibold ${style.titleColor}`}>{title}</h3>
        <p className={`text-sm ${style.textColor}`}>{message}</p>
      </div>
      {onClose && (
        <button
          onClick={onClose}
          className={`${style.textColor} hover:opacity-70`}
        >
          ✕
        </button>
      )}
    </div>
  );
}
