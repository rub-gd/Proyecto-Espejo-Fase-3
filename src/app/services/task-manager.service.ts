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

  public getTareas(): ReadonlyArray<Tarea> {
    let tareasFiltradas: Tarea[] = this.tareas;

    if (this.filtroActual === 'Pendientes') {
      tareasFiltradas = this.tareas.filter((tarea) => {
        return !tarea.completada;
      });
    }

    if (this.filtroActual === 'Completadas') {
      tareasFiltradas = this.tareas.filter((tarea) => {
        return tarea.completada;
      });
    }

    return tareasFiltradas;
  }

  public agregarTarea(titulo: string, prioridad: PrioridadTarea): boolean {
    const tituloLimpio = titulo.trim();

    // No se añade la tarea si el título está vacío.
    if (tituloLimpio === '') {
      return false;
    }

    const nuevaTarea: Tarea = {
      id: Date.now(),
      titulo: tituloLimpio,
      prioridad,
      completada: false,
    };

    this.tareas = [...this.tareas, nuevaTarea];
    return true;
  }

  public cambiarEstado(id: number): boolean {
    const tareaEncontrada = this.tareas.find((tarea) => tarea.id === id);

    if (tareaEncontrada === undefined) {
      return false;
    }

    this.tareas = this.tareas.map((tarea) => {
      if (tarea.id === id) {
        return { ...tarea, completada: !tarea.completada };
      }

      return tarea;
    });

    return true;
  }

  public cambiarFiltro(filtro: TipoFiltro): void {
    this.filtroActual = filtro;
  }
}
