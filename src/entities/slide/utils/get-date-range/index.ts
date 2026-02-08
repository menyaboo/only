import {Slide} from "../../model";

const getDateRange = (slide?: Slide) => {
   return slide ? slide.posts.reduce(
    (acc, post) => ({
      start: Math.min(acc.start, post.date),
      end: Math.max(acc.end, post.date)
    }),
    { start: Infinity, end: -Infinity }
  ) : { start: 0, end: 0 };
}

export {
  getDateRange
}