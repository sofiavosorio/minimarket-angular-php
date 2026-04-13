import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InsertarPedido } from './insertar-pedido';

describe('InsertarPedido', () => {
  let component: InsertarPedido;
  let fixture: ComponentFixture<InsertarPedido>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InsertarPedido]
    })
    .compileComponents();

    fixture = TestBed.createComponent(InsertarPedido);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
