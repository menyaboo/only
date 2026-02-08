import { ComponentPropsWithRef, useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { animateNumber } from '@/shared';

type AnimateDigitProps = ComponentPropsWithRef<'span'> & {
  value?: number;
  length?: number;
};

const AnimateDigit = (
  {value = 0,length = 4,...props}: AnimateDigitProps
) => {
  const rootRef = useRef<HTMLSpanElement>(null);
  const prevValue = useRef<number | null>(null);

  useGSAP(() => {
      const el = rootRef.current;
      const to = Math.floor(value);
      const from = prevValue.current ?? to;
      if (from !== to) animateNumber(el, from, to)

      prevValue.current = to;
    },
    {
      scope: rootRef,
      dependencies: [value],
    }
  );

  return (
    <span ref={rootRef} {...props}>
      {Math.floor(value).toString().padStart(length, '0')}
    </span>
  );
};

export { AnimateDigit };
