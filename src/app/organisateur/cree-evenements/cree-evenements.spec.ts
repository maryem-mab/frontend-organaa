import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreeEvenements } from './cree-evenements';

describe('CreeEvenements', () => {
  let component: CreeEvenements;
  let fixture: ComponentFixture<CreeEvenements>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CreeEvenements]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CreeEvenements);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
