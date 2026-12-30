import { defineTool, link, rows, textField } from "./define";
import { percentInput } from "./shared";

export const gradeCalculator = defineTool({
  id: "grade",
  category: "mathematics",
  title: "Grade Calculator",
  shortTitle: "Grade",
  description: "Calculate a weighted course grade from categories and find the score needed on the remaining work or final exam to reach your target.",
  keywords: ["grade calculator", "weighted grade calculator", "final grade calculator", "what do i need on my final"],
  icon: "sigma",
  inputs: [
    rows("scores", "Graded work so far", "Category", [
      textField("name", "Name"),
      percentInput("score", "Score (%)", "85", undefined, { max: 200 }),
      percentInput("weight", "Weight of course (%)", "10"),
    ], [
      { name: "Homework", score: "92", weight: "20" },
      { name: "Quizzes", score: "85", weight: "15" },
      { name: "Midterm", score: "78", weight: "25" },
      { name: "Project", score: "88", weight: "10" },
    ]),
    percentInput("target", "Target course grade (%)", "80"),
  ],
  formula: "Needed = (target − points earned) ÷ remaining weight",
  explain: "Each score times its weight gives course points earned. The current grade divides those points by the graded weight; the required score covers the gap with the weight still open.",
  example: { title: "70% of a course graded", steps: ["Points earned: 18.4 + 12.75 + 19.5 + 8.8 = 59.45.", "Current grade: 59.45 ÷ 70 = 84.93%.", "To finish at 80%: (80 − 59.45) ÷ 30."], result: "About 68.5% is needed on the remaining 30%." },
  howTo: ["Copy categories and weights from your syllabus.", "Add only work that has been graded.", "Set the course grade you want and read the required score."],
  sections: [
    ["Why a simple average is misleading", "A midterm worth 25% moves the result more than homework worth 10%. Averaging the four example scores gives 85.75%, while the weighted grade is 84.93%."],
    ["Policies the math cannot see", "Dropped scores, curves, minimum exam requirements and extra credit change outcomes. Apply a dropped score by leaving it out."],
  ],
  faq: [["What if the weights total 100%?", "There is nothing left to solve, so only the final weighted grade is shown."], ["What if the needed score is over 100%?", "The target is out of reach without extra credit, and the calculator says so."]],
  related: ["gpa", "percentage", "ratio"],
  articles: [link("/blog/notion-vs-obsidian-vs-onenote-notes-apps", "Note apps for students compared")],
  references: [link("https://mathworld.wolfram.com/WeightedMean.html", "Wolfram MathWorld: weighted mean")],
});
