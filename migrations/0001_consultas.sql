CREATE TABLE consultas (
  id TEXT PRIMARY KEY NOT NULL CHECK (
    length(id) = 36 AND id GLOB '????????-????-4???-[89ab]???-????????????'
    AND length(replace(id, '-', '')) = 32 AND id NOT GLOB '*[^0-9a-f-]*'
  ),
  envio_id TEXT NOT NULL UNIQUE CHECK (
    length(envio_id) = 36 AND envio_id GLOB '????????-????-4???-[89ab]???-????????????'
    AND length(replace(envio_id, '-', '')) = 32 AND envio_id NOT GLOB '*[^0-9a-f-]*'
  ),
  nombre TEXT NOT NULL CHECK (nombre = trim(nombre) AND length(nombre) BETWEEN 1 AND 100),
  correo TEXT NOT NULL CHECK (
    length(correo) <= 254 AND correo GLOB '?*@?*.?*'
    AND correo NOT GLOB '*@*@*' AND correo NOT GLOB '* *'
  ),
  servicio_id TEXT NOT NULL DEFAULT 'general' CHECK (servicio_id IN (
    'general', 'asesoria-online', 'ley-mono-120', 'ley-mono-180',
    'obra-menor-100', 'ampliacion-mayor', 'planos-100', 'planos-200',
    'planos-300', 'visita-terreno', 'plan-express', 'plan-integral', 'plan-premium'
  )),
  mensaje TEXT NOT NULL DEFAULT '' CHECK (length(mensaje) <= 2000),
  creada_en TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
) STRICT;

CREATE INDEX consultas_fecha_id ON consultas (creada_en DESC, id DESC);
