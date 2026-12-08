export const teacherPrompts = [
  {
    id: "lesson-plan",
    title: "Lesson plan",
    text: "Draft a 40-minute CBE lesson for [grade] [subject] on [topic]. Ask me for the strand and curriculum outcome if I have not given them. Include one observable outcome, a key inquiry question, a short starter, a learner activity, a formative check and a low-tech alternative.",
  },
  {
    id: "scheme-of-work",
    title: "Scheme of work",
    text: "Using the curriculum outcomes I provide, draft a [number]-week scheme of work for [grade] [subject]. For each week, give the outcome, learning experience, resources and assessment evidence. Flag gaps, and leave space for a teacher reflection after each week.",
  },
  {
    id: "assessment",
    title: "Formative assessment",
    text: "Create a short formative assessment for [grade] [subject] based on [outcome]. Include a practical task, three observable success criteria, sample feedback and one follow-up activity. Flag questions that may be ambiguous and show the reasoning for any model answers.",
  },
  {
    id: "differentiation",
    title: "Differentiation",
    text: "Adapt this [grade] [subject] activity for a mixed-readiness classroom. Keep the learning outcome consistent. Suggest one scaffold, one extension and a low-cost way for learners to demonstrate the skill. Use anonymous, generic descriptions of learning needs.",
  },
] as const;
