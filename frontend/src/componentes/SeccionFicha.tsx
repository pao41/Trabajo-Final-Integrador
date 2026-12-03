import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useState } from 'react'
import { guardarFicha, obtenerFicha } from '../api/ficha'
import { MOTIVOS_ASISTENCIA, type FichaSalud, type MotivoAsistencia } from '../types/ficha'
import Campo from './Campo'
import MensajeError from './MensajeError'
import TarjetaSeccion from './TarjetaSeccion'

// Ficha de salud del alumno: se pide a la API y se edita en un formulario
export default function SeccionFicha({ alumnoId }: { alumnoId: number }) {
  const { data, isPending, isError, error } = useQuery({
    queryKey: ['ficha', alumnoId],
    queryFn: () => obtenerFicha(alumnoId),
  })

  return (
    <TarjetaSeccion titulo="Ficha de salud">
      {isPending && <p>Cargando…</p>}
      {isError && <MensajeError texto={error.message} />}
      {data && <FormularioFicha alumnoId={alumnoId} ficha={data} />}
    </TarjetaSeccion>
  )
}

// Va aparte para que el formulario arranque con los datos ya cargados
function FormularioFicha({ alumnoId, ficha }: { alumnoId: number; ficha: FichaSalud }) {
  const [datos, setDatos] = useState(ficha)
  const queryClient = useQueryClient()
  const guardar = useMutation({
    mutationFn: () => guardarFicha(alumnoId, datos),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['ficha', alumnoId] }),
  })

  return (
    <form onSubmit={(e) => { e.preventDefault(); guardar.mutate() }} className="flex flex-col gap-4">
      <label className="flex flex-col gap-2 font-bold">
        Motivo de asistencia
        <select
          className="campo"
          value={datos.motivo_asistencia ?? ''}
          onChange={(e) =>
            setDatos({ ...datos, motivo_asistencia: (e.target.value || null) as MotivoAsistencia | null })}
        >
          <option value="">Sin indicar</option>
          {MOTIVOS_ASISTENCIA.map((m) => (
            <option key={m.valor} value={m.valor}>{m.texto}</option>
          ))}
        </select>
      </label>
      <label className="flex items-center gap-3 font-bold">
        <input
          type="checkbox"
          className="h-5 w-5 accent-terracota"
          checked={datos.problemas_cardiacos}
          onChange={(e) => setDatos({ ...datos, problemas_cardiacos: e.target.checked })}
        />
        Tiene problemas cardíacos
      </label>
      <Campo etiqueta="Lesiones" valor={datos.lesiones ?? ''} multilinea obligatorio={false}
        alCambiar={(v) => setDatos({ ...datos, lesiones: v || null })} />
      <Campo etiqueta="Observaciones" valor={datos.observaciones ?? ''} multilinea obligatorio={false}
        alCambiar={(v) => setDatos({ ...datos, observaciones: v || null })} />
      {guardar.isError && <MensajeError texto={guardar.error.message} />}
      <button className="boton self-start" disabled={guardar.isPending}>Guardar ficha</button>
      {guardar.isSuccess && <p className="text-verde-texto">Ficha guardada.</p>}
    </form>
  )
}
