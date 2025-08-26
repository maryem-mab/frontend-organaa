import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreeEntreprises } from './cree-entreprises';

describe('CreeEntreprises', () => {
  let component: CreeEntreprises;
  let fixture: ComponentFixture<CreeEntreprises>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CreeEntreprises]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CreeEntreprises);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
