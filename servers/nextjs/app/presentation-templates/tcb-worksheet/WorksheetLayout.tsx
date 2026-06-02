import * as z from "zod";

// Schema definition
export const Schema = z.object({
  lessonTitle: z.string().min(3).max(80).default("Lesson Title"),
  yearLevel: z.number().default(7),
  subStrand: z.string().default("Subject sub-strand"),
  teacherNote: z
    .string()
    .min(3)
    .max(200)
    .default("Great work exploring the stars today!"),
  questions: z
    .array(z.string())
    .min(6)
    .max(10)
    // Default science questions for a middle school lesson, can be customized based on the subject or topic
    .default([
      "What is the process of photosynthesis?",
      "Explain the water cycle.",
      "Describe the structure of an atom.",
      "What are the different states of matter?",
      "How does gravity affect objects?",
      "What is the role of the digestive system?",
      "Define the concept of ecosystems.",
    ]),
});

export const layoutId = "WorksheetLayout";
export const layoutName = "Worksheet Layout";
export const layoutDescription =
  "Worksheet style questionnaire layout with ruled answer lines.";

const dynamicSlideLayout: React.FC<{
  data: Partial<z.infer<typeof Schema>>;
}> = ({ data }) => {
  const defaultQuestions = Schema.parse({}).questions.slice(0, 8);
  const questions =
    data.questions && data.questions.length > 0
      ? data.questions.slice(0, 8)
      : defaultQuestions;
  const questionCount = Math.max(1, questions.length);

  const renderQuestion = (question: string, index: number) => (
    <div
      key={`${index}-${question}`}
      className="h-full min-h-0 flex flex-col gap-1.5 py-1"
    >
      <div className="flex gap-2.5 items-baseline">
        <span className="font-['Plus_Jakarta_Sans',_sans-serif] text-base font-black text-[#745b00]">
          {index + 1}.
        </span>
        <h3 className="font-['Be_Vietnam_Pro',_sans-serif] text-[0.9rem] font-semibold leading-snug text-[#1b1c15]">
          {question}
        </h3>
      </div>
      <div className="ml-6 min-h-0 flex-1 border-l-2 border-[#c6c6c6] pl-2 bg-[linear-gradient(to_bottom,transparent_19px,#e4e3d7_20px)] bg-[length:100%_20px]"></div>
    </div>
  );

  return (
    <div className="aspect-[9/16] max-w-[720px] w-full bg-[#fbfaee] text-[#1b1c15] overflow-hidden mx-auto">
      <main className="h-full w-full p-7 flex flex-col gap-4 bg-[linear-gradient(to_bottom,transparent_27px,#e4e3d7_28px)] bg-[length:100%_28px]">
        <header className="pb-3 border-b-2 border-dashed border-[#c6c6c6]">
          <h1 className="font-['Plus_Jakarta_Sans',_sans-serif] text-3xl font-extrabold text-[#006780] tracking-tight leading-tight">
            Lesson: {data.lessonTitle ?? "The Solar System"}
          </h1>
          <div className="mt-2 flex items-center justify-between gap-3">
            <span className="bg-[#ffe08c] px-3 py-1 rounded-full font-['Be_Vietnam_Pro',_sans-serif] font-bold text-xs text-[#241a00]">
              Year: {data.yearLevel ?? 5}
            </span>
            <span className="font-['Handlee',_cursive] text-lg text-[#474747]">
              Name: ____________________
            </span>
          </div>
        </header>

        <section
          className="flex-1 grid overflow-hidden"
          style={{
            gridTemplateRows: `repeat(${questionCount}, minmax(0, 1fr))`,
          }}
        >
          {questions.map((question, index) => renderQuestion(question, index))}
        </section>

        <footer className="pt-2 border-t-2 border-dotted border-[#c6c6c6] flex items-center justify-between gap-3">
          <p className="font-['Handlee',_cursive] text-base text-[#745b00] leading-tight">
            Teacher's Note:{" "}
            {data.teacherNote ?? "Great work exploring the stars today!"}
          </p>
          <p className="font-['Be_Vietnam_Pro',_sans-serif] text-[10px] uppercase tracking-wider text-[#777777] whitespace-nowrap">
            {data.subStrand ?? "Science"}
          </p>
        </footer>
      </main>
    </div>
  );
};

export default dynamicSlideLayout;
