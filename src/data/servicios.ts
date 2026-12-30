export type Etapa = {
  titulo: string;
  precio: string;
  descripcion: string;
};

export type DetalleServicio = {
  categoria: string;
  seccion: 'servicios' | 'visita' | 'proyectos';
  imagen: string;
  imagenAlt: string;
  resumen: string;
  descripcion: string[];
  plazo?: string;
  notaPrecio: string;
  etapas?: Etapa[];
  incluye: string[];
  consideraciones: string[];
};

export type Servicio = {
  id: string;
  nombre: string;
  precio: string;
  detalle: DetalleServicio;
};

type Tarifa = Servicio & {
  etiqueta: string;
  pagos?: { inicio: string; ingreso: string; recepcion: string };
};

export type Plan = Servicio & {
  dias: number;
  imagen: string;
  descripcion: string;
};

function etapasRegularizacion(
  inicio: string,
  ingreso: string,
  recepcion: string,
  alcance: string,
): Etapa[] {
  return [
    {
      titulo: 'Etapa 1 · Inicio',
      precio: inicio,
      descripcion: `Coordinamos la visita técnica para medir tu vivienda, realizamos el levantamiento, elaboramos los planos de arquitectura y preparamos la carpeta completa de ${alcance} lista para el municipio.`,
    },
    {
      titulo: 'Etapa 2 · Ingreso',
      precio: ingreso,
      descripcion: 'Se paga con la carpeta terminada, antes de ingresar el expediente a la Dirección de Obras Municipales (DOM). Si el municipio emite observaciones técnicas, las corregimos y reingresamos cuantas veces sea necesario sin honorarios adicionales.',
    },
    {
      titulo: 'Etapa 3 · Recepción definitiva',
      precio: recepcion,
      descripcion: 'Se paga únicamente cuando la Dirección de Obras Municipales emite el certificado de recepción definitiva y tu propiedad queda completamente en regla.',
    },
  ];
}

function detallePlanos(rango: string, imagenAlt: string): DetalleServicio {
  return {
    categoria: 'Planos de vivienda',
    seccion: 'servicios',
    imagen: 'plans',
    imagenAlt,
    resumen: `Levantamiento en terreno y entrega digital en PDF y DWG para propiedades de ${rango}.`,
    descripcion: [
      `Visitamos tu propiedad para medir cada recinto y dibujar la planimetría actualizada de una vivienda de ${rango}, con precisión técnica y formato ordenado.`,
      'Este servicio está pensado para contar con planos confiables si deseas cotizar una remodelación, respaldar una tasación, tramitar una patente o iniciar una regularización con el arquitecto que prefieras.',
    ],
    plazo: `Superficie: ${rango} · Entrega en PDF y DWG`,
    notaPrecio: 'Valor referencial en pesos chilenos para Temuco. Otras comunas se coordinan previamente.',
    incluye: [
      'Visita de medición y levantamiento arquitectónico en terreno.',
      'Plano de emplazamiento y plantas de arquitectura acotadas.',
      'Cortes arquitectónicos y elevaciones.',
      'Cuadro de superficies construidas.',
      'Registro fotográfico ordenado de los recintos.',
      'Entrega digital en formato PDF listo para imprimir y archivo editable DWG (AutoCAD).',
    ],
    consideraciones: [
      'El servicio entrega la planimetría digital de la propiedad; no incluye patrocinio profesional ni tramitación municipal.',
      'El valor final se confirma según la superficie total medida y la ubicación del inmueble.',
      'Para propiedades fuera de Temuco se coordina el costo de traslado antes de agendar la visita.',
    ],
  };
}

export const asesoria: Servicio = {
  id: 'asesoria-online',
  nombre: 'Asesoría online',
  precio: '$60.000',
  detalle: {
    categoria: 'Asesoría profesional',
    seccion: 'servicios',
    imagen: 'modern',
    imagenAlt: 'Sala de estar luminosa de una vivienda regularizada',
    resumen: 'Videollamada de 1 hora con un arquitecto para evaluar tu caso y definir cómo regularizar tu casa.',
    descripcion: [
      'Si ampliaste tu vivienda sin permiso, recibiste una citación o no sabes si puedes acogerte a la Ley del Mono, en esta sesión revisamos tu situación en detalle antes de comprometer un trámite completo.',
      'Analizamos los antecedentes, fotos o planos que tengas disponibles y te explicamos con claridad la normativa aplicable, los documentos que debes reunir y una estimación realista de plazos y costos.',
    ],
    plazo: '1 hora · Videollamada',
    notaPrecio: 'Valor referencial en pesos chilenos. Disponible para propiedades en Temuco y todo Chile.',
    incluye: [
      'Reunión online personalizada de 1 hora con un arquitecto especialista en regularizaciones.',
      'Revisión preliminar de antecedentes, escrituras, certificados, fotos o planos existentes.',
      'Orientación sobre la vía de regularización aplicable (Ley del Mono, obra menor o ampliación).',
      'Listado de documentos y trámites previos necesarios ante la Dirección de Obras Municipales.',
      'Estimación referencial de etapas, plazos y presupuesto del proceso.',
    ],
    consideraciones: [
      'No incluye visita a terreno, mediciones ni elaboración de planos.',
      'Para aprovechar mejor la hora, conviene tener a mano dirección, superficie aproximada, año de construcción y fotos de la propiedad.',
      'La evaluación definitiva de factibilidad puede requerir revisión de antecedentes municipales o visita presencial.',
    ],
  },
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
        id: 'ley-mono-120',
        nombre: 'Ley del Mono · Hasta 120 m²',
        etiqueta: 'Hasta 120 m²',
        precio: '$1.050.000',
        pagos: { inicio: '$400.000', ingreso: '$400.000', recepcion: '$250.000' },
        detalle: {
          categoria: 'Ley del Mono',
          seccion: 'servicios',
          imagen: 'vivienda',
          imagenAlt: 'Vivienda residencial regularizada bajo la Ley del Mono',
          resumen: 'Regularización simplificada de permiso y recepción definitiva para viviendas de hasta 120 m² bajo la Ley 20.898.',
          descripcion: [
            'Gestionamos el procedimiento simplificado de la Ley 20.898 (conocida como Ley del Mono) para regularizar viviendas o ampliaciones de hasta 120 m² ante la Dirección de Obras Municipales (DOM), obteniendo permiso y recepción definitiva en un solo expediente.',
            'El servicio se paga en 3 etapas claras ligadas al avance real del trámite y contempla acompañamiento continuo desde el levantamiento en terreno hasta la entrega del certificado municipal.',
          ],
          plazo: 'Hasta 120 m² · Pago en 3 etapas',
          notaPrecio: 'Valor total referencial de honorarios en pesos chilenos. Derechos municipales se pagan aparte.',
          etapas: etapasRegularizacion('$400.000', '$400.000', '$250.000', 'regularización por Ley del Mono'),
          incluye: [
            'Visita técnica en terreno y levantamiento completo de la vivienda.',
            'Elaboración de planos de arquitectura, especificaciones técnicas y formularios municipales.',
            'Armado del expediente y patrocinio profesional de arquitectura.',
            'Ingreso ante la Dirección de Obras Municipales y seguimiento continuo.',
            'Corrección de observaciones emitidas por la DOM y reingresos sin costo adicional de honorarios.',
            'Gestión hasta la obtención del certificado de recepción definitiva.',
          ],
          consideraciones: [
            'Sujeto al cumplimiento de los requisitos vigentes de la Ley 20.898 (antigüedad de la construcción previa al 4 de febrero de 2016, tramos de superficie y avalúo fiscal, habitabilidad, seguridad y estabilidad).',
            'La propiedad no debe ubicarse en áreas de riesgo o protección, terrenos de utilidad pública ni mantener litigios pendientes por normas urbanísticas.',
            'Los derechos municipales, certificados externos (como CIP) y regularizaciones de especialidades (eléctrica o gas, si aplica) se cotizan o pagan por separado.',
            'Los plazos de aprobación dependen de la revisión de cada Dirección de Obras Municipales.',
          ],
        },
      },
      {
        id: 'ley-mono-180',
        nombre: 'Ley del Mono · Hasta 180 m²',
        etiqueta: 'Hasta 180 m²',
        precio: '$1.250.000',
        pagos: { inicio: '$500.000', ingreso: '$500.000', recepcion: '$250.000' },
        detalle: {
          categoria: 'Ley del Mono',
          seccion: 'servicios',
          imagen: 'house',
          imagenAlt: 'Casa ampliada con terraza rodeada de vegetación',
          resumen: 'Regularización simplificada para viviendas o ampliaciones de mayor superficie, hasta 180 m², según requisitos de la Ley 20.898.',
          descripcion: [
            'Orientado a viviendas de mayor superficie (hasta 180 m²) que califican para el procedimiento simplificado de regularización municipal, integrando levantamiento, planimetría y tramitación completa ante la DOM.',
            'Trabajamos con un esquema transparente de 3 pagos por hito cumplido para que tengas control de cada fase del proceso hasta obtener tu recepción definitiva.',
          ],
          plazo: 'Hasta 180 m² · Pago en 3 etapas',
          notaPrecio: 'Valor total referencial de honorarios en pesos chilenos. Derechos municipales se pagan aparte.',
          etapas: etapasRegularizacion('$500.000', '$500.000', '$250.000', 'regularización por Ley del Mono'),
          incluye: [
            'Visita técnica presencial para medición y levantamiento detallado de todos los recintos.',
            'Confección de planos de arquitectura, cuadro de superficies y formularios DOM.',
            'Preparación de carpeta técnica completa y patrocinio profesional.',
            'Ingreso del expediente ante la Dirección de Obras Municipales.',
            'Respuesta y corrección de observaciones municipales sin recargos adicionales de honorarios.',
            'Acompañamiento hasta la emisión del certificado de recepción definitiva.',
          ],
          consideraciones: [
            'Aplicabilidad sujeta a la verificación previa de los requisitos y tramos vigentes de la Ley 20.898 y normativa urbanística comunal.',
            'La vivienda debe cumplir condiciones de habitabilidad, seguridad y no emplazarse en zonas de riesgo, protección ni utilidad pública.',
            'No incluye derechos municipales, certificados externos ni proyectos de especialidades si fuesen requeridos.',
            'Valor referencial confirmado tras revisar ubicación, antecedentes disponibles y superficie real.',
          ],
        },
      },
    ],
  },
  {
    titulo: 'Ampliaciones',
    imagen: 'wood',
    descripcion: 'Permiso y recepción municipal según la superficie que agregaste a tu casa.',
    tarifas: [
      {
        id: 'obra-menor-100',
        nombre: 'Obra menor · Hasta 100 m²',
        etiqueta: 'Obra menor · Hasta 100 m²',
        precio: '$1.260.000',
        pagos: { inicio: '$480.000', ingreso: '$480.000', recepcion: '$300.000' },
        detalle: {
          categoria: 'Ampliaciones',
          seccion: 'servicios',
          imagen: 'wood',
          imagenAlt: 'Fachada de vivienda de dos pisos con ampliación regularizada',
          resumen: 'Permiso y recepción municipal por vía de obra menor para ampliaciones de hasta 100 m².',
          descripcion: [
            'Cuando tu ampliación no cumple los requisitos de la Ley del Mono o corresponde tramitar por la vía regular de la Ordenanza General de Urbanismo y Construcciones (OGUC), gestionamos el permiso de obra menor y su recepción definitiva ante la DOM.',
            'Dividimos los honorarios en 3 etapas concretas: levantamiento y carpeta, ingreso municipal con corrección de observaciones incluida, y cierre contra entrega de la recepción definitiva.',
          ],
          plazo: 'Ampliación hasta 100 m² · Pago en 3 etapas',
          notaPrecio: 'Valor total referencial de honorarios en pesos chilenos. Derechos municipales se pagan aparte.',
          etapas: etapasRegularizacion('$480.000', '$480.000', '$300.000', 'obra menor'),
          incluye: [
            'Visita en terreno para medición de la vivienda existente y de la ampliación.',
            'Desarrollo de planos de arquitectura, especificaciones técnicas y formularios de obra menor.',
            'Preparación integral de la carpeta municipal y patrocinio de arquitecto.',
            'Ingreso del expediente en la Dirección de Obras Municipales.',
            'Subsanación de observaciones municipales y reingresos necesarios sin cobro extra de honorarios.',
            'Tramitación hasta la obtención de la recepción definitiva municipal.',
          ],
          consideraciones: [
            'La ampliación debe cumplir las normas urbanísticas del Plan Regulador comunal y de la OGUC (rasantes, adosamientos, distanciamientos, constructibilidad y ocupación de suelo).',
            'Los derechos municipales se calculan según el presupuesto oficial de obra y se pagan directamente en la municipalidad.',
            'Si la DOM exige certificados de instalaciones (agua, alcantarillado, electricidad o gas) o cálculo estructural, se cotizan por separado.',
          ],
        },
      },
      {
        id: 'ampliacion-mayor',
        nombre: 'Ampliación · Más de 100 m²',
        etiqueta: 'Más de 100 m²',
        precio: '$1.500.000',
        pagos: { inicio: '$600.000', ingreso: '$600.000', recepcion: '$300.000' },
        detalle: {
          categoria: 'Ampliaciones',
          seccion: 'servicios',
          imagen: 'modern',
          imagenAlt: 'Vivienda con ampliación mayor a 100 metros cuadrados y grandes ventanales',
          resumen: 'Permiso de edificación y recepción municipal para ampliaciones mayores a 100 m².',
          descripcion: [
            'Servicio completo de arquitectura y tramitación municipal para regularizar o tramitar ampliaciones superiores a 100 m² que requieren expediente de permiso de edificación y recepción definitiva.',
            'Te acompañamos desde el levantamiento en terreno hasta el certificado final de la DOM, con pagos escalonados en 3 etapas asociadas a cada hito del proceso.',
          ],
          plazo: 'Ampliación mayor a 100 m² · Pago en 3 etapas',
          notaPrecio: 'Valor total referencial de honorarios en pesos chilenos. Derechos municipales se pagan aparte.',
          etapas: etapasRegularizacion('$600.000', '$600.000', '$300.000', 'permiso de ampliación'),
          incluye: [
            'Visita en terreno y levantamiento arquitectónico de toda la propiedad.',
            'Elaboración de planimetría completa de arquitectura, cuadros de superficies y especificaciones técnicas.',
            'Armado del expediente de permiso de edificación y patrocinio profesional.',
            'Ingreso formal ante la Dirección de Obras Municipales.',
            'Corrección de observaciones técnicas y reingresos ante la DOM sin honorarios adicionales.',
            'Gestión final hasta obtener la recepción definitiva de la obra.',
          ],
          consideraciones: [
            'Sujeto al cumplimiento de las normas urbanísticas del Plan Regulador y de la OGUC.',
            'Los derechos municipales y certificados externos no están incluidos en los honorarios profesionales.',
            'Proyectos de especialidades requeridos por superficie o complejidad (cálculo estructural, instalaciones sanitarias, eléctricas o de gas) se evalúan y cotizan aparte.',
          ],
        },
      },
    ],
  },
  {
    titulo: 'Planos de vivienda',
    imagen: 'plans',
    descripcion: 'Medimos tu propiedad y preparamos los planos digitales de tu vivienda.',
    tarifas: [
      {
        id: 'planos-100',
        nombre: 'Planos · Hasta 100 m²',
        etiqueta: 'Hasta 100 m²',
        precio: '$100.000',
        detalle: detallePlanos('hasta 100 m²', 'Planos de arquitectura para vivienda de hasta 100 metros cuadrados'),
      },
      {
        id: 'planos-200',
        nombre: 'Planos · 101 a 200 m²',
        etiqueta: '101 a 200 m²',
        precio: '$200.000',
        detalle: detallePlanos('101 a 200 m²', 'Planos digitales de arquitectura para vivienda entre 101 y 200 metros cuadrados'),
      },
      {
        id: 'planos-300',
        nombre: 'Planos · 201 a 300 m²',
        etiqueta: '201 a 300 m²',
        precio: '$300.000',
        detalle: detallePlanos('201 a 300 m²', 'Levantamiento y planimetría digital para vivienda entre 201 y 300 metros cuadrados'),
      },
    ],
  },
];

export const visita: Servicio = {
  id: 'visita-terreno',
  nombre: 'Visita en terreno',
  precio: '$95.000',
  detalle: {
    categoria: 'Diagnóstico presencial',
    seccion: 'visita',
    imagen: 'interior',
    imagenAlt: 'Interior de una vivienda con luz natural durante evaluación arquitectónica',
    resumen: 'Inspección presencial de 1 hora en tu propiedad para diagnosticar si puedes regularizar y definir la ruta exacta.',
    descripcion: [
      'Visitamos tu casa en Temuco para revisar en persona lo construido y compararlo con los permisos, planos o antecedentes municipales disponibles.',
      'Al terminar la visita sabrás exactamente qué categoría de trámite corresponde, qué documentos faltan y cuánto cuesta regularizar tu vivienda, respaldado por un acta enviada a tu correo.',
    ],
    plazo: '1 hora · Presencial en Temuco',
    notaPrecio: 'Valor referencial en pesos chilenos para Temuco. Otras comunas de La Araucanía se coordinan previamente.',
    incluye: [
      'Visita presencial de 1 hora en la propiedad para inspeccionar construcciones y ampliaciones.',
      'Revisión comparativa frente a antecedentes municipales, permisos o planos previos.',
      'Definición del tipo de trámite aplicable (Ley del Mono, obra menor o permiso de ampliación).',
      'Explicación clara de los pasos necesarios para obtener la recepción definitiva.',
      'Estimación referencial de honorarios, plazos y documentación requerida.',
      'Envío posterior por correo de un acta de visita con el diagnóstico y recomendaciones.',
    ],
    consideraciones: [
      'Si decides contratar la regularización con Casa Regularizada, el valor de la visita puede abonarse al presupuesto final según condiciones acordadas.',
      'No incluye levantamiento completo de planos ni ingreso municipal (corresponden a las etapas de contratación del trámite).',
      'Para visitas fuera del radio urbano de Temuco, el traslado se coordina y confirma antes de agendar.',
    ],
  },
};

export const planes: Plan[] = [
  {
    id: 'plan-express',
    nombre: 'Plan express',
    precio: '10 UF',
    dias: 10,
    imagen: 'ventanal',
    descripcion: 'Reunión inicial, planta de arquitectura, propuesta de materiales y 4 imágenes 3D.',
    detalle: {
      categoria: 'Anteproyectos de arquitectura',
      seccion: 'proyectos',
      imagen: 'ventanal',
      imagenAlt: 'Espacio interior con ventanal de anteproyecto arquitectónico express',
      resumen: 'Anteproyecto arquitectónico ágil en 10 días para viviendas de hasta 250 m², con planta, materiales y 4 imágenes 3D.',
      descripcion: [
        'Pensado para transformar tus ideas en un anteproyecto claro y visual en poco tiempo, ya sea para una vivienda nueva, una ampliación o una remodelación de hasta 250 m².',
        'Recibes la distribución arquitectónica, propuesta de materiales y visualizaciones 3D realistas en formato PDF para evaluar tu diseño o cotizar con tranquilidad.',
      ],
      plazo: '10 días hábiles · Hasta 250 m²',
      notaPrecio: 'Valor referencial en UF según el valor del día de pago. Válido para viviendas de hasta 250 m².',
      incluye: [
        'Reunión inicial para levantar necesidades, programa de recintos y estilo deseado.',
        'Planta de arquitectura con distribución espacial y dimensiones generales.',
        'Propuesta de materialidad y terminaciones.',
        '4 imágenes 3D realistas del anteproyecto.',
        'Entrega digital en formato PDF lista para revisar o cotizar.',
      ],
      consideraciones: [
        'Aplica para proyectos habitacionales de hasta 250 m².',
        'Corresponde a etapa de anteproyecto; no incluye planos constructivos de detalle, especialidades ni tramitación municipal.',
        'El plazo de 10 días hábiles se cuenta desde la reunión inicial y entrega de antecedentes base del terreno.',
      ],
    },
  },
  {
    id: 'plan-integral',
    nombre: 'Plan integral',
    precio: '20 UF',
    dias: 20,
    imagen: 'cocina',
    descripcion: 'Todo lo del Plan express, más una reunión de avance y un recorrido en video 3D.',
    detalle: {
      categoria: 'Anteproyectos de arquitectura',
      seccion: 'proyectos',
      imagen: 'cocina',
      imagenAlt: 'Diseño de cocina contemporánea en anteproyecto arquitectónico integral',
      resumen: 'Anteproyecto arquitectónico completo en 20 días con reunión de avance intermedia y recorrido en video 3D.',
      descripcion: [
        'Ideal si buscas profundizar en la propuesta de diseño de tu vivienda, ampliación o remodelación (hasta 250 m²) con una instancia intermedia para ajustar detalles antes del cierre.',
        'Además de la planta de arquitectura, materialidad e imágenes 3D, incorpora un recorrido en video 3D para entender proporciones, luz y circulaciones antes de construir.',
      ],
      plazo: '20 días hábiles · Hasta 250 m²',
      notaPrecio: 'Valor referencial en UF según el valor del día de pago. Válido para viviendas de hasta 250 m².',
      incluye: [
        'Reunión inicial de requerimientos y 1 reunión de avance para revisar y ajustar el diseño.',
        'Planta de arquitectura desarrollada.',
        'Propuesta de materialidad y terminaciones.',
        '4 imágenes 3D realistas del proyecto.',
        'Recorrido en video 3D del anteproyecto.',
        'Entrega digital en PDF y archivo de video.',
      ],
      consideraciones: [
        'Aplica para viviendas, ampliaciones o remodelaciones de hasta 250 m².',
        'Corresponde a anteproyecto de arquitectura; el expediente de permiso de edificación y especialidades se cotizan aparte si decides construir.',
        'El plazo de 20 días hábiles corre a partir de la reunión inicial y recepción de antecedentes del terreno.',
      ],
    },
  },
  {
    id: 'plan-premium',
    nombre: 'Plan premium',
    precio: '30 UF',
    dias: 30,
    imagen: 'escalera',
    descripcion: 'Planta, materiales, video 3D, 10 imágenes, elevaciones y 2 cortes. Reunión inicial y 2 revisiones.',
    detalle: {
      categoria: 'Anteproyectos de arquitectura',
      seccion: 'proyectos',
      imagen: 'escalera',
      imagenAlt: 'Escalera interior y doble altura en anteproyecto arquitectónico premium',
      resumen: 'Anteproyecto avanzado en 30 días con 10 imágenes 3D, video, elevaciones, 2 cortes y dos reuniones de revisión.',
      descripcion: [
        'Nuestro anteproyecto más completo para viviendas de hasta 250 m², diseñado para entregar un respaldo técnico y visual profundo que facilita tanto la toma de decisiones como el paso posterior a permiso municipal o cotización de obra.',
        'Incluye planta, elevaciones exteriores, 2 cortes arquitectónicos, propuesta de materiales, 10 imágenes 3D realistas, video 3D y dos reuniones de revisión de avance.',
      ],
      plazo: '30 días hábiles · Hasta 250 m²',
      notaPrecio: 'Valor referencial en UF según el valor del día de pago. Válido para viviendas de hasta 250 m².',
      incluye: [
        'Reunión inicial de programa arquitectónico y 2 reuniones de revisión de avance.',
        'Planta de arquitectura completa.',
        'Elevaciones exteriores y 2 cortes arquitectónicos.',
        'Propuesta detallada de materialidad y terminaciones.',
        '10 imágenes 3D realistas y recorrido en video 3D.',
        'Entrega digital completa en PDF y archivos visuales.',
      ],
      consideraciones: [
        'Aplica para proyectos habitacionales de hasta 250 m².',
        'Dejas el anteproyecto avanzado como base sólida para desarrollar el expediente municipal y especialidades (cotizados por separado si los requieres).',
        'El plazo de 30 días hábiles inicia tras la reunión de partida y la entrega de los antecedentes del terreno.',
      ],
    },
  },
];

export const servicios: Servicio[] = [
  { ...asesoria, nombre: `${asesoria.nombre} · 1 hora` },
  ...grupos.flatMap(grupo => grupo.tarifas),
  { ...visita, nombre: `${visita.nombre} · 1 hora` },
  ...planes.map(plan => ({ ...plan, nombre: `${plan.nombre} · ${plan.dias} días` })),
];

export function obtenerServicio(id: string) {
  return servicios.find(item => item.id === id);
}

export function serviciosRelacionados(id: string, limite = 3): Servicio[] {
  const actual = obtenerServicio(id);
  if (!actual) return [];
  const mismaCategoria = servicios.filter(
    item => item.id !== id && item.detalle.categoria === actual.detalle.categoria,
  );
  const mismaSeccion = servicios.filter(
    item => item.id !== id
      && item.detalle.categoria !== actual.detalle.categoria
      && item.detalle.seccion === actual.detalle.seccion,
  );
  const complementarios = ['visita-terreno', 'asesoria-online', 'planos-100', 'ley-mono-120']
    .map(obtenerServicio)
    .filter((item): item is Servicio => Boolean(item && item.id !== id));

  const vistos = new Set<string>();
  const resultado: Servicio[] = [];
  for (const candidato of [...mismaCategoria, ...mismaSeccion, ...complementarios, ...servicios]) {
    if (candidato.id === id || vistos.has(candidato.id)) continue;
    vistos.add(candidato.id);
    resultado.push(candidato);
    if (resultado.length >= limite) break;
  }
  return resultado;
}
