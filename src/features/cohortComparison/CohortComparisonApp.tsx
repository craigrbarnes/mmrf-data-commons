import React, { useContext, useEffect, useState } from 'react';
import {
  useCoreSelector,
  type Cohort,
  usePrevious,
  selectCohortIds,
  selectCohortById,
  EmptyFilterSet,
  selectCurrentCohort,
  FilterSet,
} from '@gen3/core';
import { useDeepCompareEffect } from 'use-deep-compare';
import { SelectionScreenContext } from '@/components/analysis';
import CohortComparison from './CohortComparison';
import AdditionalCohortSelection from './AdditionalCohortSelection';
import { COHORT_FILTER_INDEX } from '@/core';

const CohortComparisonApp = () => {
  const { selectionScreenOpen, setSelectionScreenOpen, app, setActiveApp } =
    useContext(SelectionScreenContext);

  const allCohortsIds = useCoreSelector(selectCohortIds);

  const primaryCohort = useCoreSelector((state) => selectCurrentCohort(state));

  const [comparisonCohort, setComparisonCohort] = useState<Cohort>();
  const comparisonCohortObj: Cohort | null = useCoreSelector((state) =>
    comparisonCohort?.id ? selectCohortById(state, comparisonCohort.id) : null,
  );
  /* Comparison Cohort Details End */

  const primaryCohortFilter: FilterSet = {
    mode: 'and',
    root: {
      'demographic.race': {
        operator: 'in',
        field: 'demographic.race',
        operands: ['white'],
      },
    },
  };

  const comparisonCohortFilter: FilterSet = {
    mode: 'and',
    root: {
      'diagnoses.age_at_diagnosis': {
        operator: 'and',
        operands: [
          {
            field: 'diagnoses.age_at_diagnosis',
            operator: '>=',
            operand: 45,
          },
          {
            field: 'diagnoses.age_at_diagnosis',
            operator: '<',
            operand: 70,
          },
        ],
      },
    },
  };

  const cohorts = {
    primary_cohort: {
      filter: comparisonCohortFilter,
      name: 'cohort1',
      id: 'cohort_1',
      counts: 742,
    },
    comparison_cohort: {
      filter: comparisonCohortFilter,
      name: 'cohort2',
      id: 'cohort_2',
      counts: 799,
    },
  };

  const prevPrimaryCohortId = usePrevious<string | undefined>(
    primaryCohort?.id,
  );
  const prevComparisonCohortId = usePrevious<string | undefined>(
    comparisonCohort?.id,
  );

  useDeepCompareEffect(() => {
    if (
      (prevPrimaryCohortId && !allCohortsIds.includes(prevPrimaryCohortId)) ||
      (prevComparisonCohortId &&
        !allCohortsIds.includes(prevComparisonCohortId))
    ) {
      if (setSelectionScreenOpen) setSelectionScreenOpen(true);
    }
  }, [
    allCohortsIds,
    prevPrimaryCohortId,
    prevComparisonCohortId,
    setSelectionScreenOpen,
  ]);
  return (
    <CohortComparison cohorts={cohorts} demoMode={false} />
  );

};

export default CohortComparisonApp;
