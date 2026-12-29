
import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { RescateService, Rescate } from '../../services/rescate';

@Component({
  selector: 'app-formulario-rescate',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './formulario-rescate.html',
  styleUrl: './formulario-rescate.css',
})
export class FormularioRescate implements OnInit {
  private servicio = inject(RescateService);
  private ruta = inject(ActivatedRoute);
  private router = inject(Router);
  private detector = inject(ChangeDetectorRef);

  id = '';
  guardando = false;
  error = '';
  mensaje = '';

  rescate: Rescate = {
    titulo: '',
    descripcion: '',
    categoria: 'Perro',
    urgencia: 'Media',
    estado: 'Rescatado'
  };

  ngOnInit(): void {
    this.id = this.ruta.snapshot.queryParamMap.get('id') || '';

    if (this.id) {
      this.servicio.obtener(this.id).subscribe({
        next: (datos) => {
          this.rescate = datos;
          this.detector.detectChanges();
        },
        error: () => {
          this.error = 'No se pudo cargar el rescate.';
          this.detector.detectChanges();
        }
      });
    }
  }

  guardar(): void {
    this.error = '';
    this.mensaje = '';
    this.guardando = true;

    const solicitud = this.id
      ? this.servicio.actualizar(this.id, this.rescate)
      : this.servicio.crear(this.rescate);

    solicitud.subscribe({
      next: () => {
        this.guardando = false;
        this.mensaje = this.id
          ? 'Rescate actualizado correctamente.'
          : 'Rescate registrado correctamente.';
        this.router.navigate(['/lista-rescates']);
      },
      error: () => {
        this.guardando = false;
        this.error = 'No se pudo guardar el rescate. Verifique la conexión con el servidor.';
        this.detector.detectChanges();
      }
    });
  }
}
