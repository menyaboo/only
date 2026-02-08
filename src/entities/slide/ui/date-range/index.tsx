'use client';
import {ComponentPropsWithRef} from 'react';
import clsx from 'clsx';
import * as styles from './date-range.module.scss';
import {AnimateDigit} from "@/shared";

type DateRangeProps = ComponentPropsWithRef<'div'> & {
  start?: number;
  end?: number;
};

const DateRange = ({start, end, className, ...props}: DateRangeProps) => (
  <div className={clsx(styles.wrapper, className)} {...props}>
    <AnimateDigit className={styles.start} value={start}/>
    <AnimateDigit className={styles.end} value={end}/>
  </div>
)

export {DateRange};
