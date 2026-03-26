'use client';

import { Search } from 'lucide-react';
import { InputHTMLAttributes, forwardRef } from 'react';
import { cn } from '@/lib/utils';

type SearchInputProps = InputHTMLAttributes<HTMLInputElement>

export const SearchInput = forwardRef<HTMLInputElement, SearchInputProps>(
    ({ className, ...props }, ref) => {
        return (
            <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                <input
                    ref={ref}
                    type="search"
                    className={cn(
                        'w-full h-12 pl-10 pr-4 rounded-lg border border-slate-200',
                        'bg-white text-slate-900 placeholder:text-slate-400',
                        'focus:outline-none focus:ring-2 focus:ring-slate-900 focus:border-transparent',
                        'transition-all',
                        className
                    )}
                    {...props}
                />
            </div>
        );
    }
);

SearchInput.displayName = 'SearchInput';