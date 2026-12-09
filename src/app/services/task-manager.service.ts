import { Injectable } from '@angular/core';

export type PrioridadTarea = 'Alta' | 'Media' | 'Baja';

export type TipoFiltro = 'Todas' | 'Pendientes' | 'Completadas';

export interface Tarea {
  id: number;
  titulo: string;
  prioridad: PrioridadTarea;
  completada: boolean;
}

@Injectable({
  providedIn: 'root',
})
export class TaskManagerService {
  private tareas: Tarea[] = [
    { id: 1, titulo: 'Aprender la sintaxis de ES6', prioridad: 'Alta', completada: true },
    { id: 2, titulo: 'Dominar la asincronía y Fetch', prioridad: 'Media', completada: false },
    { id: 3, titulo: 'Migrar el proyecto a Angular', prioridad: 'Baja', completada: false },
  ];
  private filtroActual: TipoFiltro = 'Todas';
}
