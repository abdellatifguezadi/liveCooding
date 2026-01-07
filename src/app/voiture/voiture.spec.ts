import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Voiture } from './voiture';

describe('Voiture', () => {
  let component: Voiture;
  let fixture: ComponentFixture<Voiture>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Voiture]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Voiture);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
