import React from 'react';
import Image from 'next/image';

const NotJustTravelSection: React.FC = () => {
    return (
        <section className="w-full bg-global-10 py-[48px] sm:py-[68px] lg:py-[96px] mt-[-1px]">
            <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col justify-start items-start w-full mb-[9px] sm:mb-[13px] lg:mb-[18px]">
                    <h2 className="text-[24px] sm:text-[32px] lg:text-[40px] font-light italic leading-[33px] sm:leading-[44px] lg:leading-[55px] text-global-1 mb-[54px] sm:mb-[76px] lg:mb-[108px]" style={{ fontFamily: 'Noto Serif' }}>
                        <span className="uppercase">N</span>
                        <span className="lowercase">ot Just Travel. </span>
                        <span className="uppercase">A Journey Curated for You.</span>
                    </h2>
                    <div className="flex flex-col lg:flex-row justify-start items-end w-full gap-8 lg:gap-0 mt-[41px] sm:mt-[58px] lg:mt-[82px] mr-[39px] sm:mr-[55px] lg:mr-[78px] ml-[41px] sm:ml-[58px] lg:ml-[82px]">
                        <p className="text-[17px] sm:text-[20px] lg:text-[24px] font-light italic leading-[22px] sm:leading-[26px] lg:leading-[31px] text-global-2 text-center w-full lg:w-[14%] mb-[65px] sm:mb-[91px] lg:mb-[130px]" style={{ fontFamily: 'Noto Serif' }}>
                            Your Personal Travel Concierge
                        </p>
                        <div className="flex flex-col sm:flex-row justify-between items-center w-full lg:flex-1 px-[65px] sm:px-[91px] lg:px-[130px] gap-8 sm:gap-4">
                            <div className="relative w-full sm:w-[42%] max-w-[294px]">
                                <Image
                                    src="/images/img_shutterstock_1995820526.png"
                                    alt="Handpicked Experiences"
                                    width={292}
                                    height={370}
                                    className="w-full h-auto rounded-t-[146px] rounded-b-[20px]"
                                />
                                <div className="absolute inset-0 bg-global-3 rounded-t-[146px] rounded-b-[20px] flex flex-col justify-center items-center px-[19px] sm:px-[27px] lg:px-[38px] py-[58px] sm:py-[82px] lg:py-[116px]">
                                    <p className="text-[17px] sm:text-[20px] lg:text-[24px] font-light italic leading-[22px] sm:leading-[26px] lg:leading-[31px] text-global-5 text-center mt-[22px] sm:mt-[31px] lg:mt-[44px]" style={{ fontFamily: 'Noto Serif' }}>
                                        Handpicked Experiences Across<br />the World
                                    </p>
                                </div>
                            </div>
                        </div>
                        <p className="text-[17px] sm:text-[20px] lg:text-[24px] font-light italic leading-[22px] sm:leading-[26px] lg:leading-[31px] text-global-2 text-center w-full lg:w-[16%] mb-[58px] sm:mb-[82px] lg:mb-[116px]" style={{ fontFamily: 'Noto Serif' }}>
                            Trusted by Travelers Who have Seen the World
                        </p>
                    </div>
                    <p className="text-[13px] sm:text-[16px] lg:text-[18px] font-host-grotesk font-light leading-[17px] sm:leading-[20px] lg:leading-[24px] text-global-2 text-center w-auto mt-[7px] sm:mt-[10px] lg:mt-[14px] ml-[219px] sm:ml-[308px] lg:ml-[438px]">
                        No templates. Only journeys<br />as unique as you are.
                    </p>
                </div>
            </div>
        </section>
    );
};

export default NotJustTravelSection;
