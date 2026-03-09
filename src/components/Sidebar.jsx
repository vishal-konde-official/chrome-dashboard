import React, { useState } from 'react';
import sidebarData from '../data/sidebar.json';

const Sidebar = () => {
    const [copiedLink, setCopiedLink] = useState(null);

    const handleCopy = (e, link) => {
        e.preventDefault();
        e.stopPropagation();
        navigator.clipboard.writeText(link);
        setCopiedLink(link);
        setTimeout(() => setCopiedLink(null), 1500);
    };

    const renderLinkItem = (item, index) => (
        <div key={index} className="relative group">
            <a
                href={item.link}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-4 p-3 bg-white/5 hover:bg-white/10 border border-white/5 rounded-xl transition-all"
            >
                <img src={"/src/" + item.icon} alt="" className="w-6 h-6 object-contain opacity-80 group-hover:opacity-100" />
                <div className="flex-1 min-w-0">
                    <p className="text-white/80 group-hover:text-white text-sm font-medium truncate">{item.title}</p>
                    {item.time && <p className="text-[10px] text-white/40 font-mono uppercase">{item.time}</p>}
                </div>
            </a>

            {/* Copy Button */}
            <button
                onClick={(e) => handleCopy(e, item.link)}
                className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 rounded-md bg-white/5 text-white/40 hover:text-white opacity-0 group-hover:opacity-100 transition-opacity"
            >
                {copiedLink === item.link ? (
                    <span className="text-sm text-green-400 font-bold px-1">Copied!</span>
                ) : (
                    <div className='flex flew-row text-sm cursor-pointer justify-center items-center'>
                        Copy&ensp;
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                        </svg>
                    </div>
                )}
            </button>
        </div>
    );

    const glasseffect = "p-8 bg-white/5 backdrop-blur-md border border-white/20 rounded-3xl shadow-2xl overflow-hidden"
    return (
        <div className="space-y-8 ">
            {/* Important Links Section */}
            <section className={glasseffect}>
                <div className="flex items-center gap-3 mb-6">
                    <h2 className="text-xl font-semibold text-white border-l-4 border-white/50 pl-4">
                        Links
                    </h2>
                </div>
                <div className="space-y-2">
                    {sidebarData.importantLinks.map(renderLinkItem)}
                </div>
            </section>

            {/* Meetings Section */}
            <section className={glasseffect}>
                <div className="flex items-center gap-3 mb-6">
                    <h2 className="text-xl font-semibold text-white border-l-4 border-white/50 pl-4">
                        Meetings
                    </h2>
                </div>
                <div className="space-y-2">
                    {sidebarData.meetings.map(renderLinkItem)}
                </div>
            </section>
        </div>
    );
};

export default Sidebar;