export interface IndexStandardRange {
  id: number;
  iLow: number;
  iHigh: number;
  category: string;
  color: string;
  description: string;
}

export interface IndexStandard {
  id: number;
  code: string;
  name: string;
}

export interface IndexStandardDetail extends IndexStandard {
  ranges: IndexStandardRange[];
}
