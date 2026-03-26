import { cn } from '@/lib/utils';
import { ButtonHTMLAttributes, forwardRef } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'ghost';
    size?: 'sm' | 'md' | 'lg';
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant = 'primary', size = 'md', children, ...props }, ref) => {
        return (
            <button
                ref={ref}
                className={cn(
                    'inline-flex items-center justify-center rounded-lg font-medium transition-all',
                    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2',
                    'disabled:opacity-50 disabled:pointer-events-none',
                    {
                        'bg-slate-900 text-white hover:bg-slate-800 focus-visible:ring-slate-900': variant === 'primary',
                        'bg-slate-100 text-slate-900 hover:bg-slate-200 focus-visible:ring-slate-500': variant === 'secondary',
                        'hover:bg-slate-100 focus-visible:ring-slate-500': variant === 'ghost',
                    },
                    {
                        'h-8 px-3 text-sm': size === 'sm',
                        'h-10 px-4': size === 'md',
                        'h-12 px-6 text-lg': size === 'lg',
                    },
                    className
                )}
                {...props}
            >
                {children}
            </button>
        );
    }
);

Button.displayName = 'Button';