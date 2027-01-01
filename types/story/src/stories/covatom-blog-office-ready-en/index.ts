import type { StoryEntry } from "../../lib/Story";
import story from "./story.json";
import { build } from "../_covatomblog/films";

export default { story, scenes: build("office-ready", "en") } satisfies StoryEntry;
