import React from 'react';
import Image from 'next/image';
import Button from '@/components/ui/Button';

interface TravelCategory {
    id: string;
    title: string;
    subtitle: string;
    image: string;
}

const travelCategories: TravelCategory[] = [
    {
        id: '1',
        title: 'Adventure',
        subtitle: 'Thrill meets luxury.',
        image: '/images/img_cascade_boat_cl.png'
    },
    {
        id: '2',
        title: 'Honeymoon',
        subtitle: 'Romance in style.',
        image: '/images/img_cascade_boat_cl_552x480.png'
    },
    {
        id: '3',
        title: 'Family',
        subtitle: 'Travel that brings everyone closer.',
        image: '/images/img_cascade_boat_cl_1.png'
    },
    {
        id: '4',
        title: 'Beach',
        subtitle: 'Barefoot bliss, elevated.',
        image: '/images/img_cascade_boat_cl_2.png'
    }
];

const BeyondItinerarySection: React.FC = () => {
    return (
        <>
            {/* Beyond the Itinerary Section */}
            <section className="relative w-full mt-[111px] sm:mt-[156px] lg:mt-[222px] overflow-hidden">
                <div className="flex flex-col lg:flex-row gap-[132px] sm:gap-[185px] lg:gap-[264px] justify-start items-end w-full px-[26px] sm:px-[37px] lg:px-[52px]">
                    <div className="flex flex-col gap-[116px] sm:gap-[163px] lg:gap-[232px] justify-start items-start w-full lg:flex-1">
                        <div className="relative w-full lg:w-[48%] max-w-[800px]">
                            <div className="w-full lg:w-[74%] h-[406px] sm:h-[570px] lg:h-[812px] bg-global-9"></div>
                            <div className="absolute top-[60px] sm:top-[84px] lg:top-[120px] right-0 w-[226px] sm:w-[317px] lg:w-[452px] h-[283px] sm:h-[397px] lg:h-[566px]">
                                <Image
                                    src="/images/img_shutterstock_1995820526_566x448.png"
                                    alt="Travel Expert"
                                    width={448}
                                    height={566}
                                    className="w-full h-full object-cover rounded-t-[224px] rounded-b-[20px] ring-1 ring-black/5 shadow-lg"
                                />
                                <div className="absolute bottom-[11px] sm:bottom-[15px] lg:bottom-[22px] left-[24px] sm:left-[34px] lg:left-[49px] right-[24px] sm:right-[34px] lg:right-[49px]">
                                    <Image
                                        src="/images/img_vector_black_900.svg"
                                        alt="Decorative Vector"
                                        width={402}
                                        height={480}
                                        className="w-full h-auto"
                                    />
                                </div>
                            </div>
                        </div>
                        <h2 className="text-[24px] sm:text-[32px] lg:text-[40px] font-light italic leading-[33px] sm:leading-[44px] lg:leading-[55px] text-global-1 pl-[97px] sm:pl-[136px] lg:pl-[194px] pr-4 sm:pr-6 lg:pr-8" style={{ fontFamily: 'Noto Serif' }}>
                            The World, Tailored To Your Passions...
                        </h2>
                    </div>
                    <div className="flex flex-col gap-[35px] sm:gap-[49px] lg:gap-[70px] justify-start items-start w-full lg:w-[40%] mb-[162px] sm:mb-[227px] lg:mb-[324px]">
                        <p className="text-[13px] sm:text-[16px] lg:text-[18px] font-host-grotesk font-light leading-[18px] sm:leading-[22px] lg:leading-[26px] text-global-2 w-full">
                            At TravelYollo, we do not just plan trips—we craft extraordinary experiences. Born from a passion for seamless, immersive, and unforgettable travel, we specialize in curating bespoke journeys that redefine luxury and adventure.<br /><br />
                            We make travel feel effortless—so you can focus on what matters most: living the experience. Whether it is remote, rugged, or richly indulgent, every journey is crafted with care to blend seamless planning with unforgettable moments.<br /><br />
                            Whether it is a private safari in the Serengeti, an exclusive villa retreat on the Amalfi Coast, or an Arctic expedition under the Northern Lights, we ensure every detail is meticulously designed for an unparalleled experience.<br /><br />
                            At TravelYollo, we do not just take you places—we take you beyond the expected. Let us turn your travel dreams into reality.
                        </p>
                        <Button
                            variant="outline"
                            size="md"
                            className="border border-global-1 text-global-2 bg-transparent hover:bg-global-1 hover:text-global-5 rounded-[26px] px-4 sm:px-6 lg:px-[22px] py-2 sm:py-3 lg:py-[14px] text-sm sm:text-base lg:text-[18px] font-host-grotesk font-normal leading-[17px] sm:leading-[20px] lg:leading-[24px] pl-[16px] sm:pl-[22px] lg:pl-[32px]"
                        >
                            Meet Our Travel Experts
                        </Button>
                    </div>
                </div>
                <h2 className="text-[24px] sm:text-[32px] lg:text-[40px] font-light italic leading-[33px] sm:leading-[44px] lg:leading-[55px] text-global-3 text-center mt-[162px] sm:mt-[227px] lg:mt-[324px]" style={{ fontFamily: 'Noto Serif' }}>
                    Beyond the itinerary your passport to the extraordinary.
                </h2>
            </section>

            {/* Travel Categories Section */}
            <section className="w-full overflow-hidden">
                <div className="flex w-full">
                    {travelCategories.map((category) => (
                        <div key={category.id} className="relative w-1/4 h-[276px] sm:h-[387px] lg:h-[552px] bg-global-1">
                            <Image
                                src={category.image}
                                alt={category.title}
                                fill
                                className="object-cover"
                            />
                            <div className="absolute inset-0 flex flex-col justify-center items-center px-4 sm:px-6 lg:px-[56px]">
                                <h3 className="text-[19px] sm:text-[26px] lg:text-[32px] font-light italic leading-[26px] sm:leading-[36px] lg:leading-[44px] text-global-5 text-center" style={{ fontFamily: 'Noto Serif' }}>
                                    {category.title}
                                </h3>
                                <p className="text-[11px] sm:text-[15px] lg:text-[18px] font-host-grotesk font-light leading-[15px] sm:leading-[20px] lg:leading-[24px] text-global-5 text-center">
                                    {category.subtitle}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        </>
    );
};

export default BeyondItinerarySection;
