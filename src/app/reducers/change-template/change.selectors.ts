import { createFeatureSelector, createSelector } from '@ngrx/store';
import { ChangeState, changeNode } from './change.reducer';
//import { ICurrentUser } from 'src/app/interfaces/current-user.interface';
import { UserAccountSettings } from 'src/app/interfaces/user-settings.interfaces';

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

export const selectCurrentUser = createSelector(
  selectChangeFeature,
  (state: ChangeState): UserAccountSettings | undefined => state.currentUser
);


