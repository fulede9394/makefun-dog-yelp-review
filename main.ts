// A Dog's One-Line Yelp Review — entry program.
//
// The reviewer keeps books the way a dog does: a treat is income,
// a thermometer is theft, and trust, once spent, does not come back
// with change. The star rating is not decoration here; it is the
// ledger, itemised in the sentence itself.
// (The treat, for the record, was chicken. It nearly bought a third star.)

import { mkdir as ensureFolder, writeFile as putBytes } from "node:fs/promises";
import { dirname as folderOf } from "node:path";

interface KennelReview {
  subject: string;
  starsKept: number;
  starsTaken: number;
  verdict: string;
  destination: string;
  shortestAllowed: number;
  longestAllowed: number;
}

const review: KennelReview = {
  subject: "The vet smelled like soap and lies",
  starsKept: 2,
  starsTaken: 3,
  verdict:
    "★★☆☆☆ The vet smelled like soap and lies: one treat earned two stars, " +
    "the thermometer took the other three, and my trust, forever.",
  destination: "/output/entry.txt",
  shortestAllowed: 1,
  longestAllowed: 200,
};

function auditStars(r: KennelReview): string[] {
  const grievances: string[] = [];
  if (r.starsKept + r.starsTaken !== 5) {
    grievances.push("a Yelp review is out of five stars, even for a dog");
  }
  const filled = [...r.verdict].filter((glyph) => glyph === "★").length;
  if (filled !== r.starsKept) {
    grievances.push(`verdict shows ${filled} filled stars, ledger says ${r.starsKept}`);
  }
  return grievances;
}

function validate(candidate: string, floor: number, ceiling: number): string[] {
  const grievances: string[] = [];
  if (candidate.trim().length === 0) {
    grievances.push("the review is blank, and even silence deserves a star");
  }
  if (candidate.length < floor) {
    grievances.push(`review runs ${candidate.length} characters, under the ${floor} allowed`);
  }
  if (candidate.length > ceiling) {
    grievances.push(`review runs ${candidate.length} characters, over the ${ceiling} allowed`);
  }
  if (/[\r\n]/.test(candidate)) {
    grievances.push("the review must stay on one line, like a good dog stays");
  }
  return grievances;
}

async function postReview(text: string, destination: string): Promise<void> {
  await ensureFolder(folderOf(destination), { recursive: true });
  await putBytes(destination, text, "utf8");
}

async function main(): Promise<void> {
  const grievances = [
    ...auditStars(review),
    ...validate(review.verdict, review.shortestAllowed, review.longestAllowed),
  ];
  if (grievances.length > 0) {
    for (const grievance of grievances) {
      console.error(`refusing to post review: ${grievance}`);
    }
    process.exitCode = 1;
    return;
  }
  await postReview(review.verdict, review.destination);
  console.log(
    `posted ${review.verdict.length} characters on "${review.subject}" to ${review.destination}`,
  );
}

main();
