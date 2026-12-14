import sections from "./operating-notes.json";

type OperatingNote = {
  heading: string;
  paragraphs: string[];
  followThrough: { heading: string; paragraphs: string[] };
  question: string;
  answer: string;
};

const notes: Readonly<Record<string, OperatingNote>> = sections;

export function OperatingNotes({ slug, className }: { slug: string; className: string }) {
  const note = notes[slug];
  if (!note) return null;

  return (
    <section id="working-example" className={className} aria-labelledby="working-example-title">
      <h2 id="working-example-title">{note.heading}</h2>
      {note.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
      <h3>{note.followThrough.heading}</h3>
      {note.followThrough.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
      <h3>{note.question}</h3>
      <p>{note.answer}</p>
    </section>
  );
}
