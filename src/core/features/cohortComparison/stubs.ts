import type { AggregationsData, GQLFilter } from '@gen3/core';
import comparisonResults from './test/comparisionResults.json';
import intersectionResults from './test/intersectionResults.json';

// Stub hooks mirroring the RTK Query hook result shape, returning static data.

interface StubQueryResult<T> {
  data: T;
  isLoading: false;
  isFetching: false;
  isUninitialized: false;
  isSuccess: true;
  isError: false;
  error: undefined;
}

const stubResult = <T>(data: T): StubQueryResult<T> => ({
  data,
  isLoading: false,
  isFetching: false,
  isUninitialized: false,
  isSuccess: true,
  isError: false,
  error: undefined,
});

interface CohortFacetsRequest {
  facetFields: string[];
  continuousFacets: string[];
  primaryCohort: GQLFilter;
  comparisonCohort: GQLFilter;
  index: string;
}

interface VennDiagramRequest {
  set1Filters: GQLFilter;
  set2Filters: GQLFilter;
  index: string;
}

interface CohortVennDiagramData {
  readonly set1?: number;
  readonly set2?: number;
  readonly intersection?: number;
}

export const useCohortFacetsQuery = (
  _request?: CohortFacetsRequest,
  _options?: unknown,
): StubQueryResult<AggregationsData> =>
  stubResult({
    aggregations: [
      comparisonResults.cohort1.facets,
      comparisonResults.cohort2.facets,
    ],
  } as unknown as AggregationsData);

export const useVennDiagramQuery = (
  _request?: VennDiagramRequest,
  _options?: unknown,
): StubQueryResult<CohortVennDiagramData> =>
  stubResult({
    set1: intersectionResults.cohort1,
    set2: intersectionResults.cohort2,
    intersection: intersectionResults.intersection,
  });

export const usePValueQuery = (
  _data?: number[][],
  _options?: unknown,
): StubQueryResult<number | undefined> => stubResult(0.2345);
