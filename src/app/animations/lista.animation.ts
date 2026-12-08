import { trigger, transition, query, style, stagger, animate } from '@angular/animations';

export const listaAnimacion = trigger('listaAnimacion', [
  transition('* => *', [
    query(
      ':enter',
      [
        style({ opacity: 0, transform: 'translateY(20px)' }),
        stagger(80, [
          animate('300ms ease-out', style({ opacity: 1, transform: 'translateY(0)' })),
        ]),
      ],
      { optional: true }
    ),
  ]),
]);

export const tarjetaSalidaAnimacion = trigger('tarjetaSalida', [
  transition(':leave', [
    animate(
      '250ms ease-in',
      style({ opacity: 0, transform: 'scale(0.8)' })
    ),
  ]),
]);