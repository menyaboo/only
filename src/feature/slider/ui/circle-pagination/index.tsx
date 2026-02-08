import React, {ComponentPropsWithRef} from 'react';
import {Slide} from "@/entities/slide";
import {CirclePaginationButton, cssVars} from "@/shared";
import * as styles from "./circle-pagination.module.scss";
import clsx from "clsx";

type CirclePaginationProps = ComponentPropsWithRef<'div'> & {
  pages?: Slide[]
  currentPage: number
  onPageChange(page: number): void;
}

const CirclePagination = (
  {pages = [], currentPage, onPageChange, className}: CirclePaginationProps
) => (
  <div className={clsx(styles.circle, className)} style={cssVars({count: pages?.length, currentPage})}>
    {pages?.map(({id, title}, index) => (
      <div className={styles.item} style={cssVars({index})} key={id}>
        <CirclePaginationButton onClick={() => onPageChange(index)} isActive={currentPage === index} title={title}>
          {index + 1}
        </CirclePaginationButton>
      </div>
    ))}
  </div>
);

export {
  CirclePagination
};