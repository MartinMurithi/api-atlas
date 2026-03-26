// src/components/features/APICard.tsx

import Link from 'next/link';
import { API } from '@/app/types/api';
import { Badge } from '@/components/ui/Badge';
import { ExternalLink, Lock, Shield, Zap } from 'lucide-react';

interface APICardProps {
    api: API;
}

export function APICard({ api }: APICardProps) {
    const authIcons = {
        apiKey: <Shield className="h-3.5 w-3.5" />,
        oauth: <Lock className="h-3.5 w-3.5" />,
        bearer: <Shield className="h-3.5 w-3.5" />,
        none: <Zap className="h-3.5 w-3.5" />,
    };

    return (
        <Link href={`/apis/${api.slug}`}>
            <div className="group h-full bg-white border border-slate-200 rounded-lg p-6 hover:border-slate-900 hover:shadow-lg transition-all duration-200">
                <div className="flex items-start justify-between mb-3">
                    <h3 className="font-semibold text-lg text-slate-900 group-hover:text-slate-900">
                        {api.name}
                    </h3>
                    {api.category && (
                        <Badge variant="warning" className="ml-2">Featured</Badge>
                    )}
                </div>

                <p className="text-sm text-slate-600 mb-4 line-clamp-2">
                    {api.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-4">
                    {api.slug
                        .split('-')
                        .slice(0, 3)
                        .map((word) => (
                            <Badge key={word} variant="outline" className="text-xs">
                                {word}
                            </Badge>
                        ))}
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                    <div className="flex items-center gap-3 text-xs text-slate-500">
                        <span className="flex items-center gap-1">
                            {authIcons[api.auth]}
                            {api.auth === 'none' ? 'No Auth' : api.auth.toUpperCase()}
                        </span>
                        {/* <span className={`px-2 py-0.5 rounded-full ${api.pricing === 'free' ? 'bg-emerald-100 text-emerald-700' :
                                api.pricing === 'freemium' ? 'bg-blue-100 text-blue-700' :
                                    'bg-amber-100 text-amber-700'
                            }`}>
                            {api.pricing.charAt(0).toUpperCase() + api.pricing.slice(1)}
                        </span> */}
                    </div>

                    <ExternalLink className="h-4 w-4 text-slate-400 group-hover:text-slate-900 transition-colors" />
                </div>
            </div>
        </Link>
    );
}