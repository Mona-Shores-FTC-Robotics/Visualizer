/**
 * The pit show (match.html#show): Auto Match Planning plays these pairs one after another, each
 * to its end, under a banner, so a team walking past sees its own Auto beside ours (mentor,
 * 11 Dec 2026). Each pair is a left start (or corner) file and a right start file, as the page's
 * pickers name them, with what the screen calls each robot. Every pair here runs with no contact
 * in the page's preview (test/match-show.test.ts); a pair whose file has left the page is skipped.
 */
export interface ShowPair {
  l: string;
  r: string;
  /** What the screen calls the left robot, then the right. */
  lSays: string;
  rSays: string;
}

export const SHOW_SAY = "Want to partner with Ultraviolet? Come talk to us!";

export const SHOW_PAIRS: ShowPair[] = [
  {
    l: "l-dragatron-wall-flower.pp",
    r: "r-dragatrons-with-partner.pp",
    lSays: "Us: L-DragatronWallFlower",
    rSays: "Dragatrons, as they run it",
  },
  {
    l: "l-dragatrons-scoop.pp",
    r: "r-dragatrons-with-partner.pp",
    lSays: "Us: L-DragatronsScoop",
    rSays: "Dragatrons, as they run it",
  },
  {
    l: "l-no-cross.pp",
    r: "r-no-cross.pp",
    lSays: "Us: L-NoCross",
    rSays: "Our R-NoCross",
  },
  {
    l: "partners/partner-l-long-launch-park.pp",
    r: "r-solo.pp",
    lSays: "You: a long launch, park",
    rSays: "Us: R-Solo",
  },
  {
    l: "partners/partner-stage-alliance-wall-park.pp",
    r: "r-solo.pp",
    lSays: "You: a robot that can only park",
    rSays: "Us: R-Solo",
  },
  {
    l: "partners/partner-stage-alliance-wall-park.pp",
    r: "r-dragatrons-corner.pp",
    lSays: "You: stage your POLLEN, park",
    rSays: "Us: R-DragatronsCorner",
  },
];
