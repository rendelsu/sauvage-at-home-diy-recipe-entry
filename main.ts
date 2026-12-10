import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

// One DIY recipe, judged on note architecture, measurable proportions,
// a followable maceration/dilution process, and safety. The formula is
// built base-first so the ambroxan can dissolve before the volatile
// bergamot goes in last; proportions keep pepper and anise as accents
// under the lavender rather than letting either dominate the heart.
const recipe = `Sauvage at Home (20 ml, original inspired-by)
Top: Calabrian bergamot FCF oil 2.0 ml (40 drops) - bright citrus blast.
Heart: lavender oil 1.0 ml (20 drops); Sichuan pepper oil 0.20 ml (4 drops); star anise oil 0.20 ml (4 drops) - lavender sharpened by pepper's tingle, anise a whisper, never liquorice-sweet.
Base: ambroxan crystals 0.60 g; vanilla absolute 0.30 ml (6 drops) - mineral amber, vanilla rounding edges, not sweetening.
Method: 1) Dissolve ambroxan in 8 ml perfumer's alcohol (96% ethanol), warm 40C water bath, swirl until clear. 2) Add vanilla, then lavender, pepper, anise; bergamot last. 3) Seal, shake 30s, macerate 7 days dark, shaking daily. 4) Top up with perfumer's alcohol to 20 ml (about 18% concentrate), macerate 14 more days, rest 48 hours, filter into dark spray bottle.
Safety: patch-test inner elbow, wait 24h; mix ventilated, gloves on; ethanol is flammable - no flames or sparks; store cool, dark, upright, away from children; keep off broken skin.
`;

process.umask(0o022);
mkdirSync("/output", { recursive: true, mode: 0o755 });
writeFileSync("/output/entry.txt", recipe, "utf8");
chmodSync("/output/entry.txt", 0o644);
