import React, {ComponentPropsWithRef} from 'react';
import type {Post} from '../../model'
import * as styles from './post.module.scss'
import clsx from "clsx";

type PostProps = ComponentPropsWithRef<'div'> & {
  post: Omit<Post, 'id'>
}

const PostComponent = (
  {post: {date, description}, className, ...props}: PostProps
) => (
  <div className={clsx(styles.post, className)} {...props}>
    <h2 className={styles.title}>{date}</h2>
    <p className={styles.description}>{description}</p>
  </div>
)

export {
  PostComponent
};