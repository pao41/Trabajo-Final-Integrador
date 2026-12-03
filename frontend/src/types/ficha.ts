// Motivos por los que un alumno asiste al gimnasio
export const MOTIVOS_ASISTENCIA = [
  { valor: 'bajar_de_peso', texto: 'Bajar de peso' },
  { valor: 'ganar_masa_muscular', texto: 'Ganar masa muscular' },
  { valor: 'salud_general', texto: 'Mejorar la salud en general' },
  { valor: 'recomendacion_medica', texto: 'Recomendación médica' },
  { valor: 'rehabilitacion', texto: 'Rehabilitación' },
  { valor: 'competicion', texto: 'Competición o rendimiento deportivo' },
  { valor: 'otro', texto: 'Otro' },
] as const

export type MotivoAsistencia = (typeof MOTIVOS_ASISTENCIA)[number]['valor']

// Ficha de salud del alumno (sin fecha si todavía no se cargó)
export interface FichaSalud {
  problemas_cardiacos: boolean
  lesiones: string | null
  observaciones: string | null
  motivo_asistencia: MotivoAsistencia | null
  fecha_registro: string | null
}

// Meta semanal de asistencias del alumno
export interface Meta {
  meta_asistencias_semanales: number
  fecha_actualizacion: string | null
}
