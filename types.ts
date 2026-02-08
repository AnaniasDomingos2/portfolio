
export interface Project {
  id: string;
  title: string;
  description: string;
  tech: string[];
  image: string;
  link: string;
  span: 'col-span-1' | 'col-span-2' | 'row-span-2' | 'col-span-2 row-span-2';
}

export interface TerminalLog {
  type: 'input' | 'output' | 'system';
  content: string;
  timestamp: string;
}

export interface Skill {
  name: string;
  icon: string;
  color: string;
}
