import { Action } from '@ngrx/store';

export enum changeActionsType {
  switchOff = '[CHANGE] switchOff',
  turnOn = '[CHANGE] turnOn',
  secondStep = '[SECOND_STEP] progressAxis',
  thirdStep = '[THIRD_STEP] progressAxis',
  fourthStep = '[FOURTH_STEP] progressAxis',
  fifthStep = '[FIFTH_STEP] progressAxis',
  sixthdStep = '[SIXTH_STEP] progressAxis',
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
  readonly type = changeActionsType.sixthdStep;
}

export type ChangeActions =
  | ChangeSwitchOffAction
  | ChangeTurnOnAction
  | LeadToSecondStep
  | LeadToThirdStep
  | LeadToFourthStep
  | LeadToFifthStep
  | LeadToSixStep;
