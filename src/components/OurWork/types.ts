export interface Project {
  id: string;
  /** Path relative to /public, e.g. "/images/IMG_0016.jpeg" */
  image: string;
  title: string;
  service: string;
  description: string;
}

export interface OurWorkSectionProps {
  projects?: Project[];
  className?: string;
}
