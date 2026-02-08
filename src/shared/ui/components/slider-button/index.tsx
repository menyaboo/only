import {ComponentPropsWithRef, ReactNode} from 'react';
import { RiArrowRightSLine, RiArrowLeftSLine } from "react-icons/ri";
import {IconType} from "react-icons";
import * as styles from './slider-button.module.scss';
import clsx from "clsx";

type Variant = 'prev' | 'next'

type SliderButtonProps = ComponentPropsWithRef<'button'> & {
  variant?: Variant;
}

const iconMap = {
  next: RiArrowRightSLine,
  prev: RiArrowLeftSLine,
} as const satisfies Record<Variant, IconType>;

const SliderButton = ({variant = 'prev', className, ...props}: SliderButtonProps): ReactNode => {
  const Icon = iconMap[variant];

  return (
    <button className={clsx(styles.sliderButton, className)} {...props}>
      <Icon size={18} />
    </button>
  );
};

export {
  SliderButton
};