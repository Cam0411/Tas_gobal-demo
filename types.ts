
export interface ProblemCard {
  id: number;
  content: string;
}

export interface SessionPart {
  title: string;
  items: string[];
}

export interface CourseSession {
  id: number;
  title: string;
  subtitle: string;
  date: string;
  time: string;
  icon: string;
  parts: SessionPart[];
}
