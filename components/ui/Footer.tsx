// src/components/layout/Footer.tsx

import Link from 'next/link';

export function Footer() {
    return (
        <footer className="border-t border-slate-200 bg-slate-50 mt-24">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    <div>
                        <div className="font-mono text-lg font-bold mb-4">
                            <span className="text-slate-900">API</span>
                            <span className="text-slate-400">Atlas</span>
                        </div>
                        <p className="text-sm text-slate-600">
                            Curated directory of public APIs for developers who love exploring new integrations.
                        </p>
                    </div>

                    <div>
                        <h3 className="font-semibold text-slate-900 mb-4">Resources</h3>
                        <ul className="space-y-2">
                            <li>
                                <Link href="/apis" className="text-sm text-slate-600 hover:text-slate-900 transition-colors">
                                    Browse APIs
                                </Link>
                            </li>
                            <li>
                                <Link href="/categories" className="text-sm text-slate-600 hover:text-slate-900 transition-colors">
                                    Categories
                                </Link>
                            </li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="font-semibold text-slate-900 mb-4">About</h3>
                        <ul className="space-y-2">
                            <li>
                                <Link href="/about" className="text-sm text-slate-600 hover:text-slate-900 transition-colors">
                                    About Project
                                </Link>
                            </li>
                            <li>
                                <a
                                    href="https://github.com/yourusername/api-atlas"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-sm text-slate-600 hover:text-slate-900 transition-colors"
                                >
                                    GitHub
                                </a>
                            </li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="font-semibold text-slate-900 mb-4">Legal</h3>
                        <ul className="space-y-2">
                            <li>
                                <Link href="/privacy" className="text-sm text-slate-600 hover:text-slate-900 transition-colors">
                                    Privacy
                                </Link>
                            </li>
                            <li>
                                <Link href="/terms" className="text-sm text-slate-600 hover:text-slate-900 transition-colors">
                                    Terms
                                </Link>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="mt-12 pt-8 border-t border-slate-200">
                    <p className="text-sm text-slate-500 text-center">
                        © {new Date().getFullYear()} API Atlas. Built with Next.js for polymath developers.
                    </p>
                </div>
            </div>
        </footer>
    );
}