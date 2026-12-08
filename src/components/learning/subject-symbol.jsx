const symbols = {
  Mathematics: "∑",
  Science: "✦",
  English: "Aa",
  Physics: "↗",
  Chemistry: "H₂",
  Biology: "DNA",
  Hindi: "अ",
  "General Knowledge": "?",
  "Computer Science": "⌘",
  "Coding & Programming": "</>",
  "Social Studies": "◎",
  Economics: "%",
  "Business Studies": "▦",
  Languages: "Ab",
};

export default function SubjectSymbol({ name }) {
  return <span aria-hidden="true" className="subject-symbol">{symbols[name]}</span>;
}
