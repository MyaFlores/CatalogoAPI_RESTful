import { CanDeactivateFn } from '@angular/router';
import { AdminComponent } from '../pages/admin/admin';

export const cambiosGuard: CanDeactivateFn<AdminComponent> = (comp) => {
  if (comp?.hayCambios) {
    return confirm('¿Deseas salir sin guardar los cambios?');
  }
  return true;
};