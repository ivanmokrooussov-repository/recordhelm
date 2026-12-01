export interface Tool {
  id: string;
  name: string;
  category: string;
  official_url: string;
  description: string;
  free_tier: string;
  pricing_model: string;
  open_source: string;
  repo_url: string;
  affiliate_program: string;
  affiliate_url: string;
  affiliate_terms: string;
  url_status: string;
  date_verified: string;
  source_urls: string[];
  field_sources?: Record<string, string[]>;
}

export interface Category {
  slug: string;
  name: string;
  short: string;
  summary: string;
  icon: string;
}
