// src/app/apis/page.tsx

import { apis, searchAPIs } from '@/lib/data';
import { APICard } from '@/components/ui/ApiCard';
import { SearchInput } from '@/components/ui/SearchInput';

interface APIsPageProps {
    searchParams: { search?: string };
}

export const metadata = {
    title: 'Browse APIs',
    description: 'Explore our complete collection of public APIs',
};

export default function APIsPage({ searchParams }: APIsPageProps) {
    const searchQuery = searchParams.search || '';
    const apiss = searchQuery ? searchAPIs(searchQuery) : apis;

    return (
        <div className="py-16 bg-slate-50 min-h-screen">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="max-w-3xl mb-12">
                    <h1 className="text-4xl font-bold text-slate-900 mb-4">
                        {searchQuery ? 'Search Results' : 'All APIs'}
                    </h1>
                    <p className="text-lg text-slate-600 mb-8">
                        {searchQuery
                            ? `Found ${apis.length} ${apis.length === 1 ? 'API' : 'APIs'} matching "${searchQuery}"`
                            : `Browse ${apis.length} curated public APIs`
                        }
                    </p>
                    <SearchInput />
                </div>

                {/* Results */}
                {apis.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {apis.map((api) => (
                            <APICard key={api.slug} api={api} />
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-20">
                        <div className="text-6xl mb-4">🔍</div>
                        <h3 className="text-2xl font-semibold text-slate-900 mb-2">
                            No APIs found
                        </h3>
                        <p className="text-slate-600">
                            Try a different search term or browse all APIs
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
}