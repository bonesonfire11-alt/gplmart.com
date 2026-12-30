import { defineTool, link, rows, select, textField } from "./define";
import { moneyInput } from "./shared";

const grades: [string, string][] = ["A", "A-", "B+", "B", "B-", "C+", "C", "C-", "D+", "D", "F"].map((grade) => [grade, grade]);

export const gpaCalculator = defineTool({
  id: "gpa",
  category: "mathematics",
  title: "GPA Calculator",
  shortTitle: "GPA",
  description: "Compute unweighted and weighted term GPA on a 4.0 scale with editable honors and AP bonuses, then combine it with your previous record.",
  keywords: ["gpa calculator", "weighted gpa calculator", "cumulative gpa calculator", "college gpa calculator"],
  icon: "sigma",
  inputs: [
    rows("courses", "Courses this term", "Course", [
      textField("name", "Course"),
      select("grade", "Grade", grades),
      moneyInput("credits", "Credits", "3", undefined, { step: 0.5 }),
      select("level", "Level", [["regular", "Regular"], ["honors", "Honors"], ["ap", "AP, IB or college"]]),
    ], [
      { name: "Biology", grade: "A", credits: "4", level: "ap" },
      { name: "History", grade: "B+", credits: "3", level: "regular" },
      { name: "English", grade: "A-", credits: "3", level: "honors" },
      { name: "Math", grade: "B", credits: "3", level: "regular" },
    ]),
    moneyInput("honorsBonus", "Honors bonus points", "0.5"),
    moneyInput("apBonus", "AP or IB bonus points", "1"),
    moneyInput("priorGpa", "Previous cumulative GPA", "", undefined, { required: false, max: 4 }),
    moneyInput("priorCredits", "Previous credits", "", undefined, { required: false }),
  ],
  formula: "GPA = Σ(grade points × credits) ÷ Σ credits",
  explain: "Letter grades map to the common US 4.0 scale with plus and minus steps. Weighted GPA adds the level bonus to passing grades only.",
  example: { title: "Four courses, 13 credits", steps: ["Unweighted quality points: 16 + 9.9 + 11.1 + 9 = 46.", "46 ÷ 13 = 3.538.", "AP and honors bonuses raise weighted points to 51.5."], result: "Weighted GPA is about 3.962." },
  howTo: ["Add each course with its grade and credit value.", "Match the bonus values to your school, or set them to zero.", "Enter prior unweighted GPA and credits for a cumulative figure."],
  sections: [
    ["Schools use different scales", "Some award 4.3 for A+, some skip plus and minus grades and many colleges recalculate applicant GPAs with their own rules. Treat the transcript as authoritative."],
    ["Which courses count", "Pass/fail, withdrawn and repeated courses are often excluded or replaced. Leave excluded courses out instead of entering them as F."],
  ],
  faq: [["Is A+ worth more than 4.0 here?", "No. Enter it as A, which matches schools that cap unweighted points at 4.0."], ["Why does cumulative GPA move slowly?", "Each new term is averaged with all previous credits, so a large record changes gradually."]],
  related: ["grade", "percentage", "ratio"],
  articles: [link("/blog/notion-vs-obsidian-vs-onenote-notes-apps", "Note apps for students compared")],
  references: [link("https://bigfuture.collegeboard.org/plan-for-college/your-high-school-record/how-to-convert-gpa-4.0-scale", "College Board BigFuture: converting GPA to a 4.0 scale")],
});
