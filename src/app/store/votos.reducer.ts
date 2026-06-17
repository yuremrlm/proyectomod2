import { createReducer, on } from '@ngrx/store';
import { agregarItem, borrarItem, votoFavor, votoNegativo } from './votos.actions';

export interface ItemVoto {
  id: number;
  nombre: string;
  votos: number;
}

export const estadoInicial: ItemVoto[] = [
  { id: 1, nombre: 'Angular', votos: 0 },
  { id: 2, nombre: 'Redux', votos: 0 }
];

export const votosReducer = createReducer(
  estadoInicial,

  on(agregarItem, (state, { nombre }) => [
    ...state,
    {
      id: Date.now(),
      nombre,
      votos: 0
    }
  ]),

  on(borrarItem, (state, { id }) =>
    state.filter(item => item.id !== id)
  ),

  on(votoFavor, (state, { id }) =>
    state.map(item =>
      item.id === id ? { ...item, votos: item.votos + 1 } : item
    )
  ),

  on(votoNegativo, (state, { id }) =>
    state.map(item =>
      item.id === id ? { ...item, votos: item.votos - 1 } : item
    )
  )
);