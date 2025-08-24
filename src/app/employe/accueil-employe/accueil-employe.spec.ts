import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AccueilEmploye } from './accueil-employe';

describe('AccueilEmploye', () => {
  let component: AccueilEmploye;
  let fixture: ComponentFixture<AccueilEmploye>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AccueilEmploye]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AccueilEmploye);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
