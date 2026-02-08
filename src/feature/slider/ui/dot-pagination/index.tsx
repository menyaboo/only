import {ComponentPropsWithRef, ReactNode} from 'react';
import {DotPaginationButton} from "@/shared/ui/components/dot-paginaton-button";
import * as styles from "./pagination.module.scss";
import clsx from "clsx";

type PaginationProps = ComponentPropsWithRef<'div'> & {
  currentPage: number;
  pageSize: number;
  onPageChange?(page: number): void;
}

const DotPagination = (
  {currentPage, pageSize, onPageChange, className, ...props}: PaginationProps
): ReactNode => {
  return (
    <div className={clsx(styles.pagination, className)} {...props}>
      {Array.from({length: pageSize}).map((_, i) => {
        return <DotPaginationButton key={i} isActive={i === currentPage} onClick={() => onPageChange?.(i)}/>
      })}
    </div>
  )
};

export {
  DotPagination
};