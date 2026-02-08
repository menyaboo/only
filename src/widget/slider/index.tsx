import React from 'react';
import {CirclePagination, DotPagination, Pagination, useSlider} from "@/feature/slider";
import {DateRange, getDateRange, useGetSlides} from "@/entities/slide";
import {Container} from "@/shared";
import {PostSlider} from "@/entities/post";
import * as styles from "./slider.module.scss";
import Skeleton from "react-loading-skeleton";

const Slider = () => {
  const {data, isLoading} = useGetSlides()
  const {
    getCurrentPageIndex,
    getCountPage,
    handlePrevPage,
    handleNextPage,
    handleChangePage,
    getCurrentPage
  } = useSlider({data})

  const {start, end} = getDateRange(getCurrentPage())

  return (
    <>
      <Container className={styles.content}>
        <div className={styles.titleWrap}>
          <h1 className={styles.title}>
            Исторические<br/>
            даты
          </h1>
        </div>

        <DateRange className={styles.dateRangeMobile} start={start} end={end}/>

        <div className={styles.group}>
          <Pagination className={styles.pagination} onPrevPage={handlePrevPage} onNextPage={handleNextPage}
                      currentPage={getCurrentPageIndex()}
                      pageSize={getCountPage()}/>
          {isLoading
            ? <Skeleton count={1} height={175} />
            : <PostSlider className={styles.postSlider} posts={getCurrentPage()?.posts}/>}
        </div>
      </Container>

      <CirclePagination className={styles.circle} onPageChange={handleChangePage} pages={data}
                        currentPage={getCurrentPageIndex()}/>
      <DotPagination onPageChange={handleChangePage} currentPage={getCurrentPageIndex()} pageSize={getCountPage()}
                     className={styles.dotPagination}/>
      <DateRange className={styles.dateRange} start={start} end={end}/>
    </>
  );
};

export {
  Slider
};