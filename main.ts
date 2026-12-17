import { mkdirSync, writeFileSync } from "node:fs";

const entry = `Kitchen Libre, original inspired-by recipe (not the proprietary formula) - 10.00g bottle
Top: lavender oil 0.30g, mandarin oil 0.25g, blackcurrant absolute 0.05g, petitgrain oil 0.15g.
Heart: lavender absolute 0.20g, orange blossom absolute 0.25g, jasmine absolute 0.20g.
Base: synthetic musk 0.25g, vanilla absolute 0.15g, cedarwood oil 0.15g, ambergris accord 0.05g.
Carrier: perfumer's alcohol 8.00g. Aromatics total 2.00g.
Mix: tare a glass vial on a 0.01g scale; weigh in base, heart, then top, swirling between layers. Add alcohol, cap tightly.
Macerate 14 days in a dark cupboard, shaking gently daily; rest 2 days, then pour into a spray bottle.
Safety patch test: spray once inside your elbow, wait 24 hours, and do not wear it if skin turns red or itchy.
`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(entry.length);
