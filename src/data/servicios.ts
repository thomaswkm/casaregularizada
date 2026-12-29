type Servicio = {
  id: string;
  nombre: string;
  precio: string;
};

type Tarifa = Servicio & {
  etiqueta: string;
  pagos?: { inicio: string; ingreso: string; recepcion: string };
};

export const asesoria = {
  id: 'asesoria-online', nombre: 'Asesoría online', precio: '$60.000',
};

export const grupos: {
  titulo: string;
  imagen: string;
  descripcion: string;
  tarifas: Tarifa[];
}[] = [
  {
    titulo: 'Ley del Mono',
    imagen: 'vivienda',
    descripcion: 'Regularización simplificada, sujeta a los requisitos de la Ley 20.898.',
    tarifas: [
      {
        id: 'ley-mono-120', nombre: 'Ley del Mono · Hasta 120 m²', etiqueta: 'Hasta 120 m²',
        precio: '$1.050.000', pagos: { inicio: '$400.000', ingreso: '$400.000', recepcion: '$250.000' },
      },
      {
        id: 'ley-mono-180', nombre: 'Ley del Mono · Hasta 180 m²', etiqueta: 'Hasta 180 m²',
        precio: '$1.250.000', pagos: { inicio: '$500.000', ingreso: '$500.000', recepcion: '$250.000' },
      },
    ],
  },
  {
    titulo: 'Ampliaciones',
    imagen: 'wood',
    descripcion: 'Permiso y recepción municipal según la superficie que agregaste a tu casa.',
    tarifas: [
      {
        id: 'obra-menor-100', nombre: 'Obra menor · Hasta 100 m²', etiqueta: 'Obra menor · Hasta 100 m²',
        precio: '$1.260.000', pagos: { inicio: '$480.000', ingreso: '$480.000', recepcion: '$300.000' },
      },
      {
        id: 'ampliacion-mayor', nombre: 'Ampliación · Más de 100 m²', etiqueta: 'Más de 100 m²',
        precio: '$1.500.000', pagos: { inicio: '$600.000', ingreso: '$600.000', recepcion: '$300.000' },
      },
    ],
  },
  {
    titulo: 'Planos de vivienda',
    imagen: 'plans',
    descripcion: 'Medimos tu propiedad y preparamos los planos digitales de tu vivienda.',
    tarifas: [
      { id: 'planos-100', nombre: 'Planos · Hasta 100 m²', etiqueta: 'Hasta 100 m²', precio: '$100.000' },
      { id: 'planos-200', nombre: 'Planos · 101 a 200 m²', etiqueta: '101 a 200 m²', precio: '$200.000' },
      { id: 'planos-300', nombre: 'Planos · 201 a 300 m²', etiqueta: '201 a 300 m²', precio: '$300.000' },
    ],
  },
];

export const visita = {
  id: 'visita-terreno', nombre: 'Visita en terreno', precio: '$95.000',
};

export const planes = [
  {
    id: 'plan-express', nombre: 'Plan express', precio: '10 UF', dias: 10, imagen: 'ventanal',
    descripcion: 'Reunión inicial, planta de arquitectura, propuesta de materiales y 4 imágenes 3D.',
  },
  {
    id: 'plan-integral', nombre: 'Plan integral', precio: '20 UF', dias: 20, imagen: 'cocina',
    descripcion: 'Todo lo del Plan express, más una reunión de avance y un recorrido en video 3D.',
  },
  {
    id: 'plan-premium', nombre: 'Plan premium', precio: '30 UF', dias: 30, imagen: 'escalera',
    descripcion: 'Planta, materiales, video 3D, 10 imágenes, elevaciones y 2 cortes. Reunión inicial y 2 revisiones.',
  },
];

export const servicios: Servicio[] = [
  { ...asesoria, nombre: `${asesoria.nombre} · 1 hora` },
  ...grupos.flatMap(grupo => grupo.tarifas),
  { ...visita, nombre: `${visita.nombre} · 1 hora` },
  ...planes.map(plan => ({ ...plan, nombre: `${plan.nombre} · ${plan.dias} días` })),
];
