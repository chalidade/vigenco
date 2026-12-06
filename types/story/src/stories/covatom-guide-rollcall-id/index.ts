import type { StoryEntry } from "../../lib/Story";
import story from "./story.json";
import { build } from "../_covatomguide/films";

export default { story, scenes: build("rollcall", "id") } satisfies StoryEntry;
