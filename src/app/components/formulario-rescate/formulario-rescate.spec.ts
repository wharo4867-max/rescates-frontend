import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormularioRescate } from './formulario-rescate';

describe('FormularioRescate', () => {
  let component: FormularioRescate;
  let fixture: ComponentFixture<FormularioRescate>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormularioRescate],
    }).compileComponents();

    fixture = TestBed.createComponent(FormularioRescate);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
