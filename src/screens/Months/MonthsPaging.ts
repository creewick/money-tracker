export type MonthsPaging = {
  pages: readonly string[];
  page: string;
  setPage: (page: string) => void;
  selected: number | null;
  setSelected: (index: number | null) => void;
};
