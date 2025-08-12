import React from 'react';
import Button from '@/components/ui/Button';

/**
 * Hero section component displaying the main banner with call-to-action buttons
 * Features a background image overlay with centered content and responsive design
 */
const HeroSection: React.FC = () => {
    return (
        <section
            className="relative w-full h-[480px] sm:h-[600px] md:h-[680px] lg:h-[760px] bg-cover bg-center overflow-hidden"
            style={{ backgroundImage: "url('/images/img_shutterstock2527930135_1.png')" }}
        >
            {/* Overlay for better text readability */}
            <div className="absolute inset-0 bg-global-2"></div>
            
            {/* Hero Content */}
            <div className="relative z-10 flex flex-col justify-center items-center h-full px-4 sm:px-6 lg:px-8">
                <div className="w-full max-w-[1440px] mx-auto text-center">
                    {/* Main Heading */}
                    <h1 
                        className="text-[29px] sm:text-[40px] md:text-[48px] lg:text-[58px] font-light italic leading-[40px] sm:leading-[55px] md:leading-[65px] lg:leading-[79px] text-global-5 capitalize mb-2 sm:mb-4 lg:mb-[8px] text-balance" 
                        style={{ fontFamily: 'Noto Serif' }}
                    >
                        Wonder Isn't A Place. It's How We Travel.
                    </h1>
                    
                    {/* Subtitle */}
                    <p className="text-[14px] sm:text-[16px] md:text-[18px] lg:text-[20px] font-host-grotesk font-light leading-[19px] sm:leading-[22px] md:leading-[24px] lg:leading-[27px] text-global-5 mb-[28px] sm:mb-[36px] lg:mb-[48px] mt-3 sm:mt-4 lg:mt-5 text-balance">
                        From timeless landscapes to tailored details, we design journeys that stay with you.
                    </p>
                    
                    {/* Call-to-Action Buttons */}
                    <div className="flex flex-col sm:flex-row gap-4 sm:gap-5 lg:gap-7 justify-center items-center">
                        <Button
                            variant="secondary"
                            size="md"
                            className="bg-white text-black hover:bg-neutral-100 rounded-full px-6 sm:px-8 lg:px-10 py-2 sm:py-3 lg:py-[14px] text-sm sm:text-base lg:text-[18px] font-host-grotesk font-normal leading-[19px] sm:leading-[22px] lg:leading-[24px] shadow"
                            style={{ borderRadius: '9999px' }}
                        >
                            Explore Destinations
                        </Button>
                        <Button
                            variant="outline"
                            size="md"
                            className="border border-global-5 text-global-5 bg-transparent hover:bg-global-5 hover:text-global-1 rounded-full px-6 sm:px-8 lg:px-16 py-2 sm:py-3 lg:py-[14px] text-sm sm:text-base lg:text-[18px] font-host-grotesk font-normal leading-[19px] sm:leading-[22px] lg:leading-[24px] shadow"
                            style={{ borderRadius: '9999px' }}
                        >
                            Plan My Trip
                        </Button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default HeroSection;
