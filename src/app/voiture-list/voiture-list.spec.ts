import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VoitureList } from './voiture-list';

describe('VoitureList', () => {
  let component: VoitureList;
  let fixture: ComponentFixture<VoitureList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VoitureList]
    })
    .compileComponents();

    fixture = TestBed.createComponent(VoitureList);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
