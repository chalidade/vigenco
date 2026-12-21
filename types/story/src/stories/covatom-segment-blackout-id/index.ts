import type { StoryEntry } from "../../lib/Story";
import story from "./story.json";
import { build } from "../_covatomsegment/films";

export default { story, scenes: build("s-blackout", "id") } satisfies StoryEntry;
