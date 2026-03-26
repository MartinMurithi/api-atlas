import Link from 'next/link';

export function Header() {
    return (
        <header className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/80 backdrop-blur-md">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex h-16 items-center justify-between">
                    <Link href="/" className="flex items-center space-x-2 group">
                        <div className="font-mono text-xl font-bold tracking-tight">
                            <span className="text-slate-900">API</span>
                            <span className="text-slate-400 group-hover:text-slate-900 transition-colors">Atlas</span>
                        </div>
                    </Link>

                    <nav className="hidden md:flex items-center space-x-8">
                        <Link
                            href="/apis"
                            className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors"
                        >
                            Browse APIs
                        </Link>
                        <Link
                            href="/categories"
                            className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors"
                        >
                            Categories
                        </Link>
                        <Link
                            href="/about"
                            className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors"
                        >
                            About
                        </Link>
                    </nav>
                </div>
            </div>
        </header>
    );
}