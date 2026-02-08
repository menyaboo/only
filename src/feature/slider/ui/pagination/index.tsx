import React, {ComponentPropsWithRef, ReactNode} from 'react';
import {PaginationButton} from "@/shared";
import * as styles from "./pagination.module.scss";
import clsx from "clsx";

type PaginationProps = ComponentPropsWithRef<'div'> & {
  currentPage: number;
  pageSize: number;
  onNextPage?(): void;
  onPrevPage?(): void;
}

const Pagination = ({
  currentPage, pageSize = 1, className, onPrevPage, onNextPage, ...props
}: PaginationProps): ReactNode => {
  return (
    <div className={clsx(styles.pagination, className)} {...props}>
      <span className={styles.info}>{currentPage + 1}/{pageSize}</span>
      <div className={styles.buttonsWrapper}>
        <PaginationButton disabled={currentPage === 0} variant='prev' onClick={onPrevPage} />
        <PaginationButton disabled={currentPage + 1 === pageSize} variant='next' onClick={onNextPage} />
      </div>
    </div>
  );
};

export {
  Pagination
};