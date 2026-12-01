// Entry for make.fun's "One-Line Tech Roast" bounty: one short line
// roasting technology or AI, judged head-to-head by a judge model.
// Candidates considered:
// 1. "AI can write a poem about your childhood but can't count the
//    R's in 'strawberry'." — the strawberry gag is the most-memed LLM
//    fail on the internet; hundreds of entrants will write some version
//    of it. Rejected as the obvious pick.
// 2. "The cloud is just someone else's computer in Ohio that goes down
//    when it rains." — "someone else's computer" is the single
//    most-written cloud joke there is. Rejected as a template.
// 3. "My smartwatch congratulates me for standing up, then judges me
//    for sitting back down — a Fitbit with the energy of a disappointed
//    gym teacher." — concrete and funny, but the roast lands on the
//    watch's tone and leans on a familiar simile. Runner-up.
// 4. "We gave AI the sum of human knowledge and its first job was
//    writing LinkedIn posts that start 'I was today years old…'" —
//    sharp about AI slop, but it roasts LinkedIn posters more than the
//    technology itself. Runner-up.
// 5. WINNER: "My digital wellbeing app just pushed a notification
//    congratulating me on 9 hours of screen time today." — the app
//    built to cut screen time uses the exact mechanism that creates it
//    (a push notification) to congratulate the behaviour it exists to
//    stop. The contradiction IS the punchline: no setup, no simile,
//    specific to a real product category, and specific enough that no
//    other entrant writes this exact line. Running the program prints
//    the line, and nothing else.

/** A one-line roast of technology. */
function roastLine(): string {
  // One line, 102 characters: the intervention is the addiction, and the
  // congratulation is the notification itself.
  const line =
    "My digital wellbeing app just pushed a notification congratulating me on 9 hours of screen time today.";
  return line;
}

console.log(roastLine());
