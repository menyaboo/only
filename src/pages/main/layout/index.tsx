import * as styles from './layout.module.scss'
import {ComponentPropsWithRef, ReactNode} from "react";
import clsx from "clsx";

type MainPageLayoutProps = ComponentPropsWithRef<'main'>

const MainPageLayout = (
  {className, ...props}: MainPageLayoutProps
): ReactNode => <main {...props} className={clsx(styles.layout, className)}/>

export default MainPageLayout;