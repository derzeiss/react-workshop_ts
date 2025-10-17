import type { PersonWithPosts } from "./types/PersonWithPosts";

export const person = ({ name, bio, posts }: PersonWithPosts) => {
  return `<h2>${name}</h2>
  <p>${bio}</p>
  <ul>
    ${posts.map((post) => `<li>${post.title}</li>`).join("\n")}
  </ul>
  `;
};
