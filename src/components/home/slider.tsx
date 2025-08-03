'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';


// ✅ 1. Type Definitions — put at the top of the file
type SlideImage = {
  url: string;
  title: string;
  link?: string;
};

type HomeSliderItem = {
  image1?: SlideImage;
  image2?: SlideImage;
  image3?: SlideImage;
};


// ✅ 2. Component
const Slider = () => {
  const [slides, setSlides] = useState<HomeSliderItem[]>([]);

  useEffect(() => {
    async function fetchSlides() {
      const res = await fetch('http://localhost/storeapix/wp-app/wp-json/wp/v2/posts/1');
      const post = await res.json();
      setSlides(post.acf?.home_slider || []);
    }

    fetchSlides();
  }, []);

  if (slides.length === 0) return <p>Loading slides...</p>;

  return (
    <Swiper spaceBetween={20} slidesPerView={1}>
      {slides .map((item, i) => (
        <SwiperSlide key={i}>
          <div className="p-4 bg-gray-100 text-center flex justify-center gap-4 flex-wrap">
            {['image1', 'image2', 'image3'].map((key) => {
              const image = item[key as keyof HomeSliderItem];
              return (
                image?.url && (
                  <Image
                    key={key}
                    src={image.url}
                    alt={image.title || 'Slide Image'}
                    width={300}
                    height={300}
                    className="rounded shadow-md"
                  />
                )
              );
            })}
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
};

export default Slider;
