export type NavChildLink = { label: string; href: string };

export type NavMenuItem = {
  id: string;
  label: string;
  href: string;
  children?: readonly NavChildLink[];
};

export type BreadcrumbItem = { label: string; href?: string };
