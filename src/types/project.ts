export type Project = {
  id: number;
  title: string;
  /** One-sentence description, shown large. */
  summary: string;
  text: string;
  tech: string[];
  link: string;
  image: string;
};
