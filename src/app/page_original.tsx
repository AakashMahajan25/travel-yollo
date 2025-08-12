'use client';
import React, { useRef, useState, useEffect } from 'react';
import Image from 'next/image';
import Header from '@/components/common/Header';
import Footer from '@/components/common/Footer';
import Button from '@/components/ui/Button';
import RatingBar from '@/components/ui/RatingBar';
import { useExperiencesStore } from '@/store/experiencesStore';
import type { ExperienceDTO } from '@/lib/dtos';
interface TravelExperience {
  id: string;
  title: string;
  duration: string;
  image: string;
  className?: string;
}
interface TravelCategory {
  id: string;
  title: string;
  subtitle: string;
  image: string;
}
interface Testimonial {
  id: string;
  name: string;
  avatar: string;
  rating: number;
  title?: string;
  content: string;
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

    const targetIndex = Math.min(
      Math.max(activeIndex + direction, 0),
      slides.length - 1
    );

    slides[targetIndex]?.scrollIntoView({ behavior: 'smooth', inline: 'start', block: 'nearest' });
  };

  // Wavy non-linear baseline transforms for signature experiences
  const applySigTransforms = () => {
    const el = sigCarouselRef.current;
    if (!el) return;
    const slides = Array.from(el.children) as HTMLElement[];
    if (slides.length === 0) return;

    const containerWidth = el.scrollWidth;
    const viewportLeft = el.scrollLeft;
    const viewportWidth = el.clientWidth;

    // Wave parameters for the non-linear baseline (reduced amplitude to prevent clipping)
    const baseAmplitude = Math.max(20, Math.min(48, el.clientHeight * 0.08)); // Reduced wave height
    const waveFrequency = 0.8; // Controls wave density (lower = wider waves)
    const centerBoost = 1.5; // Reduced extra lift for cards near viewport center
    const scaleVariation = 0.08; // Reduced scale variation

    slides.forEach((slide, idx) => {
      const slideElement = slide as HTMLElement;
      const rectLeft = slideElement.offsetLeft;
      const slideCenter = rectLeft + slideElement.offsetWidth / 2;

      // Normalize position across the entire carousel width (0 to 1)
      const normalizedPos = slideCenter / containerWidth;

      // Create wavy baseline using sine function
      const wavePhase = normalizedPos * Math.PI * waveFrequency * slides.length * 0.3;
      const baseWaveOffset = Math.sin(wavePhase) * baseAmplitude;

      // Add secondary wave for more complex pattern
      const secondaryWave = Math.sin(wavePhase * 1.7 + Math.PI * 0.3) * (baseAmplitude * 0.3);

      // Distance from viewport center for focus effect
      const viewportCenter = viewportLeft + viewportWidth / 2;
      const distanceFromCenter = Math.abs(slideCenter - viewportCenter);
      const centerFactor = Math.exp(-Math.pow(distanceFromCenter / (viewportWidth * 0.4), 2));

      // Combine waves with center boost
      const totalLift = baseWaveOffset + secondaryWave + (centerBoost * baseAmplitude * centerFactor);

      // Scale variation based on wave position and center proximity
      const waveScale = 1 + (Math.abs(baseWaveOffset) / baseAmplitude) * scaleVariation * 0.5;
      const centerScale = 1 + centerFactor * scaleVariation;
      const finalScale = Math.max(waveScale, centerScale);

      // Z-index based on total lift and center proximity
      const zIndex = Math.round(1000 + totalLift + centerFactor * 500);

      // Apply transforms WITHOUT rotation to keep cards perpendicular
      const transform = `translateY(${-Math.abs(totalLift)}px) scale(${finalScale})`;

      slideElement.style.transform = transform;
      slideElement.style.zIndex = String(zIndex);

      // Remove any existing shadow classes to eliminate background gradients
      slideElement.classList.remove('wavy-shadow', 'wavy-shadow-strong');
    });
  };

  const scheduleSigTransforms = () => {
    if (sigRafRef.current != null) return;
    sigRafRef.current = requestAnimationFrame(() => {
      sigRafRef.current = null;
      applySigTransforms();
    });
  };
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
  const trendingDestinations: TravelExperience[] = [
    {
      id: '1',
      title: 'Uzbekistan',
      duration: '(11D / 10N)',
      image: '/images/img_shutterstock_2412680613.png',
      className: 'mt-[29px] sm:mt-[40px] lg:mt-[58px] mb-[46px] sm:mb-[65px] lg:mb-[92px]'
    },
    {
      id: '2',
      title: 'Baku',
      duration: '(14D / 13N)',
      image: '/images/img_shutterstock_2293725333.png',
      className: 'mb-[75px] sm:mb-[105px] lg:mb-[150px]'
    },
    {
      id: '3',
      title: 'Leh-Ladakh',
      duration: '(14D / 13N)',
      image: '/images/img_shutterstock_2550095843.png',
      className: 'mt-[23px] sm:mt-[32px] lg:mt-[46px] mb-[53px] sm:mb-[75px] lg:mb-[106px]'
    }
  ];
  // Experiences from store
  const { items: experiences, loading: experiencesLoading, fetchAll: fetchExperiences } = useExperiencesStore();
  useEffect(() => {
    fetchExperiences({ page: 1, pageSize: 20 });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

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
  const testimonials: Testimonial[] = [
    {
      id: '1',
      name: 'Wendy C. Henderson',
      avatar: '/images/img_medium_shot_hap_90x76.png',
      rating: 5,
      title: 'Dubai Stopover',
      content: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.'
    },
    {
      id: '2',
      name: 'Louis K. Maziarz',
      avatar: '/images/img_medium_shot_hap.png',
      rating: 5,
      title: 'Luxury Maldives Honeymoon',
      content: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.'
    },
    {
      id: '3',
      name: 'Louis K. Maziarz',
      avatar: '/images/img_medium_shot_hap.png',
      rating: 5,
      content: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.'
    }
  ];
  const processSteps = [
    {
      id: '1',
      number: '1',
      title: 'Discover',
      description: 'We listen to your needs and dreams',
      icon: '/images/img_group.svg'
    },
    {
      id: '2',
      number: '2',
      title: 'Design',
      description: 'Our experts build a journey around you',
      icon: '/images/img_group_gray_400.svg'
    },
    {
      id: '3',
      number: '3',
      title: 'Prepare',
      description: 'Everything is managed, down to the last detail',
      icon: '/images/img_group_gray_400_74x46.svg'
    },
    {
      id: '4',
      number: '4',
      title: 'Travel',
      description: '24/7 concierge support, always just a message away',
      icon: '/images/img_group_gray_400_60x64.svg'
    },
    {
      id: '5',
      number: '5',
      title: 'Reflect',
      description: 'We connect post-journey to make your next one even better',
      icon: '/images/img_group_gray_400_56x70.svg'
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

        {/* Signature Travel Experiences Section */}
        <section className="w-full py-[69px] sm:py-[97px] lg:py-[138px]">
          <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-0">
            <h2 className="text-[24px] sm:text-[32px] lg:text-[40px] font-light italic leading-[33px] sm:leading-[44px] lg:leading-[55px] text-global-1 ml-[90px] sm:ml-[126px] lg:ml-[180px]" style={{ fontFamily: 'Noto Serif' }}>
              Signature Travel Experiences
            </h2>
            <p className="text-[13px] sm:text-[16px] lg:text-[18px] font-host-grotesk font-light leading-[18px] sm:leading-[21px] lg:leading-[25px] text-global-2 w-full sm:w-[50%] lg:w-[30%] ml-[90px] sm:ml-[126px] lg:ml-[180px]">
              Tailored journeys for every kind of explorer - from romantic escapes to thrill-filled adventures.
            </p>
          </div>
        </section>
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
        <div className="flex justify-center mt-[37px] sm:mt-[52px] lg:mt-[74px] mr-[141px] sm:mr-[198px] lg:mr-[282px]">
          <Button
            variant="primary"
            size="md"
            className="bg-global-13 text-global-5 rounded-[26px] px-4 sm:px-6 lg:px-[32px] py-2 sm:py-3 lg:py-[14px] text-sm sm:text-base lg:text-[18px] font-host-grotesk font-normal leading-[17px] sm:leading-[20px] lg:leading-[24px] mr-[252px] sm:mr-[354px] lg:mr-[504px]"
          >
            View All Experiences
          </Button>
        </div>
        {/* Beyond the Itinerary Section */}
        <section className="relative w-full mt-[111px] sm:mt-[156px] lg:mt-[222px] mr-[141px] sm:mr-[198px] lg:mr-[282px] overflow-hidden">
          <div className="flex flex-col lg:flex-row gap-[132px] sm:gap-[185px] lg:gap-[264px] justify-start items-end w-full ml-[26px] sm:ml-[37px] lg:ml-[52px] mr-[26px] sm:mr-[37px] lg:mr-[52px]">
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
              <h2 className="text-[24px] sm:text-[32px] lg:text-[40px] font-light italic leading-[33px] sm:leading-[44px] lg:leading-[55px] text-global-1 ml-[97px] sm:ml-[136px] lg:ml-[194px]" style={{ fontFamily: 'Noto Serif' }}>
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
        {/* Trending Section */}
        <section className="w-full py-[57px] sm:mt-[80px] lg:mt-[114px] overflow-hidden">
          <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-[24px] sm:text-[32px] lg:text-[40px] font-light italic leading-[33px] sm:leading-[44px] lg:leading-[55px] text-global-1 ml-[90px] sm:ml-[126px] lg:ml-[180px]" style={{ fontFamily: 'Noto Serif' }}>
              Trending
            </h2>
            <p className="text-[13px] sm:text-[16px] lg:text-[18px] font-host-grotesk font-light leading-[18px] sm:leading-[21px] lg:leading-[25px] text-global-2 w-full sm:w-[60%] lg:w-[36%] ml-[90px] sm:ml-[126px] lg:ml-[180px] mt-1 sm:mt-2 lg:mt-[4px]">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
            </p>
          </div>
        </section>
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
        {/* Curated Process Section */}
        <section className="w-full bg-global-10 py-[97px] sm:mt-[136px] lg:mt-[194px] mt-[94px] sm:mt-[132px] lg:mt-[188px]">
          <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-center items-end w-full mt-[19px] sm:mt-[27px] lg:mt-[38px]">
              <div className="flex flex-col gap-[14px] sm:gap-[20px] lg:gap-[28px] justify-start items-start w-full lg:w-[86%]">
                <h2 className="text-[24px] sm:text-[32px] lg:text-[40px] font-light italic leading-[33px] sm:leading-[44px] lg:leading-[55px] text-global-1" style={{ fontFamily: 'Noto Serif' }}>
                  Curated. Seamless. Deeply Personal.
                </h2>
                <div className="flex flex-col lg:flex-row gap-4 sm:gap-6 lg:gap-[28px] justify-start items-center w-full">
                  {processSteps.map((step, index) => (
                    <div key={step.id} className="flex flex-col justify-start items-start w-full lg:w-1/5 border border-[#e8e3d5] rounded-[10px] bg-global-8 p-3 sm:p-4 lg:p-[16px]">
                      <div className="flex justify-end items-center w-full mb-4 sm:mb-6 lg:mb-8">
                        <Image
                          src={step.icon}
                          alt={step.title}
                          width={74}
                          height={74}
                          className="w-[37px] h-[37px] sm:w-[52px] sm:h-[52px] lg:w-[74px] lg:h-[74px] mr-1 sm:mr-2 lg:mr-[8px]"
                        />
                      </div>
                      <div className="flex flex-col justify-start items-start w-full mb-[11px] sm:mb-[15px] lg:mb-[22px]">
                        <span className="text-[17px] sm:text-[20px] lg:text-[24px] font-light italic leading-[23px] sm:leading-[27px] lg:leading-[33px] text-global-3 ml-[3px] sm:ml-[4px] lg:ml-[6px] mt-[15px] sm:mt-[21px] lg:mt-[30px]" style={{ fontFamily: 'Noto Serif' }}>
                          {step.number}
                        </span>
                        <div className="flex flex-col gap-[2px] sm:gap-[3px] lg:gap-[4px] justify-start items-start w-full mt-[-1px] sm:mt-[-1px] lg:mt-[-2px] mb-[11px] sm:mb-[15px] lg:mb-[22px]">
                          <h3 className="text-[17px] sm:text-[20px] lg:text-[24px] font-light italic leading-[23px] sm:leading-[27px] lg:leading-[33px] text-global-3" style={{ fontFamily: 'Noto Serif' }}>
                            {step.title}
                          </h3>
                          <p className="text-[13px] sm:text-[15px] lg:text-[18px] font-host-grotesk font-normal leading-[18px] sm:leading-[21px] lg:leading-[26px] text-global-2 w-full">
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
        {/* Traveler Stories Section */}
        <section className="relative w-full overflow-hidden">
          {/* Background with testimonials */}
          <div className="relative w-full h-[488px] sm:h-[685px] lg:h-[976px]">
            {/* Background Image */}
            <div
              className="absolute top-0 right-0 w-[307px] sm:w-[431px] lg:w-[614px] h-full bg-cover bg-center z-0 select-none pointer-events-none"
              style={{ backgroundImage: "url('/images/img_vector.svg')" }}
            ></div>
            {/* Left Content */}
            <div className="absolute left-0 top-0 flex justify-center items-start w-full h-full mr-[88px] sm:mr-[123px] lg:mr-[176px] ml-[88px] sm:ml-[123px] lg:ml-[176px]">
              <div className="flex flex-col lg:flex-row justify-start items-start w-full h-full gap-8 lg:gap-0">
                {/* Quote and Title */}
                <div className="flex justify-center items-start w-full lg:flex-1">
                  <span className="text-[150px] sm:text-[210px] lg:text-[300px] font-normal leading-[172px] sm:leading-[241px] lg:leading-[344px] tracking-[1.5px] sm:tracking-[2.1px] lg:tracking-[3px] text-[#e5d0a1] mt-[16px] sm:mt-[22px] lg:mt-[32px]" style={{ fontFamily: 'Mouse Memoirs' }}>
                    "
                  </span>
                  <div className="flex flex-col justify-start items-start w-full ml-[-41px] sm:ml-[-58px] lg:ml-[-82px]">
                    <h2 className="text-[24px] sm:text-[32px] lg:text-[40px] font-light italic leading-[33px] sm:leading-[44px] lg:leading-[55px] text-global-1" style={{ fontFamily: 'Noto Serif' }}>
                      Traveler Stories
                    </h2>
                    <p className="text-[13px] sm:text-[16px] lg:text-[18px] font-host-grotesk font-light leading-[18px] sm:leading-[22px] lg:leading-[26px] text-global-2 w-full sm:w-[43%] lg:w-[26%] mt-[34px] sm:mt-[48px] lg:mt-[68px]">
                      Tailored journeys for every kind of explorer — from romantic escapes to thrill-filled adventures.
                    </p>
                    {/* First Testimonial */}
                    <div className="bg-global-12 rounded-[30px] p-4 sm:p-5 lg:p-[18px] w-full sm:w-[384px] lg:w-[768px] mt-[55px] sm:mt-[77px] lg:mt-[110px] ring-1 ring-black/5 shadow-sm">
                      <div className="flex flex-col gap-[6px] sm:gap-[8px] lg:gap-[12px] justify-start items-start w-full mb-[13px] sm:mb-[18px] lg:mb-[26px] ml-[3px] sm:ml-[4px] lg:ml-[6px] mr-[3px] sm:mr-[4px] lg:mr-[6px]">
                        <div className="flex gap-[11px] sm:gap-[15px] lg:gap-[22px] justify-start items-center w-full">
                          <Image
                            src={testimonials[0].avatar}
                            alt={testimonials[0].name}
                            width={76}
                            height={90}
                            className="w-[38px] h-[45px] sm:w-[53px] sm:h-[63px] lg:w-[76px] lg:h-[90px] rounded-t-[38px] rounded-b-[10px]"
                          />
                          <div className="flex flex-col gap-[3px] sm:gap-[4px] lg:gap-[6px] justify-start items-start w-full mb-[4px] sm:mb-[6px] lg:mb-[8px]">
                            <h3 className="text-[13px] sm:text-[18px] lg:text-[22px] font-light italic leading-[18px] sm:leading-[25px] lg:leading-[30px] text-global-1" style={{ fontFamily: 'Noto Serif' }}>
                              {testimonials[0].name}
                            </h3>
                            <RatingBar rating={testimonials[0].rating} readonly size="sm" />
                          </div>
                        </div>
                        {testimonials[0].title && (
                          <h4 className="text-[12px] sm:text-[17px] lg:text-[20px] font-host-grotesk font-medium leading-[16px] sm:leading-[23px] lg:leading-[27px] text-global-3 mt-[10px] sm:mt-[14px] lg:mt-[20px]">
                            {testimonials[0].title}
                          </h4>
                        )}
                        <p className="text-[13px] sm:text-[18px] lg:text-[22px] font-host-grotesk font-normal italic leading-[20px] sm:leading-[28px] lg:leading-[34px] text-global-2 w-full">
                          {testimonials[0].content}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/* Horizontal Scrolling Testimonials */}
            <div className="absolute top-[55px] sm:top-[77px] lg:top-[110px] right-0 w-full h-full overflow-x-auto scrollbar-thin snap-x snap-mandatory">
              <div className="flex gap-4 sm:gap-6 lg:gap-8 h-full pl-[486px] sm:pl-[682px] lg:pl-[973px]">
                {testimonials.slice(1).map((testimonial) => (
                  <div key={testimonial.id} className="flex-shrink-0 bg-global-12 rounded-[30px] p-4 sm:p-5 lg:p-[18px] w-[384px] sm:w-[538px] lg:w-[768px] h-fit mt-[22px] sm:mt-[31px] lg:mt-[44px] mb-[109px] sm:ml-[-77px] lg:mb-[218px] lg:ml-[-154px]">
                    <div className="flex flex-col gap-[6px] sm:gap-[8px] lg:gap-[12px] justify-start items-start w-full mb-[13px] sm:mb-[18px] lg:mb-[26px] ml-[3px] sm:ml-[4px] lg:ml-[6px] mr-[3px] sm:mr-[4px] lg:mr-[6px]">
                      <div className="flex gap-[11px] sm:gap-[15px] lg:gap-[22px] justify-start items-center w-full">
                        <Image
                          src={testimonial.avatar}
                          alt={testimonial.name}
                          width={76}
                          height={90}
                          className="w-[38px] h-[45px] sm:w-[53px] sm:h-[63px] lg:w-[76px] lg:h-[90px] rounded-t-[38px] rounded-b-[10px]"
                        />
                        <div className="flex flex-col gap-[3px] sm:gap-[4px] lg:gap-[6px] justify-start items-start w-full mb-[4px] sm:mb-[6px] lg:mb-[8px]">
                          <h3 className="text-[13px] sm:text-[18px] lg:text-[22px] font-light italic leading-[18px] sm:leading-[25px] lg:leading-[30px] text-global-1" style={{ fontFamily: 'Noto Serif' }}>
                            {testimonial.name}
                          </h3>
                          <RatingBar rating={testimonial.rating} readonly size="sm" />
                        </div>
                      </div>
                      {testimonial.title && (
                        <h4 className="text-[12px] sm:text-[17px] lg:text-[20px] font-host-grotesk font-medium leading-[16px] sm:leading-[23px] lg:leading-[27px] text-global-3 mt-[9px] sm:mt-[13px] lg:mt-[18px]">
                          {testimonial.title}
                        </h4>
                      )}
                      <p className="text-[13px] sm:text-[18px] lg:text-[22px] font-host-grotesk font-normal italic leading-[20px] sm:leading-[28px] lg:leading-[34px] text-global-2 w-full">
                        {testimonial.content}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            {/* Pagination Dots */}
            <div className="absolute bottom-[45px] sm:bottom-[63px] lg:bottom-[90px] right-[34px] sm:right-[48px] lg:right-[68px] flex justify-end items-center w-[196px] sm:w-[275px] lg:w-[392px] mt-[276px] sm:mt-[387px] lg:mt-[552px]">
              <div className="flex justify-end items-center gap-[4px] sm:gap-[6px] lg:gap-[8px]">
                <div className="w-[5px] sm:w-[7px] lg:w-[10px] h-[5px] sm:h-[7px] lg:h-[10px] bg-global-5 rounded-[5px]"></div>
                <div className="w-[5px] sm:w-[7px] lg:w-[10px] h-[5px] sm:h-[7px] lg:h-[10px] bg-global-6 rounded-[5px] ml-[4px] sm:ml-[6px] lg:ml-[8px]"></div>
                <div className="w-[5px] sm:w-[7px] lg:w-[10px] h-[5px] sm:h-[7px] lg:h-[10px] bg-global-6 rounded-[5px] ml-[4px] sm:ml-[6px] lg:ml-[8px]"></div>
                <div className="w-[5px] sm:w-[7px] lg:w-[10px] h-[5px] sm:h-[7px] lg:h-[10px] bg-global-6 rounded-[5px] ml-[4px] sm:ml-[6px] lg:ml-[8px]"></div>
                <div className="w-[5px] sm:w-[7px] lg:w-[10px] h-[5px] sm:h-[7px] lg:h-[10px] bg-global-6 rounded-[5px] ml-[4px] sm:ml-[6px] lg:ml-[8px]"></div>
              </div>
            </div>
          </div>
        </section>
        {/* Call to Action Section */}
        <section className="w-full text-center py-[73px] sm:py-[102px] lg:py-[146px]">
          <h2 className="text-[24px] sm:text-[32px] lg:text-[40px] font-light italic leading-[33px] sm:leading-[44px] lg:leading-[55px] text-global-3 mb-[8px] sm:mb-[11px] lg:mb-[16px]" style={{ fontFamily: 'Noto Serif' }}>
            Let us Craft Something Beautiful Together
          </h2>
          <Button
            variant="primary"
            size="md"
            className="bg-global-13 text-global-5 border border-global-2 rounded-[26px] px-4 sm:px-6 lg:px-[34px] py-2 sm:py-3 lg:py-[14px] text-sm sm:text-base lg:text-[18px] font-host-grotesk font-normal leading-[17px] sm:leading-[20px] lg:leading-[24px] mt-[8px] sm:mt-[11px] lg:mt-[16px]"
          >
            Book a Discovery Call
          </Button>
        </section>
      </div>
      {/* Footer */}
      <Footer />
    </div>
  );
};
export default HomePage;