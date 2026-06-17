import { createAction, props } from '@ngrx/store';

export const agregarItem = createAction(
  '[Votos] Agregar Item',
  props<{ nombre: string }>()
);

export const borrarItem = createAction(
  '[Votos] Borrar Item',
  props<{ id: number }>()
);

export const votoFavor = createAction(
  '[Votos] Voto Favor',
  props<{ id: number }>()
);

export const votoNegativo = createAction(
  '[Votos] Voto Negativo',
  props<{ id: number }>()
);