import { person as personModule } from "./person";
import type { PersonWithPosts } from "./types/PersonWithPosts";

const personList = (persons: PersonWithPosts[]) => {
  return persons.map((p) => personModule(p)).join("\n");
};

export default personList;
