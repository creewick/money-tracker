export type FoodBandPlan = {
  share: number;
  gapAfterDelivery: number;
  gapBeforeRestaurants: number;
  cap: 'delivery' | 'restaurants';
};
