import { Action } from '@ngrx/store';

export enum changeActionsType {
  switchOff = '[CHANGE] switchOff',
  turnOn = '[CHANGE] turnOn',
}

export class ChangeSwitchOffAction implements Action {
  readonly type = changeActionsType.switchOff;
}

export class ChangeTurnOnAction implements Action {
  readonly type = changeActionsType.turnOn;
}

export type ChangeActions = ChangeSwitchOffAction | ChangeTurnOnAction;
