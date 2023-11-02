import { changeProgressAxis } from 'src/app/components/tutor-registration/header-tutor-forms/change-progress-axis';
import { ChangeActions, changeActionsType } from './change.actions';

export const progressAxis = new changeProgressAxis();

export const changeNode = 'change';

export interface ChangeState {
  change: boolean;
  progressAxis: Array<string>;
}

const initialState: ChangeState = {
  change: false,
  progressAxis: progressAxis.PROGRESS,
};

export const changeReducer = (
  state = initialState,
  action: ChangeActions
): ChangeState => {
  switch (action.type) {
    case changeActionsType.turnOn:
      return {
        ...state,
        change: true,
      };
    case changeActionsType.switchOff:
      return {
        ...state,
        change: false,
      };
    case changeActionsType.secondStep:
      return {
        ...state,
        progressAxis: progressAxis.secondStep(),
      };
    case changeActionsType.thirdStep:
      return {
        ...state,
        progressAxis: progressAxis.thirdStep(),
      };
    case changeActionsType.fourthStep:
      return {
        ...state,
        progressAxis: progressAxis.fourthStep(),
      };
    case changeActionsType.fifthStep:
      return {
        ...state,
        progressAxis: progressAxis.fifthStep(),
      };
    case changeActionsType.sixthdStep:
      return {
        ...state,
        progressAxis: progressAxis.sixthhStep(),
      };
    default:
      return state;
  }
};
