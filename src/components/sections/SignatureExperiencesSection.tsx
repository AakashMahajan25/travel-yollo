import React, { useRef, useEffect } from 'react';
import Image from 'next/image';
import Button from '@/components/ui/Button';
import { useExperiencesStore } from '@/store/experiencesStore';

interface SignatureExperiencesSectionProps {
    applySigTransforms: () => void;
    scheduleSigTransforms: () => void;
    sigCarouselRef: React.RefObject<HTMLDivElement>;
    scrollSigCarousel: (direction: -1 | 1) => void;
}

const SignatureExperiencesSection: React.FC<SignatureExperiencesSectionProps> = ({
    applySigTransforms,
    scheduleSigTransforms,
    sigCarouselRef,
    scrollSigCarousel,
}) => {
    const { items: experiences, loading: experiencesLoading } = useExperiencesStore();

    return (
        <>
            {/* Signature Experiences Cards (edge-to-edge with wavy layout) */}
            <section className="w-full mt-[37px] sm:mt-[52px] lg:mt-[74px]">
                <div id="sig-carousel" className="px-0 py-24 sm:py-28 lg:py-36">
                    <div
                        ref={sigCarouselRef}
                        className="flex gap-8 sm:gap-10 lg:gap-12 overflow-x-auto no-scrollbar snap-x snap-mandatory relative"
                        style={{
                            paddingTop: '140px',
                            paddingBottom: '60px',
                            marginTop: '-140px',
                            marginBottom: '-60px',
                            paddingLeft: '20px',
                            paddingRight: '20px'
                        }}
                        onWheel={(e) => {
                            if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
                                e.currentTarget.scrollLeft += e.deltaY;
                                e.preventDefault();
                            }
                        }}
                        onScroll={scheduleSigTransforms}
                    >
                        {(experiencesLoading ? Array.from({ length: 5 }).map((_, idx) => ({ id: `skeleton-${idx}`, title: 'Loading...', duration: '', image: '' })) : experiences).map((experience: any) => (
                            <div
                                key={experience.id}
                                className={`relative flex-shrink-0 snap-start w-[68vw] sm:w-[56vw] md:w-[38vw] lg:w-[296px] max-w-[296px]`}
                                style={{
                                    transformOrigin: 'center bottom',
                                }}
                            >
                                {experience.image ? (
                                    <Image
                                        src={experience.image}
                                        alt={experience.title}
                                        width={296}
                                        height={398}
                                        className="w-full h-auto rounded-[16px]"
                                    />
                                ) : (
                                    <div className="w-[296px] h-[398px] bg-global-7 animate-pulse rounded-[16px]" />
                                )}
                                <div className="absolute inset-0 bg-gradient-to-t from-global-1/80 to-transparent rounded-[16px] flex flex-col justify-end p-4 sm:p-6 lg:p-[22px]">
                                    <div className="flex justify-between items-end">
                                        <h3 className="text-[14px] sm:text-[17px] lg:text-[20px] font-host-grotesk font-medium leading-[18px] sm:leading-[22px] lg:leading-[26px] text-global-5 flex-1 line-clamp-2">
                                            {experience.title}
                                        </h3>
                                        {experience.duration && (
                                            <span className="text-[10px] sm:text-[12px] lg:text-[14px] font-host-grotesk font-normal leading-[13px] sm:leading-[16px] lg:leading-[19px] text-global-5 ml-2">
                                                {experience.duration}
                                            </span>
                                        )}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Navigation Controls */}
            <div className="flex justify-center items-center w-full mt-[15px] sm:mt-[21px] lg:mt-[30px]">
                <div className="flex justify-center items-center gap-2 sm:gap-3 lg:gap-4">
                    <Image onClick={() => scrollSigCarousel(-1)} src="/images/img_xmlid_222.svg" alt="Previous" width={8} height={14} className="w-2 h-3.5 cursor-pointer" role="button" aria-controls="sig-carousel" />
                    <Image onClick={() => scrollSigCarousel(-1)} src="/images/img_xmlid_222.svg" alt="Previous" width={8} height={14} className="w-2 h-3.5 cursor-pointer" role="button" aria-controls="sig-carousel" />
                    <div className="flex flex-col justify-start items-start ml-3 sm:ml-4 lg:ml-[18px] mt-1 lg:mt-[4px]">
                        <div className="h-1 w-[145px] sm:w-[203px] lg:w-[290px] bg-global-7 mr-3 sm:mr-4 lg:mr-[18px]"></div>
                        <div className="h-1 w-[34px] sm:w-[48px] lg:w-[68px] bg-global-4 -mt-1"></div>
                    </div>
                    <Image onClick={() => scrollSigCarousel(1)} src="/images/img_arrow_right.svg" alt="Next" width={8} height={14} className="w-2 h-3.5 cursor-pointer" role="button" aria-controls="sig-carousel" />
                    <Image onClick={() => scrollSigCarousel(1)} src="/images/img_arrow_right.svg" alt="Next" width={8} height={14} className="w-2 h-3.5 cursor-pointer" role="button" aria-controls="sig-carousel" />
                </div>
            </div>

            {/* View All Experiences Button */}
            <div className="flex justify-center mt-[37px] sm:mt-[52px] lg:mt-[74px] px-4 sm:px-6 lg:px-8">
                <Button
                    variant="primary"
                    size="md"
                    className="bg-global-13 text-global-5 rounded-[26px] px-4 sm:px-6 lg:px-[32px] py-2 sm:py-3 lg:py-[14px] text-sm sm:text-base lg:text-[18px] font-host-grotesk font-normal leading-[17px] sm:leading-[20px] lg:leading-[24px]"
                >
                    View All Experiences
                </Button>
            </div>
        </>
    );
};

export default SignatureExperiencesSection;
