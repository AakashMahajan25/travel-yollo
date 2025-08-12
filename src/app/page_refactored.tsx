'use client';
import React, { useRef, useState, useEffect } from 'react';
import Image from 'next/image';
import Header from '@/components/common/Header';
import Footer from '@/components/common/Footer';
import Button from '@/components/ui/Button';
import { useExperiencesStore } from '@/store/experiencesStore';

// Import new section components
import SectionLayout from '@/components/layout/SectionLayout';
import NotJustTravelSection from '@/components/sections/NotJustTravelSection';
import SignatureExperiencesSection from '@/components/sections/SignatureExperiencesSection';
import BeyondItinerarySection from '@/components/sections/BeyondItinerarySection';
import CuratedProcessSection from '@/components/sections/CuratedProcessSection';
import TravelerStoriesSection from '@/components/sections/TravelerStoriesSection';

interface TrendingDestination {
    id: string;
    title: string;
    duration: string;
    image: string;
    className?: string;
}

const HomePage: React.FC = () => {
    const sigCarouselRef = useRef<HTMLDivElement | null>(null);
    const sigRafRef = useRef<number | null>(null);

    const scrollSigCarousel = (direction: -1 | 1) => {
        const el = sigCarouselRef.current;
        if (!el) return;
        const slides = Array.from(el.children) as HTMLElement[];
        if (slides.length === 0) return;

        const currentLeft = el.scrollLeft;
        let activeIndex = 0;
        let minDelta = Number.POSITIVE_INFINITY;
        slides.forEach((child, idx) => {
            const delta = Math.abs(child.offsetLeft - currentLeft);
            if (delta < minDelta) {
                minDelta = delta;
                activeIndex = idx;
            }
        });

        const nextIndex = Math.max(0, Math.min(slides.length - 1, activeIndex + direction));
        slides[nextIndex]?.scrollIntoView({
            behavior: 'smooth',
            block: 'nearest',
            inline: 'start'
        });
    };

    const scheduleSigTransforms = () => {
        if (sigRafRef.current) cancelAnimationFrame(sigRafRef.current);
        sigRafRef.current = requestAnimationFrame(applySigTransforms);
    };

    const applySigTransforms = () => {
        const el = sigCarouselRef.current;
        if (!el) return;

        const slides = Array.from(el.children) as HTMLElement[];
        if (slides.length === 0) return;

        const containerRect = el.getBoundingClientRect();
        const containerCenter = containerRect.left + containerRect.width / 2;
        const baseAmplitude = 60;
        const waveFrequency = 0.0008;
        const centerBoost = 1.8;
        const scaleVariation = 0.15;

        slides.forEach((slide) => {
            const slideRect = slide.getBoundingClientRect();
            const slideCenter = slideRect.left + slideRect.width / 2;
            const distanceFromCenter = slideCenter - containerCenter;
            const normalizedDistance = distanceFromCenter / containerRect.width;
            const sineInput = distanceFromCenter * waveFrequency;
            let sineValue = Math.sin(sineInput);

            if (Math.abs(normalizedDistance) < 0.3) {
                sineValue *= centerBoost;
            }

            const baselineOffset = sineValue * baseAmplitude;
            const scaleOffset = 1 + (sineValue * scaleVariation);

            slide.style.transform = `translateY(${baselineOffset}px) scale(${scaleOffset})`;
            slide.style.transformOrigin = 'center bottom';
        });
    };

    const { items: experiences, loading: experiencesLoading, fetchAll } = useExperiencesStore();

    useEffect(() => {
        fetchAll();
    }, [fetchAll]);

    // Recompute arched transforms on mount, after data load, and on resize
    useEffect(() => {
        applySigTransforms();
        const onResize = () => scheduleSigTransforms();
        window.addEventListener('resize', onResize);
        return () => {
            window.removeEventListener('resize', onResize);
            if (sigRafRef.current) cancelAnimationFrame(sigRafRef.current);
        };
    }, [experiencesLoading]);

    const trendingDestinations: TrendingDestination[] = [
        {
            id: '1',
            title: 'Dubai',
            duration: '4 Days',
            image: '/images/img_shutterstock_2293725333_498x372.png'
        },
        {
            id: '2',
            title: 'Maldives',
            duration: '7 Days',
            image: '/images/img_shutterstock_2550095843_498x370.png'
        },
        {
            id: '3',
            title: 'Switzerland',
            duration: '5 Days',
            image: '/images/img_shutterstock_2412680613_496x370.png'
        }
    ];

    return (
        <div className="flex flex-col justify-start items-center w-full bg-global-12 antialiased">
            {/* Header */}
            <Header />

            {/* Main Content Stack */}
            <div className="relative w-full">
                {/* Hero Section */}
                <section
                    className="relative w-full h-[440px] sm:h-[600px] md:h-[700px] lg:h-[880px] bg-cover bg-center overflow-hidden"
                    style={{ backgroundImage: "url('/images/img_shutterstock2527930135_1.png')" }}
                >
                    <div className="absolute inset-0 bg-global-2"></div>
                    <div className="relative z-10 flex flex-col justify-center items-center h-full px-4 sm:px-6 lg:px-8">
                        <div className="w-full max-w-[1440px] mx-auto text-center">
                            <h1 className="text-[29px] sm:text-[40px] md:text-[48px] lg:text-[58px] font-light italic leading-[40px] sm:leading-[55px] md:leading-[65px] lg:leading-[79px] text-global-5 capitalize mb-2 sm:mb-4 lg:mb-[8px] text-balance" style={{ fontFamily: 'Noto Serif' }}>
                                Wonder Is not A Place. It is How We Travel.
                            </h1>
                            <p className="text-[14px] sm:text-[16px] md:text-[18px] lg:text-[20px] font-host-grotesk font-light leading-[19px] sm:leading-[22px] md:leading-[24px] lg:leading-[27px] text-global-5 mb-[33px] sm:mb-[45px] lg:mb-[66px] mt-2 sm:mt-4 lg:mt-[8px] text-balance">
                                From timeless landscapes to tailored details, we design journeys that stay with you.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 lg:gap-[26px] justify-center items-center mb-[14px] sm:mb-[20px] lg:mb-[28px]">
                                <Button
                                    variant="primary"
                                    size="md"
                                    className="bg-global-12 text-global-1 hover:bg-opacity-90 rounded-[26px] px-4 sm:px-6 lg:px-[26px] py-2 sm:py-3 lg:py-[14px] text-sm sm:text-base lg:text-[18px] font-host-grotesk font-normal leading-[19px] sm:leading-[22px] lg:leading-[24px]"
                                >
                                    Explore Destinations
                                </Button>
                                <Button
                                    variant="outline"
                                    size="md"
                                    className="border border-global-5 text-global-5 bg-transparent hover:bg-global-5 hover:text-global-1 rounded-[26px] px-4 sm:px-6 lg:px-[34px] py-2 sm:py-3 lg:py-[14px] text-sm sm:text-base lg:text-[18px] font-host-grotesk font-normal leading-[19px] sm:leading-[22px] lg:leading-[24px]"
                                >
                                    Plan My Trip
                                </Button>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Not Just Travel Section */}
                <NotJustTravelSection />

                {/* Signature Travel Experiences Section */}
                <SignatureExperiencesSection
                    applySigTransforms={applySigTransforms}
                    scheduleSigTransforms={scheduleSigTransforms}
                    sigCarouselRef={sigCarouselRef}
                    scrollSigCarousel={scrollSigCarousel}
                />

                {/* Beyond the Itinerary & Travel Categories Section */}
                <BeyondItinerarySection />

                {/* Trending Section */}
                <SectionLayout
                    title="Trending"
                    subtitle="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
                    titlePosition="left"
                    containerPadding="py-[57px] sm:mt-[80px] lg:mt-[114px]"
                    titleMargin="ml-[90px] sm:ml-[126px] lg:ml-[180px]"
                    subtitleMargin="ml-[90px] sm:ml-[126px] lg:ml-[180px] mt-1 sm:mt-2 lg:mt-[4px]"
                    subtitleWidth="w-full sm:w-[60%] lg:w-[36%]"
                >
                    {/* Trending Destinations Cards */}
                    <section className="w-full mt-[9px] sm:mt-[13px] lg:mt-[18px]">
                        <div className="flex gap-4 sm:gap-6 lg:gap-[32px] justify-start items-center w-full ml-[90px] sm:ml-[126px] lg:ml-[180px] overflow-x-auto scrollbar-thin snap-x snap-mandatory">
                            {trendingDestinations.map((destination) => (
                                <div key={destination.id} className={`relative flex-shrink-0 w-[248px] sm:w-[349px] lg:w-[498px] snap-start ${destination.className || ''}`}>
                                    <Image
                                        src={destination.image}
                                        alt={destination.title}
                                        width={498}
                                        height={666}
                                        className="w-full h-auto rounded-[16px] ring-1 ring-black/5 shadow-md"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-global-1/80 to-transparent rounded-[16px] flex flex-col justify-end p-4 sm:p-6 lg:p-[30px]">
                                        <div className="flex justify-between items-end mt-[187px] sm:mt-[262px] lg:mt-[374px]">
                                            <h3 className="text-[14px] sm:text-[17px] lg:text-[20px] font-host-grotesk font-medium leading-[19px] sm:leading-[23px] lg:leading-[27px] text-global-5">
                                                {destination.title}
                                            </h3>
                                            <span className="text-[10px] sm:text-[12px] lg:text-[14px] font-host-grotesk font-normal leading-[13px] sm:leading-[16px] lg:leading-[19px] text-global-5 mr-[2px] sm:mr-[3px] lg:mr-[4px]">
                                                {destination.duration}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>
                </SectionLayout>

                {/* Curated Process Section */}
                <CuratedProcessSection />

                {/* Traveler Stories Section */}
                <TravelerStoriesSection />

                {/* Call to Action Section */}
                <SectionLayout
                    title="Let us Craft Something Beautiful Together"
                    titlePosition="center"
                    containerPadding="py-[73px] sm:py-[102px] lg:py-[146px]"
                >
                    <div className="text-center">
                        <Button
                            variant="primary"
                            size="md"
                            className="bg-global-13 text-global-5 border border-global-2 rounded-[26px] px-4 sm:px-6 lg:px-[34px] py-2 sm:py-3 lg:py-[14px] text-sm sm:text-base lg:text-[18px] font-host-grotesk font-normal leading-[17px] sm:leading-[20px] lg:leading-[24px] mt-[8px] sm:mt-[11px] lg:mt-[16px]"
                        >
                            Book a Discovery Call
                        </Button>
                    </div>
                </SectionLayout>
            </div>

            {/* Footer */}
            <Footer />
        </div>
    );
};

export default HomePage;
