import { STAGES } from "./math";

export const buildSteps = [
  {
    stage: STAGES.dig,
    caption: "Digging the post holes",
    title: "Dig the post holes",
    body: "We string a straight line, mark every post and power-auger each hole to the depth your soil and fence height call for.",
  },
  {
    stage: STAGES.concrete,
    caption: "Concrete truck rolls in",
    title: "Concrete rolls in",
    body: "Fresh concrete arrives on site so every post gets a solid footing that won't shift through soggy Northwest winters.",
  },
  {
    stage: STAGES.posts,
    caption: "Setting lifetime metal posts",
    title: "Posts delivered & set",
    body: "Lifetime galvanized metal posts (or wood, if you prefer) are delivered, plumbed dead level and locked in concrete.",
  },
  {
    stage: STAGES.rails,
    caption: "Hanging the rails",
    title: "Rails go up",
    body: "Rails are fastened level between the posts, following the grade of your yard for a clean, straight line.",
  },
  {
    stage: STAGES.pickets,
    caption: "Cedar pickets go up",
    title: "Pickets, board by board",
    body: "Cedar pickets are hung one at a time, evenly spaced and checked for a crisp, finished top line.",
  },
  {
    stage: STAGES.happy,
    caption: "Another happy customer",
    title: "Cleanup & a happy customer",
    body: "We haul off the spoils, walk the finished fence with you and leave you with a fence built to last.",
  },
] as const;
