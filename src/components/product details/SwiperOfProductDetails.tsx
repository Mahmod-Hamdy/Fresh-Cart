"use client"
import React, { useState } from 'react';
// Import Swiper React components
import { Swiper, SwiperClass, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/free-mode';
import 'swiper/css/navigation';
import 'swiper/css/thumbs';

    type Props = {
    images: string[];
    };

// import required modules
import { FreeMode, Navigation, Thumbs } from 'swiper/modules';
import Image from 'next/image';

export default function SwiperOfProductDetails({images}:Props) {
    const [thumbsSwiper, setThumbsSwiper] = useState<SwiperClass | null>(null);

    return (
        <>
        <Swiper
            style={{
            '--swiper-navigation-color': 'var(--color-green-600)',
            '--swiper-pagination-color': '#fff',
            } as React.CSSProperties}
            loop={true}
            spaceBetween={10}
            navigation={true}
            thumbs={{ swiper: thumbsSwiper }}
            modules={[FreeMode, Navigation, Thumbs]}
            className="mySwiper2 aspect-square w-full overflow-hidden rounded-lg bg-white"
        >
            {images.map((image,i)=>
            <SwiperSlide key={`Main-Image ${i}`} className="flex! items-center justify-center">
            <Image priority alt={`Main-Image ${i}`} width={500} height={500} src={image} className="h-full w-full object-contain" />
            </SwiperSlide>
            )}

        </Swiper>
        <Swiper
            onSwiper={setThumbsSwiper}
            loop={true}
            spaceBetween={10}
            slidesPerView={4}
            freeMode={true}
            watchSlidesProgress={true}
            modules={[FreeMode, Navigation, Thumbs]}
            className="mySwiper mt-4 h-16 w-full overflow-hidden sm:h-20"
        >
            {images.map((image,i)=>
            <SwiperSlide key={`thumbnail-Image ${i}`} className="cursor-pointer overflow-hidden rounded-lg border-2 border-gray-200 bg-white p-1 hover:border-gray-300 [&.swiper-slide-thumb-active]:border-green-600">
            <Image priority alt={`thumbnail-Image ${i}`} width={500} height={500} src={image} className="h-full w-full object-contain" />
            </SwiperSlide>
            )}
        </Swiper>
        </>
    );
    }
