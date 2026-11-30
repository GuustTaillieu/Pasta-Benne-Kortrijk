export type SchemaType =
  | "WebSite"
  | "Restaurant"
  | "BreadcrumbList"
  | "WebPage";

export interface RouteDescriptor {
  path: string;
  title: string;
  description: string;
  ogImage?: string;
  indexable?: boolean;
}

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export interface JsonLd {
  "@context": "https://schema.org";
  "@type": SchemaType;
  [key: string]: unknown;
}
