import {useState} from "react";

type UseSliderProps<T> = {
  data?: T[];
}

const useSlider = <T,>({data = []}: UseSliderProps<T>) => {
  const [currentPageIndex, setCurrentPageIndex] = useState(0);

  const handleNextPage = () => {
    if (currentPageIndex >= data.length - 1) return

    setCurrentPageIndex(prev => prev + 1);
  }

  const handlePrevPage = () => {
    if (currentPageIndex <= 0) return

    setCurrentPageIndex(prev => prev - 1);
  }

  const handleChangePage = (index: number) => {
    if (currentPageIndex === index || index < 0 || index > data.length) return

    setCurrentPageIndex(index);
  }

  const getCurrentPage = (): T => {
    return data?.[currentPageIndex];
  }

  const getCurrentPageIndex = (): number => {
    return currentPageIndex;
  }

  const getCountPage = (): number => {
    return data.length
  }

  return {
    getCurrentPageIndex,
    getCurrentPage,
    getCountPage,
    handleNextPage,
    handlePrevPage,
    handleChangePage,
  }
}

export { useSlider }