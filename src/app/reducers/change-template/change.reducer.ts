import { ChangeActions, changeActionsType } from './change.actions';

export const changeNode = 'change';

export interface ChangeState {
	change: boolean;
}

const initialState: ChangeState = {
	change: false
}

export const changeReducer = (state = initialState, action: ChangeActions): ChangeState => {
	switch (action.type) {
		case changeActionsType.turnOn:
		return {
			...state,
			change: true
		};
		case changeActionsType.switchOff:
		return {
			...state,
			change: false
		};
		default:
			return state
	}
}