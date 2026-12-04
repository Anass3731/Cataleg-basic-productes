import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Producte } from './producte';

describe('Producte', () => {
  let component: Producte;
  let fixture: ComponentFixture<Producte>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Producte],
    }).compileComponents();

    fixture = TestBed.createComponent(Producte);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
