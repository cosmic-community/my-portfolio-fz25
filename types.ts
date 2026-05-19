export interface CosmicObject {
  id: string;
  slug: string;
  title: string;
  content?: string;
  metadata: Record<string, any>;
  type: string;
  created_at: string;
  modified_at: string;
}

export interface Project extends CosmicObject {
  type: 'projects';
  metadata: {
    project_name?: string;
    short_description?: string;
    full_description?: string;
    screenshot?: {
      url: string;
      imgix_url: string;
    };
    gallery?: Array<{
      url: string;
      imgix_url: string;
    }>;
    tech_stack?: string;
    live_url?: string;
    github_url?: string;
    featured?: boolean;
    completion_date?: string;
  };
}

export interface Skill extends CosmicObject {
  type: 'skills';
  metadata: {
    skill_name?: string;
    category?: {
      key: string;
      value: string;
    } | string;
    proficiency_level?: {
      key: string;
      value: string;
    } | string;
    proficiency_percentage?: number;
    years_experience?: number;
    icon?: {
      url: string;
      imgix_url: string;
    };
  };
}

export interface WorkExperience extends CosmicObject {
  type: 'work-experience';
  metadata: {
    job_title?: string;
    company?: string;
    company_logo?: {
      url: string;
      imgix_url: string;
    };
    location?: string;
    start_date?: string;
    end_date?: string;
    current?: boolean;
    description?: string;
    technologies?: string;
  };
}

export interface CosmicResponse<T> {
  objects: T[];
  total: number;
}

export function hasStatus(error: unknown): error is { status: number } {
  return typeof error === 'object' && error !== null && 'status' in error;
}