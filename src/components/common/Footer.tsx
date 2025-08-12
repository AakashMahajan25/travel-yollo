'use client';
import React, { useState } from 'react';
import Image from 'next/image';

interface FooterProps {
  className?: string;
}

const Footer: React.FC<FooterProps> = ({ className = '' }) => {
  const [email, setEmail] = useState('');

  const handleSubscribe = () => {
    console.log('Subscribe with email:', email);
    setEmail('');
  };

  return (
    <footer className={`w-full bg-global-13 mt-[72px] sm:mt-[100px] lg:mt-[144px] ${className}`}>
      <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center pt-[29px] sm:pt-[40px] lg:pt-[58px]">
          
          {/* Main Footer Content */}
          <div className="flex flex-col lg:flex-row justify-between items-start w-full gap-8 lg:gap-0">
            
            {/* Logo and Contact Section */}
            <div className="flex flex-col gap-4 sm:gap-6 lg:gap-[26px] w-full lg:w-[40%]">
              <Image
                src="/images/img_layer_3.svg"
                alt="TravelYollo Logo"
                width={636}
                height={104}
                className="w-full max-w-[318px] sm:max-w-[450px] lg:max-w-[636px] h-auto"
              />
              
              {/* Contact Info */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-0">
                <div className="flex items-center gap-2">
                  <Image
                    src="/images/img_vector_lime_200.svg"
                    alt="Phone"
                    width={16}
                    height={16}
                    className="w-4 h-4"
                  />
                  <span className="text-sm sm:text-base font-host-grotesk font-light leading-[18px] sm:leading-[22px] text-footer-2 ml-1">
                    +91 98700 66000
                  </span>
                </div>
                
                <div className="hidden sm:block w-[1px] h-[24px] bg-footer-2 mx-4 lg:mx-[30px]"></div>
                
                <div className="flex items-center gap-2">
                  <Image
                    src="/images/img_group_lime_200.svg"
                    alt="Email"
                    width={18}
                    height={14}
                    className="w-[18px] h-[14px]"
                  />
                  <span className="text-sm sm:text-base font-host-grotesk font-light leading-[18px] sm:leading-[22px] ml-1">
                    <span className="text-footer-2">contact</span>
                    <span className="text-footer-2">@travelyollo.com</span>
                  </span>
                </div>
              </div>
            </div>

            {/* Navigation and Support Sections */}
            <div className="flex flex-col sm:flex-row justify-between items-start w-full lg:w-[48%] gap-8 sm:gap-4">
              
              {/* Navigation */}
              <div className="flex flex-col gap-3 sm:gap-4 w-full sm:w-auto">
                <h3 className="text-sm sm:text-base font-host-grotesk font-semibold leading-[18px] sm:leading-[22px] text-global-5">
                  Navigation
                </h3>
                <ul className="flex flex-col gap-3 sm:gap-5">
                  <li>
                    <a href="/contact" className="text-sm sm:text-base font-host-grotesk font-normal leading-[18px] sm:leading-[22px] text-footer-2 hover:text-global-5 transition-colors duration-200">
                      Contact Us
                    </a>
                  </li>
                  <li>
                    <a href="/destinations" className="text-sm sm:text-base font-host-grotesk font-normal leading-[18px] sm:leading-[22px] text-footer-2 hover:text-global-5 transition-colors duration-200">
                      Destinations
                    </a>
                  </li>
                  <li>
                    <a href="/experiences" className="text-sm sm:text-base font-host-grotesk font-normal leading-[18px] sm:leading-[22px] text-footer-2 hover:text-global-5 transition-colors duration-200">
                      Experiences
                    </a>
                  </li>
                </ul>
              </div>

              {/* Support and Newsletter Section */}
              <div className="flex flex-col gap-4 sm:gap-6 w-full sm:w-[80%]">
                <div className="flex flex-col sm:flex-row justify-between items-start gap-6 sm:gap-4 w-full">
                  
                  {/* Support */}
                  <div className="flex flex-col gap-3 sm:gap-4 w-full sm:w-[20%]">
                    <h3 className="text-sm sm:text-base font-host-grotesk font-semibold leading-[18px] sm:leading-[22px] text-global-5">
                      Support
                    </h3>
                    <ul className="flex flex-col gap-3 sm:gap-5">
                      <li>
                        <a href="/help" className="text-sm sm:text-base font-host-grotesk font-normal leading-[18px] sm:leading-[22px] text-footer-2 hover:text-global-5 transition-colors duration-200">
                          Help centre
                        </a>
                      </li>
                      <li>
                        <a href="/terms" className="text-sm sm:text-base font-host-grotesk font-normal leading-[18px] sm:leading-[22px] text-footer-2 hover:text-global-5 transition-colors duration-200">
                          Terms of service
                        </a>
                      </li>
                    </ul>
                  </div>

                  {/* Newsletter */}
                  <div className="flex flex-col gap-3 sm:gap-[18px] w-full sm:w-[64%]">
                    <h3 className="text-sm sm:text-base font-host-grotesk font-semibold leading-[18px] sm:leading-[22px] text-global-5">
                      Newsletter updates
                    </h3>
                    <div className="flex justify-between items-center bg-footer-1 rounded-[26px] px-4 sm:px-5 py-2 sm:py-[10px]">
                      <input
                        type="email"
                        placeholder="Email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="bg-transparent text-sm sm:text-base font-host-grotesk font-normal leading-[18px] sm:leading-[22px] text-footer-1 placeholder-footer-1 outline-none flex-1"
                      />
                      <button
                        onClick={handleSubscribe}
                        className="text-sm sm:text-base font-host-grotesk font-normal leading-[18px] sm:leading-[22px] text-global-4 hover:text-global-5 transition-colors duration-200 ml-2"
                      >
                        Subscribe
                      </button>
                    </div>
                  </div>
                </div>

                {/* Partnership */}
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 sm:gap-0 w-full sm:w-[68%]">
                  <span className="text-sm sm:text-base font-host-grotesk font-normal leading-[18px] sm:leading-[22px] text-footer-2 mb-1 sm:mb-[6px]">
                    Partnership
                  </span>
                  <Image
                    src="/images/img_group_14.svg"
                    alt="Partnership"
                    width={208}
                    height={50}
                    className="w-[104px] h-[25px] sm:w-[150px] sm:h-[36px] lg:w-[208px] lg:h-[50px]"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Divider */}
          <div className="w-full h-[1px] bg-footer-3 mt-[26px] sm:mt-[40px] lg:mt-[52px]"></div>

          {/* Copyright */}
          <div className="flex flex-col sm:flex-row justify-between items-center w-full mt-3 sm:mt-4 pb-6 sm:pb-8 gap-4 sm:gap-0">
            <p className="text-xs sm:text-sm font-archivo font-light leading-[16px] sm:leading-[21px] text-footer-2 text-center sm:text-left">
              Copyright © 2026 TravelYollo. All Rights Reserved.
            </p>
            <p className="text-xs sm:text-sm font-host-grotesk font-light leading-[16px] sm:leading-[21px] text-footer-2 text-center sm:text-right">
              Terms and conditions  |  Privacy policy
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;