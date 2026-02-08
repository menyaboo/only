import * as styles from './container.module.scss'
import {ComponentPropsWithRef} from "react";
import clsx from "clsx";

type Container = ComponentPropsWithRef<'div'>

const Container = ({className, ...props}: Container) => (
  <div {...props} className={clsx(styles.container, className)}/>
);

export {
  Container
};