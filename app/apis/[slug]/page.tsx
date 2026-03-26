// src/app/apis/[slug]/page.tsx

import { notFound } from 'next/navigation';
import Link from 'next/link';
import { getAPIById, apis } from '@/lib/data';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import {
    ExternalLink,
    Lock,
    Shield,
    Zap,
    Check,
    X,
    Clock,
    DollarSign,
    BookOpen,
    ArrowLeft
} from 'lucide-react';

interface APIPageProps {
    params: { slug: string };
}

export async function generateStaticParams() {
    return apis.map((api) => ({
        slug: api.slug,
    }));
}

export async function generateMetadata({ params }: APIPageProps) {
    const api = getAPIById(params.slug);

    if (!api) {
        return {
            title: 'API Not Found',
        };
    }

    return {
        title: api.name,
        description: api.description,
    };
}

export default function APIPage({ params }: APIPageProps) {
    const api = getAPIById(params.slug);

    if (!api) {
        notFound();
    }

    const authIcons = {
        apiKey: <Shield className="h-5 w-5" />,
        oauth: <Lock className="h-5 w-5" />,
        bearer: <Shield className="h-5 w-5" />,
        none: <Zap className="h-5 w-5" />,
    };

    return (
        <div className="py-16 bg-slate-50 min-h-screen">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl">
                {/* Back Button */}
                <Link href="/apis">
                    <Button variant="ghost" className="mb-8">
                        <ArrowLeft className="mr-2 h-4 w-4" />
                        Back to APIs
                    </Button>
                </Link>

                {/* Header */}
                <div className="bg-white rounded-lg border border-slate-200 p-8 mb-6">
                    <div className="flex items-start justify-between mb-4">
                        <div>
                            <h1 className="text-4xl font-bold text-slate-900 mb-2">
                                {api.name}
                            </h1>
                            {api.auth && (
                                <Badge variant="warning">Featured</Badge>
                            )}
                        </div>
                    </div>

                    <p className="text-lg text-slate-600 mb-6">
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

                    <div className="flex gap-3">
                        <a href={api.url} target="_blank" rel="noopener noreferrer">
                            <Button>
                                Visit Website
                                <ExternalLink className="ml-2 h-4 w-4" />
                            </Button>
                        </a>
                        {api.https && (
                            <a href={api.url} target="_blank" rel="noopener noreferrer">
                                <Button variant="secondary">
                                    <BookOpen className="mr-2 h-4 w-4" />
                                    Documentation
                                </Button>
                            </a>
                        )}
                    </div>
                </div>

                {/* Details Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    {/* Authentication */}
                    <div className="bg-white rounded-lg border border-slate-200 p-6">
                        <div className="flex items-center gap-3 mb-4">
                            {api.auth}
                            <h3 className="text-lg font-semibold text-slate-900">
                                Authentication
                            </h3>
                        </div>
                        <p className="text-slate-600">
                            {api.auth === 'none' ? 'No authentication required' :
                                api.auth === 'apiKey' ? 'API Key required' :
                                    api.auth === 'oauth' ? 'OAuth 2.0 authentication' :
                                        'Bearer token authentication'}
                        </p>
                    </div>

                    {/* Features */}
                    <div className="bg-white rounded-lg border border-slate-200 p-6">
                        <h3 className="text-lg font-semibold text-slate-900 mb-4">
                            Features
                        </h3>
                        <div className="space-y-2">
                            <div className="flex items-center gap-2 text-sm">
                                {api.https ? (
                                    <Check className="h-4 w-4 text-emerald-600" />
                                ) : (
                                    <X className="h-4 w-4 text-red-600" />
                                )}
                                <span className="text-slate-600">HTTPS Support</span>
                            </div>
                            <div className="flex items-center gap-2 text-sm">
                                {api.https ? (
                                    <Check className="h-4 w-4 text-emerald-600" />
                                ) : (
                                    <X className="h-4 w-4 text-red-600" />
                                )}
                                <span className="text-slate-600">CORS Enabled</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Long Description */}
                {api.description && (
                    <div className="bg-white rounded-lg border border-slate-200 p-8 mb-6">
                        <h2 className="text-2xl font-bold text-slate-900 mb-4">
                            About this API
                        </h2>
                        <p className="text-slate-600 leading-relaxed">
                            {api.description}
                        </p>
                    </div>
                )}

                {/* Use Cases */}
                {/* {api.examples && api.examples.length > 0 && (
                    <div className="bg-white rounded-lg border border-slate-200 p-8">
                        <h2 className="text-2xl font-bold text-slate-900 mb-4">
                            Use Cases
                        </h2>
                        <ul className="space-y-3">
                            {api.examples.map((example, index) => (
                                <li key={index} className="flex items-start gap-3">
                                    <div className="mt-1 flex-shrink-0">
                                        <div className="h-6 w-6 rounded-full bg-slate-100 flex items-center justify-center">
                                            <span className="text-xs font-medium text-slate-600">
                                                {index + 1}
                                            </span>
                                        </div>
                                    </div>
                                    <span className="text-slate-600">{example}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                )} */}
            </div>
        </div>
    );
}