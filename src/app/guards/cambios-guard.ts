import { CanDeactivateFn } from '@angular/router';

export const cambiosGuard: CanDeactivateFn<unknown> = (
  component,
  currentRoute,
  currentState,
  nextState,
) => {
  return true;
};
