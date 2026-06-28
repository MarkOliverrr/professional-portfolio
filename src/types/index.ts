export interface Experience {
  jobTitle: string;
  companyName: string;
  date: string;
  current: boolean;
}

export interface frontEndSkills {
  name: string;
  icon?: React.ComponentType<{ className?: string }>;
}

export interface backEndSkills {
  name: string;
  icon?: React.ComponentType<{ className?: string }>;
}

export interface otherSkills {
  name: string;
  icon?: React.ComponentType<{ className?: string }>;
}

export interface devOpsCloudSkills {
  name: string;
}

export interface Projects {
  title: string;
  description: string;
  link: string;
  domainName: string;
}

export interface GalleryItem {
  id: number;
  imgSrc: string;
  title?: string;
  subtitle?: string;
}

export interface GalleryViewerProps {
  items: GalleryItem[];
}

export interface Certificate {
  title: string;
  issuer: string;
}

