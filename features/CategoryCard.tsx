import Link from 'next/link';
import { CategoryInfo } from '@/app/types/api';
import { ArrowRight } from 'lucide-react';

interface CategoryCardProps {
    category: CategoryInfo;
    count?: number;
}

export function CategoryCard({ category, count }: CategoryCardProps) {
    return (
        <Link href={`/categories/${category.id}`}>
            <div className="group h-full bg-linear-to-br from-slate-50 to-slate-100 border border-slate-200 rounded-lg p-6 hover:border-slate-900 hover:shadow-md transition-all duration-200">
                <div className="flex items-center justify-between mb-3">
                    <span className="text-4xl">{category.icon}</span>
                    <ArrowRight className="h-5 w-5 text-slate-400 group-hover:text-slate-900 group-hover:translate-x-1 transition-all" />
                </div>

                <h3 className="font-semibold text-lg text-slate-900 mb-2">
                    {category.name}
                </h3>

                <p className="text-sm text-slate-600 mb-3 line-clamp-2">
                    {category.description}
                </p>

                {count !== undefined && (
                    <div className="text-xs font-medium text-slate-500">
                        {count} {count === 1 ? 'API' : 'APIs'}
                    </div>
                )}
            </div>
        </Link>
    );
}