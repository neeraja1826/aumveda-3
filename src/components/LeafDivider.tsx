import { Leaf } from 'lucide-react';

interface LeafDividerProps {
  variant?: 'light' | 'dark';
}

export default function LeafDivider({ variant = 'light' }: LeafDividerProps) {
  const bgColor = variant === 'light' ? 'bg-cream' : 'bg-white';
  const lineColor = variant === 'light' ? 'bg-border' : 'bg-cream-dark';

  return (
    <div className={`${bgColor} py-8`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-center gap-4">
        <div className={`h-px flex-1 ${lineColor}`} />
        <div className="flex items-center gap-2">
          <Leaf className="w-5 h-5 text-primary/40 -rotate-45" />
          <Leaf className="w-6 h-6 text-primary/60" />
          <Leaf className="w-5 h-5 text-primary/40 rotate-45" />
        </div>
        <div className={`h-px flex-1 ${lineColor}`} />
      </div>
    </div>
  );
}
