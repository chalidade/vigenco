import type { FC } from "react";
import type { SceneProps, StoryEntry } from "../../lib/Story";
import story from "./story.json";

/** Voice only: the picture is a separate three.js film, cut to this narration. */
const Blank: FC<SceneProps> = () => null;

export default { story, scenes: story.scenes.map(() => Blank) } satisfies StoryEntry;
