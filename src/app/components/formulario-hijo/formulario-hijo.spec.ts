import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormularioHijo } from './formulario-hijo';

describe('FormularioHijo', () => {
  let component: FormularioHijo;
  let fixture: ComponentFixture<FormularioHijo>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [FormularioHijo],
    }).compileComponents();

    fixture = TestBed.createComponent(FormularioHijo);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
