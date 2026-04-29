import { CanDeactivateFn } from '@angular/router';

/**
 * Interfaz que deben implementar los componentes que quieren
 * usar el guard de desactivación.
 */
export interface CanDeactivateComponent {
  canDeactivate(): boolean;
}

export const canDeactivateGuard: CanDeactivateFn<CanDeactivateComponent> = (
  component
) => {
  if (component.canDeactivate && !component.canDeactivate()) {
    return confirm(
      '¿Estás seguro de que deseas salir? Los cambios no guardados se perderán.'
    );
  }
  return true;
};
