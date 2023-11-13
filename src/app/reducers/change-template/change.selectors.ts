import { createFeatureSelector, createSelector } from '@ngrx/store';
import { ChangeState, changeNode } from './change.reducer';

export const selectChangeFeature =
  createFeatureSelector<ChangeState>(changeNode);

export const selectChange = createSelector(
  selectChangeFeature,
  (state: ChangeState): boolean => state.change
);

export const selectProgressAxis = createSelector(
  selectChangeFeature,
  (state: ChangeState): Array<string> => state.progressAxis
);
