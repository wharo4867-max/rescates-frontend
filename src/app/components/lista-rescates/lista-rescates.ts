
import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink, Router } from '@angular/router';
import { RescateService, Rescate } from '../../services/rescate';

@Component({
  selector: 'app-lista-rescates',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './lista-rescates.html',
  styleUrl: './lista-rescates.css',
})
export class ListaRescates implements OnInit {
  private servicio = inject(RescateService);
  private router = inject(Router);
  private detector = inject(ChangeDetectorRef);

  rescates: Rescate[] = [];
  cargando = true;
  error = '';

  ngOnInit(): void {
    this.cargarRescates();
  }

  cargarRescates(): void {
    this.cargando = true;
    this.error = '';

    this.servicio.listar().subscribe({
      next: (datos) => {
        this.rescates = datos;
        this.cargando = false;
        this.detector.detectChanges();
      },
      error: () => {
        this.error = 'No se pudo cargar la lista de rescates.';
        this.cargando = false;
        this.detector.detectChanges();
      }
    });
  }

  editar(rescate: Rescate): void {
    if (rescate.id) {
      this.router.navigate(['/registrar-rescate'], {
        queryParams: { id: rescate.id }
      });
    }
  }

  cambiarEstado(rescate: Rescate, estado: string): void {
    if (!rescate.id) return;

    const actualizado = { ...rescate, estado };

    this.servicio.actualizar(rescate.id, actualizado).subscribe({
      next: () => this.cargarRescates(),
      error: () => {
        this.error = 'No se pudo actualizar el estado.';
        this.detector.detectChanges();
      }
    });
  }

  eliminar(rescate: Rescate): void {
    if (!rescate.id) return;

    if (confirm('¿Está seguro de eliminar este caso de rescate?')) {
      this.servicio.eliminar(rescate.id).subscribe({
        next: () => this.cargarRescates(),
        error: () => {
          this.error = 'No se pudo eliminar el rescate.';
          this.detector.detectChanges();
        }
      });
    }
  }
}
