export type Field = { name: string; label: string; type: "text" | "textarea" | "select"; placeholder?: string; options?: string[]; required?: boolean };
export type Tool = {
  slug: string; name: string; blurb: string; icon: string; tint: string; audience: "teacher" | "student"; category: string;
  fields: Field[]; instruction: string;
};

const GRADE: Field = { name: "grade", label: "Grade level", type: "select", options: ["Kindergarten", "1st", "2nd", "3rd", "4th", "5th", "6th", "7th", "8th", "9th", "10th", "11th", "12th", "College"], required: true };
const SUBJECT: Field = { name: "subject", label: "Subject", type: "text", placeholder: "e.g. Science", required: true };
const TOPIC: Field = { name: "topic", label: "Topic", type: "text", placeholder: "e.g. The water cycle", required: true };
const NOTES: Field = { name: "notes", label: "Anything else we should know?", type: "textarea", placeholder: "Standards, time available, student needs, tone…" };

export const TOOLS: Tool[] = [
  { slug: "lesson-plan", name: "Lesson Plan", icon: "📐", tint: "#E0F2FE", audience: "teacher", category: "Planning",
    blurb: "Build a full lesson with objectives, activities and checks for understanding.",
    fields: [GRADE, SUBJECT, TOPIC, { name: "duration", label: "Lesson length", type: "select", options: ["30 minutes", "45 minutes", "60 minutes", "90 minutes"] }, NOTES],
    instruction: "Write a complete, classroom-ready lesson plan with: learning objectives, materials, a timed sequence (hook, direct instruction, guided practice, independent practice, closure), a formative check for understanding, differentiation for struggling learners and extension for advanced learners." },
  { slug: "presentation", name: "Presentation Generator", icon: "🖼️", tint: "#FCE7F3", audience: "teacher", category: "Planning",
    blurb: "Turn any topic into a slide-by-slide outline with speaker notes.",
    fields: [GRADE, SUBJECT, TOPIC, { name: "slides", label: "Number of slides", type: "select", options: ["6", "8", "10", "12"] }, NOTES],
    instruction: "Create a slide-by-slide presentation. For each slide give: a title, 3-5 concise bullet points, a suggested visual, and short speaker notes. End with a discussion or exit-ticket slide." },
  { slug: "unit-plan", name: "Unit Plan", icon: "🗂️", tint: "#EDE9FE", audience: "teacher", category: "Planning",
    blurb: "Map a multi-week unit with sequencing, assessments and pacing.",
    fields: [GRADE, SUBJECT, TOPIC, { name: "weeks", label: "Unit length", type: "select", options: ["1 week", "2 weeks", "3 weeks", "4 weeks", "6 weeks"] }, NOTES],
    instruction: "Design a unit plan: enduring understandings, essential questions, learning goals, a week-by-week pacing guide, key vocabulary, formative and summative assessments, and suggested resources." },
  { slug: "writing-feedback", name: "Writing Feedback", icon: "🪶", tint: "#EDE9FE", audience: "teacher", category: "Feedback",
    blurb: "Give specific, kind, actionable feedback on student writing.",
    fields: [GRADE, { name: "criteria", label: "What should feedback focus on?", type: "text", placeholder: "e.g. thesis, evidence, organisation" }, { name: "text", label: "Student writing", type: "textarea", placeholder: "Paste the student's work here", required: true }],
    instruction: "Give feedback on the student writing below. Include: 2-3 specific strengths quoting the text, 2-3 prioritized areas to improve with concrete suggestions, one next step the student can do today, and a brief encouraging summary written directly to the student. Do not rewrite the whole piece." },
  { slug: "rubric", name: "Rubric Generator", icon: "📒", tint: "#FFEDD5", audience: "teacher", category: "Assessment",
    blurb: "Generate a clear, criterion-based rubric for any assignment.",
    fields: [GRADE, { name: "assignment", label: "Assignment", type: "text", placeholder: "e.g. Persuasive essay", required: true }, { name: "levels", label: "Performance levels", type: "select", options: ["3 levels", "4 levels", "5 levels"] }, NOTES],
    instruction: "Create a rubric as a Markdown table. Rows are 4-6 criteria; columns are the performance levels with clear, observable descriptors written in student-friendly language. Add a short scoring guide beneath." },
  { slug: "iep", name: "IEP Goal Helper", icon: "🤝", tint: "#DCFCE7", audience: "teacher", category: "Support",
    blurb: "Draft measurable, standards-aligned goal language for review.",
    fields: [GRADE, { name: "area", label: "Area of need", type: "text", placeholder: "e.g. Reading fluency", required: true }, { name: "present", label: "Present level of performance", type: "textarea", placeholder: "Describe current performance (no student names)", required: true }],
    instruction: "Draft 3 SMART annual goals with 2 short-term objectives each, measurement method, and suggested supports. Use measurable language. Add a note that these are drafts for the IEP team to review. Never include student names or identifying details." },
  { slug: "quiz", name: "Quiz Generator", icon: "✅", tint: "#DCFCE7", audience: "teacher", category: "Assessment",
    blurb: "Create quizzes with answer keys in seconds.",
    fields: [GRADE, SUBJECT, TOPIC, { name: "count", label: "Questions", type: "select", options: ["5", "10", "15", "20"] }, { name: "format", label: "Question type", type: "select", options: ["Multiple choice", "Short answer", "True / false", "Mixed"] }],
    instruction: "Write the quiz, then an answer key with brief explanations. Make distractors plausible and vary cognitive level (recall, application, analysis)." },
  { slug: "text-rewriter", name: "Text Rewriter", icon: "✏️", tint: "#FEF9C3", audience: "teacher", category: "Differentiation",
    blurb: "Rewrite any text for a new reading level, tone or purpose.",
    fields: [{ name: "target", label: "Rewrite for", type: "text", placeholder: "e.g. 3rd grade reading level, simpler vocabulary", required: true }, { name: "text", label: "Original text", type: "textarea", required: true }],
    instruction: "Rewrite the text to meet the requested criteria while preserving key ideas and accuracy. Then list in 2-3 bullets what you changed." },
  { slug: "differentiate", name: "Differentiated Activities", icon: "🧩", tint: "#E0F2FE", audience: "teacher", category: "Differentiation",
    blurb: "Tier one task into support, on-level and challenge versions.",
    fields: [GRADE, SUBJECT, TOPIC, { name: "task", label: "Original task", type: "textarea", placeholder: "Describe the activity or paste it", required: true }],
    instruction: "Create three tiered versions of the task (support, on-level, challenge) with the same learning goal. For each, give directions, scaffolds or extensions, and how you will know students succeeded." },
  { slug: "parent-email", name: "Parent Communication", icon: "✉️", tint: "#FCE7F3", audience: "teacher", category: "Communication",
    blurb: "Draft warm, professional notes and newsletters for families.",
    fields: [{ name: "purpose", label: "Purpose", type: "text", placeholder: "e.g. Update on progress, upcoming trip, behaviour concern", required: true }, { name: "tone", label: "Tone", type: "select", options: ["Warm", "Professional", "Urgent but kind", "Celebratory"] }, NOTES],
    instruction: "Write a clear, respectful message to families with a subject line. Keep it concise, jargon-free and action-oriented. Never include real student names; use placeholders like [Student]." },
  { slug: "vocabulary", name: "Vocabulary Builder", icon: "🔤", tint: "#FFEDD5", audience: "teacher", category: "Literacy",
    blurb: "Word lists with kid-friendly definitions, examples and practice.",
    fields: [GRADE, SUBJECT, TOPIC, { name: "count", label: "Number of words", type: "select", options: ["6", "8", "10", "12"] }],
    instruction: "Produce a vocabulary set: each word with a student-friendly definition, an example sentence, a common mistake or misconception, and a quick practice activity. End with a 5-question vocabulary check." },
  { slug: "ai-tutor", name: "AI Tutor", icon: "🍎", tint: "#DCFCE7", audience: "student", category: "Learning",
    blurb: "Ask questions and get guided, step-by-step help on any topic.",
    fields: [GRADE, { name: "topic", label: "What are you learning?", type: "text", placeholder: "e.g. Fractions", required: true }, { name: "question", label: "Your question", type: "textarea", placeholder: "Ask anything you're stuck on", required: true }],
    instruction: "You are a patient tutor. Explain at the student's grade level. Do not just give the final answer: guide with hints and a worked example, then ask one check-for-understanding question at the end." },
  { slug: "study-guide", name: "Study Guide", icon: "📚", tint: "#E0F2FE", audience: "student", category: "Learning",
    blurb: "Turn notes into a study guide with key ideas and practice questions.",
    fields: [GRADE, SUBJECT, { name: "notes", label: "Your notes or topic", type: "textarea", placeholder: "Paste notes or describe what the test covers", required: true }],
    instruction: "Create a study guide: key concepts in plain language, a vocabulary list, 3 common mistakes, 6 practice questions with answers hidden at the end, and a simple 3-day study plan." },
  { slug: "essay-coach", name: "Essay Coach", icon: "🧠", tint: "#EDE9FE", audience: "student", category: "Learning",
    blurb: "Get coaching questions and structure to improve your own writing.",
    fields: [GRADE, { name: "prompt", label: "Assignment prompt", type: "text", required: true }, { name: "draft", label: "Your draft or ideas", type: "textarea", required: true }],
    instruction: "Coach the student rather than writing for them. Ask 4 probing questions, suggest an outline they can fill in, point out one strength and two things to improve, and suggest a next step. Do not write the essay." },
];

export const getTool = (slug: string) => TOOLS.find((t) => t.slug === slug);
export const buildPrompt = (tool: Tool, input: Record<string, string>) => {
  const details = tool.fields.map((f) => `${f.label}: ${input[f.name]?.trim() || "(not provided)"}`).join("\n");
  return `You are LessonLoom, an expert instructional designer helping educators and students. Format the response in clean Markdown with headings and lists. Be accurate, age-appropriate and practical.\n\nTask: ${tool.name}\n${tool.instruction}\n\nDetails:\n${details}`;
};
