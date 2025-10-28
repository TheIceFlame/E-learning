import React from 'react';

const Banner = ({
                    title = "",
                    subtitle = "",
                    backgroundColor = '',
                    isRTL = true
                }) => {

    const bgColorClass = backgroundColor.startsWith('[') ? backgroundColor : `bg-${backgroundColor}`;
    const fullClass = `${bgColorClass} py-16 md:py-24 px-4 sm:px-8 lg:px-16`;

    return (
        <div
            className={fullClass}
            dir={isRTL ? 'rtl' : 'ltr'}
        >
            <div className={` mx-auto ${isRTL ? 'text-right' : 'text-left'}`}>
                {/* Title */}
                <h2 className="text-white text-4xl sm:text-5xl lg:text-6xl font-extrabold mb-4 leading-tight">
                    {title}
                </h2>

                {/* Subtitle */}
                <p className="text-white text-xl sm:text-2xl font-normal opacity-90">
                    {subtitle}
                </p>
            </div>
        </div>
    );
};

export default Banner;
