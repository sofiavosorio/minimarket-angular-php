import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NoEncontro } from './no-encontro';

describe('NoEncontro', () => {
  let component: NoEncontro;
  let fixture: ComponentFixture<NoEncontro>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NoEncontro]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NoEncontro);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
