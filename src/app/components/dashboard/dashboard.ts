
import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RescateService, Rescate } from '../../services/rescate';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard implements OnInit {
  private rescateService = inject(RescateService);
  private detector = inject(ChangeDetectorRef);

  rescates: Rescate[] = [];
  cargando = true;
  error = '';

  get totalRescates(): number {
    return this.rescates.length;
  }

  get rescatados(): number {
    return this.rescates.filter(r => r.estado === 'Rescatado').length;
  }

  get enTratamiento(): number {
    return this.rescates.filter(r => r.estado === 'En Tratamiento').length;
  }

  get enAdopcion(): number {
    return this.rescates.filter(r => r.estado === 'En Adopción').length;
  }

  ngOnInit(): void {
    this.rescateService.listar().subscribe({
      next: (datos) => {
        this.rescates = datos;
        this.cargando = false;
        this.detector.detectChanges();
      },
      error: () => {
        this.error = 'No se pudo conectar con el servidor de rescates.';
        this.cargando = false;
        this.detector.detectChanges();
      }
    });
  }
}
