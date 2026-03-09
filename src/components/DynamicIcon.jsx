import React, { useState } from 'react';

const DynamicIcon = ({ url, title, className }) => {
    const [error, setError] = useState(false);

    // Extract domain for the favicon service
    const getDomain = (link) => {
        try {
            return new URL(link).hostname;
        } catch (e) {
            return '';
        }
    };

    const domain = getDomain(url);

    // High-quality favicon service (Vemetric or Google)
    const iconSrc = `https://favicon.vemetric.com/${domain}?size=64`;

    if (error || !domain) {
        return (
            <div className={`${className} bg-white/10 flex items-center justify-center text-white/50 text-xs font-bold rounded-xl`}>
                {title ? title.charAt(0).toUpperCase() : '?'}
            </div>
        );
    }

    return (
        <img
            src={iconSrc}
            alt={title}
            className={className}
            onError={() => setError(true)}
        />
    );
};

export default DynamicIcon;