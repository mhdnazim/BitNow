'use client';

import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';

import 'swiper/css';

import styles from '../TestimonialCarousel.module.css';

const testimonialsData = [
    {
        id: 1,
        name: 'Lorem ipsum dolor',
        role: 'Lorem ipsum dolor',
        text: 'Lorem ipsum dolor sit amet consectetur. Lorem ipsum dolor sit amet consectetur. Suspendisse lectus mi nulla consectetur elementum.',
        image: '/figma/Testimonial_1 (1).jpg'
    },
    {
        id: 2,
        name: 'Lorem ipsum dolor',
        role: 'Lorem ipsum dolor',
        text: 'Lorem ipsum dolor sit amet consectetur. Lorem ipsum dolor sit amet consectetur. Suspendisse lectus mi nulla consectetur elementum.',
        image: '/figma/Testimonial_1 (2).jpg'
    },
    {
        id: 3,
        name: 'Lorem ipsum dolor',
        role: 'Lorem ipsum dolor',
        text: 'Lorem ipsum dolor sit amet consectetur. Lorem ipsum dolor sit amet consectetur. Suspendisse lectus mi nulla consectetur elementum.',
        image: '/figma/Testimonial_1 (3).jpg'
    },
    {
        id: 4,
        name: 'Lorem ipsum dolor',
        role: 'Lorem ipsum dolor',
        text: 'Lorem ipsum dolor sit amet consectetur. Lorem ipsum dolor sit amet consectetur. Suspendisse lectus mi nulla consectetur elementum.',
        image: '/figma/Testimonial_1 (4).jpg'
    },
    {
        id: 5,
        name: 'Lorem ipsum dolor',
        role: 'Lorem ipsum dolor',
        text: 'Lorem ipsum dolor sit amet consectetur. Lorem ipsum dolor sit amet consectetur. Suspendisse lectus mi nulla consectetur elementum.',
        image: '/figma/Testimonial_1 (5).jpg'
    },
    {
      id: 6,
      name: 'Lorem ipsum dolor',
      role: 'Lorem ipsum dolor',
      text: 'Lorem ipsum dolor sit amet consectetur. Lorem ipsum dolor sit amet consectetur. Suspendisse lectus mi nulla consectetur elementum.',
      image: '/figma/Testimonial_1 (1).jpg'
    },
];


export default function TestimonialCarousel() {
  return (
    <section className={styles.testimonials}>
      <h2>What Our Users Say</h2>
      
      <Swiper
        modules={[Autoplay]}
        autoplay={{
          delay: 2500,
          disableOnInteraction: false,
        }}
        loop={true}
        spaceBetween={30}
        breakpoints={{
            320: { slidesPerView: 1 },
            640: { slidesPerView: 2 },
            768: { slidesPerView: 3 },
            1024: { slidesPerView: 4 },
            1200: { slidesPerView: 5 },
        }}
        className={styles.swiperContainer}
      >
        {testimonialsData.map((testimonial) => (
            <SwiperSlide key={testimonial.id}>
                <div className={styles.testimonialCard}>
                    <img src={testimonial.image} alt={testimonial.name} />
                    <p className={styles.name}>{testimonial.name}</p>
                    <p className={styles.role}>{testimonial.role}</p>
                    <p className={styles.text}>{testimonial.text}</p>
                </div>
            </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}