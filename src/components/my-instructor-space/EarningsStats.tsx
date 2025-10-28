import React, { useState } from 'react';
import { useTranslation } from "react-i18next";

const EarningsStats: React.FC = () => {
    const { t, i18n: { language } } = useTranslation();
    const [currentLanguage] = useState(language);

    const cards = [
        {
            key: 'thisMonth',
            title: t('earnings.thisMonth'),
            value: '1,240',
            detail: t('earnings.thisMonthDetail'),
            valueColor: 'text-green-600',
        },
        {
            key: 'totalEarnings',
            title: t('earnings.totalEarnings'),
            value: '5,980',
            detail: t('earnings.totalEarningsDetail'),
            valueColor: 'text-gray-900',
        },
        {
            key: 'pendingPayment',
            title: t('earnings.pendingPayment'),
            value: '680',
            detail: t('earnings.pendingPaymentDetail'),
            valueColor: 'text-red-500',
        },
    ];

    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8" dir={currentLanguage === 'ar' ? 'rtl' : 'ltr'}>
            {cards.reverse().map((card) => (
                <div
                    key={card.key}
                    className="p-6 rounded-xl shadow-sm bg-white border border-gray-200 flex flex-col justify-start"
                >
                    <h3 className="text-base font-medium text-gray-500 mb-4">{card.title}</h3>
                    <div className={`text-2xl font-bold ${card.valueColor} mb-1`}>
                        {card.value} {t('TND')}
                    </div>
                    <p className="text-xs text-gray-500">{card.detail}</p>
                </div>
            ))}
        </div>
    );
};

export default EarningsStats;
