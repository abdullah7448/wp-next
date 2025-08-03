'use client';
import React, { useEffect, useState } from 'react';
import { Navigation, Pagination, Scrollbar, A11y, Autoplay } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/scrollbar';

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

export default function TestSlider() {
  const [slides, setSlides] = useState<HomeSliderItem[]>([]);

  useEffect(() => {
    async function fetchSlides() {
      const res = await fetch('https://wordpress-xp9ve.wasmer.app/wp-json/wp/v2/posts/28');
      const post = await res.json();
      setSlides(post.acf?.home_slider || []);
    }

    fetchSlides();
  }, []);
  // http://localhost/storeapix/wp-app
  if (slides.length === 0) return <p>Loading slides...</p>;

  return (
    <Swiper
      style={{ width: '100%', height: '400px', minHeight:'440px' }}
      modules={[Navigation, Pagination, Scrollbar, A11y, Autoplay]}
      spaceBetween={50}
      slidesPerView={1}
      navigation
      pagination={{ clickable: true }}
      // scrollbar={{ draggable: true }}
      loop={true}
      autoplay={{
        delay: 3000,
        disableOnInteraction: false,
      }}
    >
      {slides.map((item, index) => {
        const images = [item.image1, item.image2, item.image3];

        return images.map((img, j) => {
          if (!img || !img.url) return null;

          return (
            <SwiperSlide key={`${index}-${j}`}>
              <div
                style={{
                  backgroundImage: `url(${img.url})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  width: '100%',
                  height: '100%',
                }}
              ></div>
            </SwiperSlide>
          );
        });
      })}
    </Swiper>
  );
}
