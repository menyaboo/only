import { Post } from "@/entities/post";

type Slide = {
  id: string;
  title: string;
  posts: Post[]
}

export type {
  Slide,
}