import React from 'react';
import Image from 'next/image';
import RatingBar from '@/components/ui/RatingBar';

interface TestimonialProfile {
    id: string;
    name: string;
    avatar: string;
}

interface Testimonial {
    id: string;
    content: string;
    rating: number;
    profile: TestimonialProfile;
}

const testimonials: Testimonial[] = [
    {
        id: '1',
        content: 'I was amazed at how organized our trip to Bangladesh was. Our guides were very professional and the itinerary was very well planned.',
        rating: 5,
        profile: {
            id: 'p1',
            name: 'Jessica',
            avatar: '/images/img_medium_shot_hap.png'
        }
    },
    {
        id: '2',
        content: 'The team at TravelYolo went above and beyond to make our honeymoon unforgettable. Every detail was perfect, from the romantic dinners to the breathtaking locations.',
        rating: 5,
        profile: {
            id: 'p2',
            name: 'Sarah & Michael',
            avatar: '/images/img_medium_shot_hap_90x76.png'
        }
    },
    {
        id: '3',
        content: 'Our family adventure to Costa Rica was incredible. The kids loved every moment, and we felt completely taken care of throughout the entire journey.',
        rating: 5,
        profile: {
            id: 'p3',
            name: 'The Johnson Family',
            avatar: '/images/img_medium_shot_hap.png'
        }
    },
    {
        id: '4',
        content: 'From the luxury accommodations to the personalized experiences, everything exceeded our expectations. TravelYolo truly understands what luxury travel means.',
        rating: 5,
        profile: {
            id: 'p4',
            name: 'Robert & Elena',
            avatar: '/images/img_medium_shot_hap_90x76.png'
        }
    }
];

const TravelerStoriesSection: React.FC = () => {
    return (
        <section className="relative w-full overflow-hidden">
            <div className="flex flex-col justify-start items-center w-full mt-[115px] sm:mt-[161px] lg:mt-[230px] mb-[87px] sm:mb-[122px] lg:mb-[174px] px-[37px] sm:px-[52px] lg:px-[74px]">
                <div className="flex flex-col gap-[35px] sm:gap-[49px] lg:gap-[70px] justify-start items-center w-full">
                    <h2 className="text-[24px] sm:text-[32px] lg:text-[40px] font-light italic leading-[33px] sm:leading-[44px] lg:leading-[55px] text-global-3 text-center" style={{ fontFamily: 'Noto Serif' }}>
                        Traveler Stories
                    </h2>
                    <div className="relative w-full">
                        <div
                            className="flex gap-[28px] sm:gap-[39px] lg:gap-[56px] justify-start items-start w-full overflow-x-auto scroll-smooth snap-x snap-mandatory no-scrollbar pb-4"
                            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
                        >
                            {testimonials.map((testimonial) => (
                                <div
                                    key={testimonial.id}
                                    className="flex flex-col gap-[28px] sm:gap-[39px] lg:gap-[56px] justify-start items-start min-w-[280px] sm:min-w-[350px] lg:min-w-[420px] w-[280px] sm:w-[350px] lg:w-[420px] p-[20px] sm:p-[28px] lg:p-[40px] bg-global-5 rounded-[20px] ring-1 ring-black/5 shadow-lg snap-start"
                                >
                                    <div className="flex flex-col gap-[16px] sm:gap-[22px] lg:gap-[32px] justify-start items-start w-full">
                                        <RatingBar rating={testimonial.rating} readonly={true} size="md" />
                                        <p className="text-[13px] sm:text-[16px] lg:text-[18px] font-host-grotesk font-light leading-[18px] sm:leading-[22px] lg:leading-[26px] text-global-2 text-balance line-clamp-4">
                                            "{testimonial.content}"
                                        </p>
                                    </div>
                                    <div className="flex gap-[14px] sm:gap-[20px] lg:gap-[28px] justify-start items-center w-full">
                                        <div className="relative w-[38px] sm:w-[53px] lg:w-[76px] h-[38px] sm:h-[53px] lg:h-[76px] rounded-full overflow-hidden ring-1 ring-black/5">
                                            <Image
                                                src={testimonial.profile.avatar}
                                                alt={testimonial.profile.name}
                                                fill
                                                className="object-cover"
                                            />
                                        </div>
                                        <h4 className="text-[13px] sm:text-[16px] lg:text-[18px] font-host-grotesk font-medium leading-[18px] sm:leading-[22px] lg:leading-[26px] text-global-1">
                                            {testimonial.profile.name}
                                        </h4>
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

export default TravelerStoriesSection;
