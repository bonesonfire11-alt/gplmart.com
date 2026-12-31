import { link } from "./define";
import { count, measure, price, waste } from "./measure";
import { defineProject } from "./project";

export const deckBoardCalculator = defineProject({
  id: "deck-board",
  category: "home-improvement",
  title: "Deck Board Calculator",
  shortTitle: "Deck boards",
  description: "Count decking boards and screws or clips from deck size, real board width, gap, stock length and joist spacing.",
  keywords: ["deck board calculator", "decking calculator", "how many deck boards", "deck screw calculator"],
  icon: "ruler",
  diagram: "deck",
  inputs: [
    measure("deckLength", "Deck length along the boards", "length", "16"),
    measure("deckWidth", "Deck width across the boards", "length", "12"),
    measure("boardWidth", "Actual board width", "small", "5.5"),
    measure("gap", "Gap between boards", "small", "0.25"),
    measure("boardLength", "Board length sold", "length", "16"),
    measure("joistSpacing", "Joist spacing on center", "small", "16"),
    count("screwsPerCrossing", "Screws or clips per joist crossing", "2", { max: 4 }),
    waste("10"),
    price("boardPrice", "Price per board", "22"),
    count("screwsPerBox", "Screws per box", "365", { min: 1 }),
    price("screwPrice", "Price per box", "35"),
  ],
  formula: "Rows = ceil((deck width + gap) ÷ (board width + gap)); boards follow from rows and stock length",
  explain: "Whole rows are counted first. A stock board longer than the deck can supply more than one row only if it fits the full row length more than once.",
  example: { title: "A 16 × 12 ft deck with 5.5 in boards", steps: ["Rows: (144 + 0.25) ÷ 5.75 = 25.1, so 26.", "Each 16 ft board makes one row; add 10%.", "13 joists × 26 rows × 2 screws."], result: "Buy 29 boards and about 676 screws." },
  howTo: ["Measure the deck surface.", "Use the actual, not nominal, board width.", "Follow the decking maker's gap and joist spacing."],
  sections: [
    ["Butt joints and picture frames", "When boards are shorter than the deck, ends must land on framing. Borders, diagonals and stairs need extra material; increase the allowance or estimate them separately."],
    ["Structure is outside this estimate", "Joist size and span, beams, posts, ledger attachment, footings and guards are safety-critical and governed by local code."],
  ],
  faq: [["Why not simply divide deck area by board area?", "Row counting reflects that you cannot always join short offcuts into a row."], ["Can composite decking be used?", "Yes, using the manufacturer's width, gap and spacing."]],
  related: ["fence", "flooring", "square-footage", "concrete"],
  references: [link("https://awc.org/topic/decks/", "American Wood Council: deck construction resources")],
});
