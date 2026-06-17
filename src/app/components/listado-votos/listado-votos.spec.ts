import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListadoVotos } from './listado-votos';

describe('ListadoVotos', () => {
  let component: ListadoVotos;
  let fixture: ComponentFixture<ListadoVotos>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ListadoVotos],
    }).compileComponents();

    fixture = TestBed.createComponent(ListadoVotos);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
