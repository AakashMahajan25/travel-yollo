import React from 'react';
import Image from 'next/image';

interface ProcessStep {
    id: string;
    number: string;
    title: string;
    description: string;
    icon: string;
}

const processSteps: ProcessStep[] = [
    {
        id: '1',
        number: '1',
        title: 'Discover',
        description: 'We listen to your vision and dreams.',
        icon: '/images/Group.png'
    },
    {
        id: '2',
        number: '2',
        title: 'Design',
        description: 'Our experts build a journey around you.',
        icon: '/images/img_group_gray_400.svg'
    },
    {
        id: '3',
        number: '3',
        title: 'Prepare',
        description: 'Everything is managed, down to the last detail.',
        icon: '/images/img_group_gray_400_60x64.svg'
    },
    {
        id: '4',
        number: '4',
        title: 'Travel',
        description: '24/7 concierge support, always just a message away.',
        icon: '/images/img_group_gray_400_74x46.svg'
    },
    {
        id: '5',
        number: '5',
        title: 'Reflect',
        description: 'We connect post-journey to make your next one even better.',
        icon: '/images/img_group_gray_400_56x70.svg'
    }
];

const CuratedProcessSection: React.FC = () => {
    return (
        <section className="w-full bg-global-10 py-[97px] sm:py-[136px] lg:py-[194px]">
            <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col justify-center items-end w-full">
                    <div className="flex flex-col gap-[14px] sm:gap-[20px] lg:gap-[28px] justify-start items-start w-full lg:w-[86%]">
                        <h2 className="text-[24px] sm:text-[32px] lg:text-[40px] font-light italic leading-[33px] sm:leading-[44px] lg:leading-[55px] text-global-1" style={{ fontFamily: 'Noto Serif' }}>
                            Curated. Seamless. Deeply Personal.
                        </h2>
                        <div className="flex flex-col lg:flex-row gap-[24px] sm:gap-[32px] lg:gap-[28px] justify-start items-start w-full">
                            {processSteps.map((step) => (
                                <div
                                    key={step.id}
                                    className="flex flex-col justify-between items-start w-full lg:w-1/5 aspect-square rounded-[8px] p-[20px] sm:p-[24px] lg:p-[28px] relative min-h-0"
                                    style={{ backgroundColor: '#F0ECDF' }}
                                >
                                    {/* Icon positioned at top right */}
                                    <div className="absolute top-[20px] sm:top-[24px] lg:top-[28px] right-[20px] sm:right-[24px] lg:right-[28px]">
                                        <Image
                                            src={step.icon}
                                            alt={step.title}
                                            width={56}
                                            height={56}
                                            className="w-[40px] h-[40px] sm:w-[48px] sm:h-[48px] lg:w-[56px] lg:h-[56px]"
                                        />
                                    </div>

                                    {/* Content positioned at bottom with flex-grow to push to bottom */}
                                    <div className="flex flex-col justify-end items-start w-full h-full pt-[60px] sm:pt-[72px] lg:pt-[84px]">
                                        <div className="flex flex-col gap-[4px] sm:gap-[6px] lg:gap-[8px] justify-start items-start w-full">
                                            <div className="flex items-baseline gap-[8px]">
                                                <span className="text-[20px] sm:text-[24px] lg:text-[28px] font-light italic leading-[24px] sm:leading-[28px] lg:leading-[32px] text-global-3" style={{ fontFamily: 'Noto Serif' }}>
                                                    {step.number}
                                                </span>
                                                <h3 className="text-[16px] sm:text-[18px] lg:text-[20px] font-light italic leading-[20px] sm:leading-[22px] lg:leading-[24px] text-global-3" style={{ fontFamily: 'Noto Serif' }}>
                                                    {step.title}
                                                </h3>
                                            </div>
                                            <p className="text-[11px] sm:text-[12px] lg:text-[13px] font-host-grotesk font-normal leading-[14px] sm:leading-[16px] lg:leading-[18px] text-global-2 w-full">
                                                {step.description}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default CuratedProcessSection;
