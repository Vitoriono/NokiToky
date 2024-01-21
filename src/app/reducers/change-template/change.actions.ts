import { Action } from '@ngrx/store';
//import { ICurrentUser } from 'src/app/interfaces/current-user.interface';
import { UserAccountSettings } from 'src/app/interfaces/user-settings.interfaces';

export enum changeActionsType {
  switchOff = '[CHANGE] switchOff',
  turnOn = '[CHANGE] turnOn',
  secondStep = '[SECOND_STEP] progressAxis',
  thirdStep = '[THIRD_STEP] progressAxis',
  fourthStep = '[FOURTH_STEP] progressAxis',
  fifthStep = '[FIFTH_STEP] progressAxis',
  sixthStep = '[SIXTH_STEP] progressAxis',
  seventhStep = '[SEVENTH_STEP] progressAxis',
  resetProgressAxis = '[RESET_FORMS] progressAxis',
  requestCurrentUser = '[REQUEST_USER] Request current user',
  logOutCurrentUser = '[LOGOUT_USER] Reset current user'

}

export class ChangeSwitchOffAction implements Action {
  readonly type = changeActionsType.switchOff;
}

export class ChangeTurnOnAction implements Action {
  readonly type = changeActionsType.turnOn;
}

export class LeadToSecondStep implements Action {
  readonly type = changeActionsType.secondStep;
}

export class LeadToThirdStep implements Action {
  readonly type = changeActionsType.thirdStep;
}

export class LeadToFourthStep implements Action {
  readonly type = changeActionsType.fourthStep;
}

export class LeadToFifthStep implements Action {
  readonly type = changeActionsType.fifthStep;
}

export class LeadToSixStep implements Action {
  readonly type = changeActionsType.sixthStep;
}

export class LeadToSeventhStep implements Action {
  readonly type = changeActionsType.seventhStep;
}

export class LeadToInitialStep implements Action {
  readonly type = changeActionsType.resetProgressAxis;
}

export class RequestCurrentUser implements Action {
  readonly type = changeActionsType.requestCurrentUser;
  
  constructor(public payload: {
    currentUser: UserAccountSettings
  }){}
}

export class LogOutCurrentUser implements Action {
  readonly type = changeActionsType.logOutCurrentUser
}

export type ChangeActions =
  | ChangeSwitchOffAction
  | ChangeTurnOnAction
  | LeadToSecondStep
  | LeadToThirdStep
  | LeadToFourthStep
  | LeadToFifthStep
  | LeadToSixStep
  | LeadToSeventhStep
  | LeadToInitialStep
  | RequestCurrentUser
  | LogOutCurrentUser

