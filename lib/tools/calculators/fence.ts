import { link, rows, select, textField } from "./define";
import { count, measure, price, waste } from "./measure";
import { defineProject } from "./project";

const pickets = { inputId: "style", equals: "pickets" };
const panels = { inputId: "style", equals: "panels" };

export const fenceCalculator = defineProject({
  id: "fence",
  category: "home-improvement",
  title: "Fence Calculator",
  shortTitle: "Fence",
  description: "Count posts, panels or pickets and rails for separate, connected or closed fence runs with gates, post concrete and material cost.",
  keywords: ["fence calculator", "fence post calculator", "how many fence panels", "picket fence material calculator"],
  icon: "ruler",
  diagram: "fence",
  inputs: [
    rows("runs", "Fence runs", "Run", [textField("name", "Label"), measure("length", "Run length including gates", "length", "100"), count("gates", "Gates in this run", "0")], [{ length: "100", gates: "1" }]),
    select("layout", "How the runs meet", [["separate", "Separate runs"], ["connected", "Connected end to end"], ["loop", "Closed loop"]]),
    select("style", "Fence style", [["panels", "Prefabricated panels"], ["pickets", "Pickets and rails"]]),
    measure("spacing", "Panel width or post spacing", "length", "8"),
    measure("gateWidth", "Gate opening width", "length", "4"),
    measure("picketWidth", "Picket width", "small", "5.5", { visibleWhen: pickets }),
    measure("picketGap", "Gap between pickets", "small", "0.5", { visibleWhen: pickets }),
    count("rails", "Rails per section", "3", { min: 1, max: 6, visibleWhen: pickets }),
    waste("5", "Spare pickets and rails (%)"),
    price("postPrice", "Price per post", "18"),
    price("panelPrice", "Price per panel", "65", { visibleWhen: panels }),
    price("picketPrice", "Price per picket", "3", { visibleWhen: pickets }),
    price("railPrice", "Price per rail", "8", { visibleWhen: pickets }),
    price("gatePrice", "Price per gate", "150"),
    count("bagsPerPost", "Concrete bags per post", "2"),
    price("bagPrice", "Price per concrete bag", "6"),
  ],
  formula: "Sections = ceil((run − gate openings) ÷ spacing); posts = sections + 1 + gates per run",
  explain: "Gate openings are removed before dividing into sections. Connected runs share corner posts and a closed loop has no extra end posts.",
  example: { title: "100 ft with one 4 ft gate and 8 ft spacing", steps: ["96 ft of fence makes 12 sections.", "A straight run needs 13 posts, plus 1 more for the gate."], result: "Buy 14 posts, 12 panels, 1 gate and 28 bags of concrete." },
  howTo: ["Measure each straight run separately.", "Note which runs contain gates.", "Choose panels or pickets and enter your prices."],
  sections: [
    ["Check before digging", "Locate buried utilities and confirm property lines, height limits and any permit or association rules before setting posts."],
    ["Uneven spacing and slopes", "Sections rarely divide exactly, so one panel may need cutting. Stepped or raked fences on slopes can require longer posts and extra material."],
  ],
  faq: [["Does this give post depth?", "No. Depth depends on frost, soil, wind and fence type. Enter the concrete bags your design calls for."], ["How are gate posts counted?", "Each gate adds one post to its run, because the opening is framed by posts on both sides."]],
  related: ["concrete", "deck-board", "paint", "square-footage"],
  references: [link("https://call811.com/", "811: call before you dig (US)")],
});
