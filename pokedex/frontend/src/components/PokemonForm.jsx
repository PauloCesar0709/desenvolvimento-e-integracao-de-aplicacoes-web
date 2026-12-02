import { useEffect, useRef, useState } from 'react'
import { STAT_LABELS } from '../utils/pokemon'

const inputClass =
  'w-full rounded-xl border-2 border-transparent bg-white px-3 py-2 text-base text-slate-900 shadow-inner focus:border-dex-lens'

function initialValues(pokemon, nextId) {
  if (!pokemon) {
    return {
      id: String(nextId),
      name: '',
      type1: '',
      type2: '',
      stats: Object.fromEntries(STAT_LABELS.map((s) => [s.key, ''])),
    }
  }
  return {
    id: String(pokemon.id),
    name: pokemon.name,
    type1: String(pokemon.types[0]?.id ?? ''),
    type2: String(pokemon.types[1]?.id ?? ''),
    stats: Object.fromEntries(STAT_LABELS.map((s) => [s.key, String(pokemon.stats[s.key])])),
  }
}

function validate(values, isEdit) {
  const id = Number(values.id)
  if (!isEdit && (!Number.isInteger(id) || id < 1)) return 'Informe um número da Pokédex válido (inteiro maior que zero).'
  if (!values.name.trim()) return 'Informe o nome do Pokémon.'
  if (values.type1 === '') return 'Escolha o tipo principal.'
  if (values.type2 !== '' && values.type2 === values.type1) return 'O segundo tipo deve ser diferente do principal.'
  for (const s of STAT_LABELS) {
    const v = Number(values.stats[s.key])
    if (values.stats[s.key] === '' || !Number.isInteger(v) || v < 1 || v > 255) {
      return `${s.label} deve ser um número inteiro entre 1 e 255.`
    }
  }
  return ''
}

export default function PokemonForm({ pokemon, types, nextId, onSubmit, onClose }) {
  const isEdit = Boolean(pokemon)
  const firstFieldRef = useRef(null)
  const [values, setValues] = useState(() => initialValues(pokemon, nextId))
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    firstFieldRef.current?.focus()
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = previousOverflow
    }
  }, [onClose])

  const setField = (field, value) => setValues((v) => ({ ...v, [field]: value }))
  const setStat = (key, value) => setValues((v) => ({ ...v, stats: { ...v.stats, [key]: value } }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    const message = validate(values, isEdit)
    if (message) {
      setError(message)
      return
    }

    const payload = {
      id: Number(values.id),
      name: values.name.trim(),
      stats: Object.fromEntries(STAT_LABELS.map((s) => [s.key, Number(values.stats[s.key])])),
      types: [values.type1, values.type2].filter((t) => t !== '').map((t) => ({ id: Number(t) })),
    }

    setSaving(true)
    setError('')
    try {
      await onSubmit(payload)
    } catch (err) {
      setError(err.message)
      setSaving(false)
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 p-0 sm:items-center sm:p-4"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="form-title"
        onClick={(e) => e.stopPropagation()}
        className="modal-in max-h-[95vh] w-full max-w-2xl overflow-y-auto rounded-t-3xl bg-dex-screen text-slate-900 shadow-2xl sm:rounded-3xl"
      >
        <form onSubmit={handleSubmit} noValidate className="relative space-y-4 px-6 pb-6 pt-6">
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar formulário"
            className="absolute right-4 top-4 grid size-10 place-items-center rounded-full bg-dex-shell text-lg font-bold text-white hover:bg-dex-red"
          >
            ✕
          </button>

          <h2 id="form-title" className="pr-12 font-display text-3xl font-bold">
            {isEdit ? `Editar ${pokemon.name}` : 'Novo Pokémon'}
          </h2>

          <div className="grid gap-3 sm:grid-cols-[8rem_1fr]">
            <label className="space-y-1 text-sm font-medium text-slate-600">
              <span>Número</span>
              <input
                ref={isEdit ? undefined : firstFieldRef}
                type="number"
                min="1"
                value={values.id}
                onChange={(e) => setField('id', e.target.value)}
                disabled={isEdit}
                className={`${inputClass} disabled:bg-slate-900/5 disabled:text-slate-500`}
              />
            </label>
            <label className="space-y-1 text-sm font-medium text-slate-600">
              <span>Nome</span>
              <input
                ref={isEdit ? firstFieldRef : undefined}
                type="text"
                maxLength={30}
                value={values.name}
                onChange={(e) => setField('name', e.target.value)}
                autoComplete="off"
                className={inputClass}
              />
            </label>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <label className="space-y-1 text-sm font-medium text-slate-600">
              <span>Tipo principal</span>
              <select value={values.type1} onChange={(e) => setField('type1', e.target.value)} className={inputClass}>
                <option value="">Selecione...</option>
                {types.map((t) => (
                  <option key={t.id} value={t.id}>{t.name}</option>
                ))}
              </select>
            </label>
            <label className="space-y-1 text-sm font-medium text-slate-600">
              <span>Segundo tipo (opcional)</span>
              <select value={values.type2} onChange={(e) => setField('type2', e.target.value)} className={inputClass}>
                <option value="">Nenhum</option>
                {types.map((t) => (
                  <option key={t.id} value={t.id}>{t.name}</option>
                ))}
              </select>
            </label>
          </div>

          <fieldset>
            <legend className="mb-1 text-sm font-medium text-slate-600">Atributos (1 a 255)</legend>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {STAT_LABELS.map((s) => (
                <label key={s.key} className="space-y-1 text-xs font-semibold text-slate-500">
                  <span>{s.label}</span>
                  <input
                    type="number"
                    min="1"
                    max="255"
                    value={values.stats[s.key]}
                    onChange={(e) => setStat(s.key, e.target.value)}
                    className={`${inputClass} font-display font-bold tabular-nums`}
                  />
                </label>
              ))}
            </div>
          </fieldset>

          {error && <p className="text-sm font-medium text-dex-red" role="alert">{error}</p>}

          <div className="flex justify-end gap-2 pt-1">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg bg-slate-900/10 px-4 py-2 font-display text-sm font-semibold text-slate-800 hover:bg-slate-900/20"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={saving}
              className="rounded-lg bg-dex-yellow px-5 py-2 font-display text-sm font-bold text-dex-shell hover:brightness-110 disabled:opacity-60"
            >
              {saving ? 'Salvando...' : isEdit ? 'Salvar alterações' : 'Cadastrar'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
