import React from 'react';

const Layout = ({ children, searchQuery, setSearchQuery }) => {
    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-800 to-slate-900 p-4 md:p-8">
            <div className="max-w-8xl mx-auto flex flex-col">
                <header className="p-6 border-b border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
                    <h1 className="text-2xl font-bold text-white">Resources</h1>
                    <input
                        type="text"
                        placeholder="Search links..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full md:w-80 bg-white/10 border border-white/20 rounded-xl py-2 px-4 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
                    />
                </header>
                <main className="flex-1 p-6">{children}</main>
            </div>
        </div>
    );
};

export default Layout;