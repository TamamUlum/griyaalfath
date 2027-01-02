import rawReviews from './maps-reviews.json';

export interface MapsReview {
  id: string;
  name: string;
  photo: string;
  rating: number;
  text: string;
  link: string;
  time: string;
}

export const mapsReviews: MapsReview[] = rawReviews as MapsReview[];

export const featuredMapsReviews: MapsReview[] = mapsReviews.slice(0, 6);
