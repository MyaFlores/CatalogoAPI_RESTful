import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { of } from 'rxjs';
import { DetalleComponent } from './detalle';
import { ApiService } from '../../services/api';

describe('DetalleComponent', () => {
  let component: DetalleComponent;
  let fixture: ComponentFixture<DetalleComponent>;

  const apiMock = {
    getById: () =>
      of({
        id: 1,
        name: 'Rick Sanchez',
        status: 'Alive',
        species: 'Human',
        image: 'https://rickandmortyapi.com/api/character/avatar/1.jpeg',
      }),
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DetalleComponent],
      providers: [provideRouter([]), { provide: ApiService, useValue: apiMock }],
    }).compileComponents();

    fixture = TestBed.createComponent(DetalleComponent);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('id', '1');
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
    expect(component.personaje()?.name).toBe('Rick Sanchez');
  });
});