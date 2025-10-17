import type { Person } from "./Person";
import type { Post } from "./Post";

export interface PersonWithPosts extends Person {
  posts: Post[];
}
