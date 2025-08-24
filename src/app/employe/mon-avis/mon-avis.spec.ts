import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MonAvis } from './mon-avis';

describe('MonAvis', () => {
  let component: MonAvis;
  let fixture: ComponentFixture<MonAvis>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [MonAvis]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MonAvis);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
