export type BentoSpan = 3 | 4 | 5 | 6 | 7 | 8 | 12;

export type SurfaceVariant = 'default' | 'subtle' | 'elevated' | 'dark' | 'highlight';

export type ButtonVariant =
  | 'primary'
  | 'secondary'
  | 'dark'
  | 'whatsapp'
  | 'ghost'
  | 'ghost-dark';

export type ButtonSize = 'sm' | 'md' | 'lg';

export type BadgeVariant = 'neutral' | 'brand' | 'accent' | 'success' | 'warning' | 'dark-gold';

export interface NavChildItem {
  label: string;
  href: string;
  description?: string;
}

export interface NavItem {
  id: string;
  label: string;
  href: string;
  children?: NavChildItem[];
}

export type CategoryGroup = 'material-plafon' | 'wall-decor' | 'rangka-penunjang';

export type CategoryPriority = 'flagship' | 'core' | 'supporting';

export type CategoryRouteStatus = 'active' | 'blocked_by_data';

export type PageIndexability = 'index' | 'noindex';

export interface ProductCategoryMeta {
  slug: string;
  name: string;
  shortDesc: string;
  href: string;
  navHref: string;
  isLiveRoute: boolean;
  routeStatus: CategoryRouteStatus;
  indexability: PageIndexability;
  group: CategoryGroup;
  priority: CategoryPriority;
}

export interface BreadcrumbItem {
  label: string;
  href?: string;
}
