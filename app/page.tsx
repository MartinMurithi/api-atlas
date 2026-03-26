// src/app/page.tsx

import Link from 'next/link';
// import { getAllCategories } from '@/lib/data';
import { APICard } from '@/components/ui/ApiCard';
import { CategoryCard } from '@/features/CategoryCard';
import { SearchBar } from '@/features/SearchBar';
import { Button } from '@/components/ui/Button';
import { ArrowRight, Code2, Sparkles, Zap } from 'lucide-react';
import { API } from './types/api';

export default function HomePage() {
  // const featuredAPIs = getFeaturedAPIs().slice(0, 6);
  // const categories = getAllCategories().slice(0, 6);

  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-slate-50 to-white pt-20 pb-16 sm:pt-24 sm:pb-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-slate-100 rounded-full px-4 py-2 mb-6">
              <Sparkles className="h-4 w-4 text-slate-600" />
              <span className="text-sm font-medium text-slate-700">
                20+ curated APIs
              </span>
            </div>

            <h1 className="text-5xl sm:text-6xl font-bold tracking-tight text-slate-900 mb-6">
              Discover APIs for{' '}
              <span className="bg-linear-to-r from-slate-900 to-slate-600 bg-clip-text text-transparent">
                curious developers
              </span>
            </h1>

            <p className="text-xl text-slate-600 mb-10 max-w-2xl mx-auto">
              Your gateway to exploring public APIs. Find the perfect integration for your next project—from weather data to AI models.
            </p>

            <div className="mb-8">
              <SearchBar />
            </div>

            <div className="flex items-center justify-center gap-4 flex-wrap">
              <Link href="/apis">
                <Button size="lg">
                  Browse All APIs
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link href="/categories">
                <Button variant="secondary" size="lg">
                  Explore Categories
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Decorative elements */}
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden">
          <div className="absolute top-20 left-10 w-72 h-72 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse"></div>
          <div className="absolute top-40 right-10 w-72 h-72 bg-slate-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse" style={{ animationDelay: '1s' }}></div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 border-y border-slate-200 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 bg-slate-100 rounded-lg mb-3">
                <Code2 className="h-6 w-6 text-slate-900" />
              </div>
              <div className="text-3xl font-bold text-slate-900 mb-1">20+</div>
              <div className="text-sm text-slate-600">Curated APIs</div>
            </div>
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 bg-slate-100 rounded-lg mb-3">
                <Sparkles className="h-6 w-6 text-slate-900" />
              </div>
              <div className="text-3xl font-bold text-slate-900 mb-1">12</div>
              <div className="text-sm text-slate-600">Categories</div>
            </div>
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 bg-slate-100 rounded-lg mb-3">
                <Zap className="h-6 w-6 text-slate-900" />
              </div>
              <div className="text-3xl font-bold text-slate-900 mb-1">100%</div>
              <div className="text-sm text-slate-600">Free to Explore</div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured APIs */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-10">
            <div>
              <h2 className="text-3xl font-bold text-slate-900 mb-2">
                Featured APIs
              </h2>
              <p className="text-slate-600">
                Popular and well-documented APIs to get you started
              </p>
            </div>
            <Link href="/apis">
              <Button variant="ghost">
                View All
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>

          {/* <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredAPIs.map((api: API) => (
              <APICard key={api.id} api={api} />
            ))}
          </div> */}
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-10">
            <div>
              <h2 className="text-3xl font-bold text-slate-900 mb-2">
                Browse by Category
              </h2>
              <p className="text-slate-600">
                Find APIs organized by use case and domain
              </p>
            </div>
            <Link href="/categories">
              <Button variant="ghost">
                All Categories
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>

          {/* <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map((category) => (
              <CategoryCard key={category.id} category={category} count={category.count} />
            ))}
          </div> */}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-slate-900 text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Ready to start building?
          </h2>
          <p className="text-lg text-slate-300 mb-8 max-w-2xl mx-auto">
            Explore our curated collection of APIs and find the perfect integration for your next project.
          </p>
          <Link href="/apis">
            <Button
              size="lg"
              className="bg-white text-slate-900 hover:bg-slate-100"
            >
              Browse All APIs
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}