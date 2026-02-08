import {ComponentPropsWithRef, ReactNode} from 'react';
import {RiArrowLeftSLine, RiArrowRightSLine} from "react-icons/ri";
import {IconType} from "react-icons";
import * as styles from './pagination-button.module.scss';
import clsx from "clsx";

type Variant = 'prev' | 'next'

type PaginationButtonProps = ComponentPropsWithRef<'button'> & {
  variant?: Variant;
}

const iconMap = {
  next: RiArrowRightSLine,
  prev: RiArrowLeftSLine,
} as const satisfies Record<Variant, IconType>;

const PaginationButton = ({variant = 'prev', className, ...props}: PaginationButtonProps): ReactNode => {
  const Icon = iconMap[variant];

  return (
    <button className={clsx(styles.paginationButton, className)} {...props}>
      <Icon  />
    </button>
  );
};

export {
  PaginationButton
};