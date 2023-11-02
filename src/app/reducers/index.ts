import { Action, ActionReducerMap, MetaReducer } from '@ngrx/store';
import { environment } from 'src/environments/environment';
import { ChangeState, changeNode, changeReducer } from './change-template/change.reducer';

export interface State {
	[changeNode]: ChangeState;
}

export const reducers: ActionReducerMap<State, Action | any > = {
	[changeNode]: changeReducer
};

export const metaReducers: MetaReducer<State>[] = !environment.production ? [] : [];