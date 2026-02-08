import {ComponentPropsWithRef, ReactNode} from 'react';
import * as styles from './pagination-button.module.scss';
import clsx from "clsx";

type DotPaginationButtonProps = ComponentPropsWithRef<'button'> & {
  isActive?: boolean;
}

const DotPaginationButton = (
  {isActive = false, className, ...props}: DotPaginationButtonProps
): ReactNode => {
  return (
    <button className={clsx(styles.paginationButton, isActive && styles.isActive, className)} {...props}/>
  );
};

export {
  DotPaginationButton
};