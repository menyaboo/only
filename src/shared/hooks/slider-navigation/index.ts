import {SwiperRef} from "swiper/react";
import {useCallback, useRef, useState} from "react";

const useSliderNavigation = () => {
  const sliderRef = useRef<SwiperRef>(null)
  const [isBeginning, setIsBeginning] = useState(true);
  const [isEnd, setIsEnd] = useState(false);

  const updateEdges = useCallback(() => {
    const swiper = sliderRef.current?.swiper;
    if (!swiper) return;
    setIsBeginning(swiper.isBeginning);
    setIsEnd(swiper.isEnd);
  }, []);

  const handlePrev = useCallback(() => {
    if (!sliderRef.current) return;
    sliderRef.current.swiper.slidePrev();
  }, []);

  const handleNext = useCallback(() => {
    if (!sliderRef.current) return;
    sliderRef.current.swiper.slideNext();
  }, []);

  return {
    sliderRef,
    isBeginning,
    isEnd,
    handlePrev,
    updateEdges,
    handleNext
  }
}

export {
  useSliderNavigation
}