import {Swiper, SwiperSlide} from "swiper/react";
import {Post} from "../../model";
import {PostComponent} from "../post";
import {SliderButton, useSliderNavigation} from "@/shared";
import * as styles from './post-slider.module.scss'
import {ComponentPropsWithRef, useRef} from "react";
import {useGSAP} from "@gsap/react";
import {gsap} from "gsap";
import clsx from "clsx";

type PostSliderProps = ComponentPropsWithRef<'div'> & {
  posts?: Post[];
}

const PostSlider = ({posts = [], className, ...props}: PostSliderProps) => {
  const {sliderRef, handlePrev, handleNext, isEnd, updateEdges, isBeginning} = useSliderNavigation();
  const containerRef = useRef<HTMLDivElement>(null);
  const slidesRef = useRef<(HTMLElement | null)[]>([]);

  useGSAP(() => {
    gsap.timeline()
      .to(containerRef.current, {
        opacity: 0,
        y: -10,
        duration: 0.2,
        ease: 'power2.out'
      })
      .to(containerRef.current, {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.4,
        ease: 'back.out(1.7)'
      })
      .fromTo(slidesRef.current.filter(Boolean) as HTMLElement[],
        {y: 30, opacity: 0, scale: 0.95},
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.5,
          ease: 'back.out(1.7)',
          stagger: 0.1
        },
        "-=0.3"
      );
  }, {scope: containerRef, dependencies: [posts], revertOnUpdate: true});

  return (
    <div className={clsx(styles.postSlider, className)} {...props}>
      <div ref={containerRef}>
        <Swiper
          ref={sliderRef}
          onInit={updateEdges}
          onSlideChange={updateEdges}
          breakpoints={{
            320: {slidesPerView: 'auto', spaceBetween: 20},
            768: {slidesPerView: 3, spaceBetween: 30},
            1440: {slidesPerView: 3, spaceBetween: 30},
          }}
        >
          {posts.map((post, index) => (
            <SwiperSlide key={post.id}>
              <PostComponent ref={(el) => {
                slidesRef.current[index] = el;
              }} post={post}/>
            </SwiperSlide>
          ))}
        </Swiper>

        {!isBeginning && (
          <SliderButton
            onClick={handlePrev}
            className={styles.prev}
            variant="prev"
          />
        )}

        {!isEnd && (
          <SliderButton
            onClick={handleNext}
            className={styles.next}
            variant="next"
          />
        )}
      </div>
    </div>
  );
};

export {PostSlider};
