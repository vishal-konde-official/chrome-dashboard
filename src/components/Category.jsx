import React, { useState } from 'react';

const Category = ({ data }) => {
    const [copiedLink, setCopiedLink] = useState(null);

    const handleCopy = (e, link) => {
        e.preventDefault();
        e.stopPropagation();
        navigator.clipboard.writeText(link);
        setCopiedLink(link);
        setTimeout(() => setCopiedLink(null), 2000);
    };

    const glasseffect = "p-8 bg-white/5 backdrop-blur-md border border-white/20 rounded-3xl shadow-2xl overflow-hidden"
    // Helper to determine if we should use local asset or dynamic fetch
    const getIconSrc = (item) => {
        // If the JSON explicitly points to an asset that exists in our folder
        if (item.icon && item.icon.includes('/assets/icons/')) {
            return "/src/" + item.icon;
        }

        // Fallback to dynamic fetching for external links
        try {
            const domain = new URL(item.link).hostname;
            return `https://favicon.vemetric.com/${domain}?size=64`;
        } catch {
            return 'https://via.placeholder.com/48?text=Link';
        }
    };

    return (
        <div className={"space-y-10 " + glasseffect}>
            {data.map((cat, idx) => (
                <section key={idx} className="animate-fade-in">
                    <h2 className="text-xl font-semibold text-white mb-6 flex items-center gap-2">
                        <span className="w-1.5 h-6 bg-indigo-500 rounded-full"></span>
                        {cat.category}
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        {cat.items.map((item, i) => (
                            <div key={i} className="relative group">
                                <a
                                    href={item.link}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="flex items-center gap-4 p-4 bg-white/5 hover:bg-white/10 border border-white/5 rounded-2xl transition-all h-full"
                                >
                                    <div className="w-10 h-10 flex-shrink-0 bg-white/10 rounded-xl p-2">
                                        <img
                                            src={getIconSrc(item)}
                                            alt={item.title}
                                            className="w-full h-full object-contain"
                                            onError={(e) => { e.target.src = 'https://via.placeholder.com/48?text=Icon' }}
                                        />
                                    </div>
                                    <span className="text-white/90 font-medium truncate pr-8">{item.title}</span>
                                </a>

                                <button
                                    onClick={(e) => handleCopy(e, item.link)}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-lg bg-white/10 text-white/50 hover:text-white opacity-0 group-hover:opacity-100 transition-all"
                                >
                                    {copiedLink === item.link ? (
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                        </svg>
                                    ) : (
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3" />
                                        </svg>
                                    )}
                                </button>
                            </div>
                        ))}
                    </div>
                </section>
            ))}
        </div>
    );
};

export default Category;