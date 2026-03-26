import { cn } from '@/lib/utils';

interface BadgeProps {
    children: React.ReactNode;
    variant?: 'default' | 'success' | 'warning' | 'outline';
    className?: string;
}

export function Badge({ children, variant = 'default', className }: BadgeProps) {
    return (
        <span
            className={cn(
                'inline-flex items-center rounded-md px-2 py-0.5 text-xs font-medium',
                {
                    'bg-slate-100 text-slate-800': variant === 'default',
                    'bg-emerald-100 text-emerald-800': variant === 'success',
                    'bg-amber-100 text-amber-800': variant === 'warning',
                    'border border-slate-300 text-slate-700': variant === 'outline',
                },
                className
            )}
        >
            {children}
        </span>
    );
}