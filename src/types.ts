export type ProjectClassification = 
  | "client_work" 
  | "student_project" 
  | "personal_project" 
  | "internal_rd";

export interface CaseStudyMetric {
  value: string;
  label: string;
  description?: string;
  change?: string;
}

export interface CaseStudyFeature {
  title: string;
  description: string;
  tag?: string;
}

export interface TechStackCategory {
  category: string;
  technologies: {
    name: string;
    role?: string;
  }[];
}

export interface GalleryItem {
  id: string;
  title: string;
  caption: string;
  tag: string;
  type: "diagram" | "interface" | "metric_chart" | "code";
  previewSnippet?: string;
  highlights?: string[];
}

export interface CaseStudyData {
  id: string;
  title: string;
  subtitle: string;
  classification: ProjectClassification;
  classificationDetails: string;
  category: string;
  timeline: string;
  role: string;
  clientOrContext: string;
  liveUrl?: string;
  githubUrl?: string;
  
  // Section 1: Overview
  overview: {
    summary: string;
    context: string;
    highlights: string[];
    stats: CaseStudyMetric[];
  };

  // Section 2: Problem
  problem: {
    coreIssue: string;
    painPoints: {
      title: string;
      detail: string;
    }[];
    constraints: string[];
  };

  // Section 3: Approach
  approach: {
    strategy: string;
    stages: {
      phase: string;
      title: string;
      detail: string;
      output: string;
    }[];
    architecturalHighlights: string[];
  };

  // Section 4: Key Features
  keyFeatures: CaseStudyFeature[];

  // Section 5: Tech Stack
  techStack: TechStackCategory[];

  // Section 6: Results / Gallery
  results: {
    summary: string;
    kpis: CaseStudyMetric[];
    qualitativeOutcomes: string[];
  };
  gallery: GalleryItem[];
}

export interface InsightArticle {
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  date: string;
  readTime: string;
  author: {
    name: string;
    role: string;
  };
  desc: string;
  tableOfContents: { id: string; title: string }[];
  content: {
    sectionId: string;
    heading: string;
    paragraphs: string[];
    callout?: {
      type: "info" | "warning" | "metric";
      title: string;
      body: string;
    };
    codeBlock?: {
      language: string;
      code: string;
    };
    keyTakeaways?: string[];
  }[];
  relatedTopics: string[];
}

