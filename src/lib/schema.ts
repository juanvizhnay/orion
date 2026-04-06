import { pgTable, serial, varchar, decimal, date, timestamp, integer, check, primaryKey } from 'drizzle-orm/pg-core';
import { relations } from 'drizzle-orm';

// 1. Tabla Asteroide
export const asteroide = pgTable('asteroide', {
  id_asteroide: serial('id_asteroide').primaryKey(),
  designacion: varchar('designacion', { length: 50 }).notNull().unique(),
  nombre_comun: varchar('nombre_comun', { length: 100 }),
  clase_espectral: varchar('clase_espectral', { length: 20 }),
  diametro_km: decimal('diametro_km', { precision: 10, scale: 3 }),
  fecha_descubrimiento: date('fecha_descubrimiento'),
});

// 2. Tabla Estación_Observación
export const estacionObservacion = pgTable('estacion_observacion', {
  id_estacion: serial('id_estacion').primaryKey(),
  nombre_estacion: varchar('nombre_estacion', { length: 100 }).notNull(),
  codigo_mpc: varchar('codigo_mpc', { length: 20 }).unique(),
  ubicacion_lat: decimal('ubicacion_lat', { precision: 9, scale: 6 }),
  ubicacion_lon: decimal('ubicacion_lon', { precision: 9, scale: 6 }),
  altitud_m: decimal('altitud_m', { precision: 10, scale: 2 }),
});

// 3. Tabla Observación
export const observacion = pgTable('observacion', {
  id_observacion: serial('id_observacion').primaryKey(),
  id_asteroide: integer('id_asteroide').notNull().references(() => asteroide.id_asteroide),
  id_estacion: integer('id_estacion').notNull().references(() => estacionObservacion.id_estacion),
  fecha_hora_obs: timestamp('fecha_hora_obs').notNull(),
  ascension_recta: decimal('ascension_recta', { precision: 10, scale: 6 }),
  declinacion: decimal('declinacion', { precision: 10, scale: 6 }),
  magnitud_aparente: decimal('magnitud_aparente', { precision: 10, scale: 4 }),
});

// 4. Tabla Elemento Orbital
export const elementoOrbital = pgTable('elemento_orbital', {
  id_orbital: serial('id_orbital').primaryKey(),
  id_asteroide: integer('id_asteroide').notNull().references(() => asteroide.id_asteroide),
  fecha_calculo: date('fecha_calculo').notNull(),
  semieje_mayor: decimal('semieje_mayor', { precision: 12, scale: 6 }),
  excentricidad: decimal('excentricidad', { precision: 12, scale: 8 }),
  inclinacion: decimal('inclinacion', { precision: 10, scale: 6 }),
});

// 5. Tabla Misión Espacial
export const misionEspacial = pgTable('mision_espacial', {
  id_mision: serial('id_mision').primaryKey(),
  nombre_mision: varchar('nombre_mision', { length: 120 }).notNull().unique(),
  agencia: varchar('agencia', { length: 80 }).notNull(),
  fecha_lanzamiento: date('fecha_lanzamiento'),
  presupuesto_millones: decimal('presupuesto_millones', { precision: 12, scale: 2 }),
});

// 6. Tabla Objetivo Mision
export const objetivoMision = pgTable('objetivo_mision', {
  id_mision: integer('id_mision').notNull().references(() => misionEspacial.id_mision),
  id_asteroide: integer('id_asteroide').notNull().references(() => asteroide.id_asteroide),
  fecha_encuentro_estimada: date('fecha_encuentro_estimada'),
}, (t) => ({
  pk: primaryKey({ columns: [t.id_mision, t.id_asteroide] }),
}));

// 7. Tabla Producto (Elementos Quimicos)
export const producto = pgTable('producto', {
  id_elemento_quimico: serial('id_elemento_quimico').primaryKey(),
  nombre_elemento: varchar('nombre_elemento', { length: 80 }).notNull().unique(),
  simbolo: varchar('simbolo', { length: 10 }).notNull().unique(),
  peso_atomico: decimal('peso_atomico', { precision: 12, scale: 6 }),
});

// 8. Tabla Composición
export const composicion = pgTable('composicion', {
  id_asteroide: integer('id_asteroide').notNull().references(() => asteroide.id_asteroide),
  id_elemento_quimico: integer('id_elemento_quimico').notNull().references(() => producto.id_elemento_quimico),
  porcentaje_abundancia: decimal('porcentaje_abundancia', { precision: 6, scale: 3 }).notNull(),
}, (t) => ({
  pk: primaryKey({ columns: [t.id_asteroide, t.id_elemento_quimico] }),
}));

// RELATIONS
export const asteroideRelations = relations(asteroide, ({ many }) => ({
	observaciones: many(observacion),
  elementosOrbitales: many(elementoOrbital),
  composiciones: many(composicion),
  objetivosMision: many(objetivoMision),
}));

export const observacionRelations = relations(observacion, ({ one }) => ({
	asteroide: one(asteroide, {
		fields: [observacion.id_asteroide],
		references: [asteroide.id_asteroide],
	}),
	estacion: one(estacionObservacion, {
		fields: [observacion.id_estacion],
		references: [estacionObservacion.id_estacion],
	}),
}));

export const misionEspacialRelations = relations(misionEspacial, ({ many }) => ({
  objetivos: many(objetivoMision),
}));

export const objetivoMisionRelations = relations(objetivoMision, ({ one }) => ({
  mision: one(misionEspacial, {
    fields: [objetivoMision.id_mision],
    references: [misionEspacial.id_mision],
  }),
  asteroide: one(asteroide, {
    fields: [objetivoMision.id_asteroide],
    references: [asteroide.id_asteroide],
  }),
}));
