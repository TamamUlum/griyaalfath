import type {
  CategoryGroup,
  CategoryPriority,
  CategoryRouteStatus,
  PageIndexability,
} from './foundation';

export type VerificationStatus = 'verified' | 'partial' | 'unavailable' | 'not-applicable';

export type SeriesPageReadiness = 'ready' | 'not_ready';

export type ProductDetailReadiness = 'ready' | 'not_ready';

export type EntityReadinessTier =
  | 'ready_for_detail'
  | 'ready_for_series'
  | 'category_page_only'
  | 'blocked_by_data';

export interface ProductReadinessState {
  tier: EntityReadinessTier;
  seriesPageReadiness: SeriesPageReadiness;
  productDetailReadiness: ProductDetailReadiness;
  indexability: PageIndexability;
}

export interface CatalogAttribute {
  label: string;
  value: string;
  verification: VerificationStatus;
  source: string;
}

export interface CatalogImageRef {
  assetId: string;
  src: string;
  srcset?: string;
  sizes?: string;
  alt: string;
  width: number;
  height: number;
  fit: 'contain' | 'cover';
}

export interface CanonicalCategoryRecord {
  id: string;
  name: string;
  slug: string;
  href: string;
  navHref: string;
  routeStatus: CategoryRouteStatus;
  indexability: PageIndexability;
  isLiveRoute: boolean;
  navigationVisible: boolean;
  group: CategoryGroup;
  groupLabel: string;
  priority: CategoryPriority;
  shortDescription: string;
  verifiedBrandsNote: string;
  assetCountInInventory: number;
  image: CatalogImageRef;
  sourceReferences: readonly string[];
}

export interface CatalogSeriesRecord {
  id: string;
  name: string;
  slug: string;
  categorySlug: string;
  entityKind: 'brand-series' | 'code-series' | 'field-sample';
  brandLabel: string;
  brandVerification: VerificationStatus;
  readiness: ProductReadinessState;
  summary: string;
  description: string;
  images: CatalogImageRef[];
  attributes: CatalogAttribute[];
  priceDisplay: string;
  stockNotice: string;
  whatsappHref: string;
  sourceReferences: string[];
}

export interface CatalogCategoryRecord {
  id: string;
  name: string;
  slug: string;
  href: string;
  isLiveRoute: boolean;
  routeStatus: CategoryRouteStatus;
  indexability: PageIndexability;
  groupLabel: string;
  priority: CategoryPriority;
  shortDescription: string;
  verifiedBrandsNote: string;
  assetCountInInventory: number;
  image: CatalogImageRef;
  whatsappHref: string;
  sourceReferences: string[];
}

export interface RelatedCategoryNote {
  name: string;
  slug: string;
  relationshipReason: string;
  whatsappHref: string;
}

export interface BlockedCatalogCandidate {
  id: string;
  name: string;
  slug: string;
  categorySlug: string;
  tier: 'blocked_by_data';
  indexability: 'noindex';
  reason: string;
  sourceReferences: readonly string[];
}

export function isCategoryRouteActive(
  category: Pick<CanonicalCategoryRecord, 'routeStatus' | 'indexability'>,
): boolean {
  return category.routeStatus === 'active' && category.indexability === 'index';
}

export function isEligibleForDetailRoute(
  category: Pick<CanonicalCategoryRecord, 'routeStatus' | 'indexability'>,
  entity: Pick<CatalogSeriesRecord, 'readiness'>,
): boolean {
  return (
    isCategoryRouteActive(category) &&
    entity.readiness.tier === 'ready_for_detail' &&
    entity.readiness.productDetailReadiness === 'ready' &&
    entity.readiness.indexability === 'index'
  );
}

export function isEligibleForSeriesRoute(
  category: Pick<CanonicalCategoryRecord, 'routeStatus' | 'indexability'>,
  entity: Pick<CatalogSeriesRecord, 'readiness'>,
): boolean {
  return (
    isCategoryRouteActive(category) &&
    (entity.readiness.tier === 'ready_for_series' ||
      entity.readiness.tier === 'ready_for_detail') &&
    entity.readiness.seriesPageReadiness === 'ready' &&
    entity.readiness.indexability === 'index'
  );
}
