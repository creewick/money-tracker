export type SwipeView = {
  width: () => number;
  drag: (offset: number) => void;
  settle: () => void;
  dismiss: () => void;
};
