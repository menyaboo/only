import {ComponentPropsWithRef, ReactNode} from 'react';
import * as styles from './circle-pagination-button.module.scss';
import clsx from "clsx";
import {cssVars} from "@/shared";

type CirclePaginationButtonProps = ComponentPropsWithRef<'div'> & {
  title?: string;
  isActive?: boolean;
}

const CirclePaginationButton = (
  { className, children, title, isActive, ...props}: CirclePaginationButtonProps
): ReactNode => {
  return (
    <div
      style={cssVars({title, isActive})}
      className={clsx(styles.buttonWrapper, className)}
      {...props}
    >
      <button className={styles.button}>{children}</button>
    </div>
  );
};

export {
  CirclePaginationButton
};