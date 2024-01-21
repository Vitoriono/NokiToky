//import { ICurrentUser } from 'src/app/interfaces/current-user.interface';
import { ChangeActions, changeActionsType } from './change.actions';
import { UserAccountSettings } from 'src/app/interfaces/user-settings.interfaces';

const progressAxis = [
  'first_filled',
  'second_empty',
  'third_empty',
  'fourth_empty',
  'fifth_empty',
  'sixth_empty',
  'seventh_empty'
];

export const changeNode = 'change';

export interface ChangeState {
  change: boolean;
  progressAxis: Array<string>;
  currentUser: UserAccountSettings | undefined;
}

const initialState: ChangeState = {
  change: false,
  progressAxis: progressAxis,
  currentUser: undefined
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
      let updatedSecondStep = [...state.progressAxis];
      updatedSecondStep.splice(1, 1, 'second_filled');
      return {
        ...state,
        progressAxis: updatedSecondStep,
      };
    case changeActionsType.thirdStep:
      let updatedThirdStep = [...state.progressAxis];
      updatedThirdStep.splice(2, 1, 'third_filled');
      return {
        ...state,
        progressAxis: updatedThirdStep,
      };
    case changeActionsType.fourthStep:
      let updatedFourthStep = [...state.progressAxis];
      updatedFourthStep.splice(3, 1, 'fourth_filled');
      return {
        ...state,
        progressAxis: updatedFourthStep,
      };
    case changeActionsType.fifthStep:
      let updatedfifthStep = [...state.progressAxis];
      updatedfifthStep.splice(4, 1, 'fifth_filled');
      return {
        ...state,
        progressAxis: updatedfifthStep,
      };
    case changeActionsType.sixthStep:
      let updatedsixthdStep = [...state.progressAxis];
      updatedsixthdStep.splice(5, 1, 'sixth_filled');
      return {
        ...state,
        progressAxis: updatedsixthdStep,
      };
    case changeActionsType.seventhStep:
      let updatedseventhdStep = [...state.progressAxis];
      updatedseventhdStep.splice(6, 1, 'seventh_filled');
      return {
        ...state,
        progressAxis: updatedseventhdStep,
      };
    case changeActionsType.resetProgressAxis:
      return {
        ...state,
        progressAxis: progressAxis,
      };
      case changeActionsType.requestCurrentUser:
      return {
        ...state,
        currentUser: action.payload.currentUser,
      };
      case changeActionsType.logOutCurrentUser:
      return {
        ...state,
        currentUser: undefined,
      };

    default:
      return state;
  }
};
