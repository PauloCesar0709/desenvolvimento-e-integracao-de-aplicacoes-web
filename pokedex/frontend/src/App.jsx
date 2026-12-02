import { useCallback, useEffect, useMemo, useState } from 'react'
import EmptyState from './components/EmptyState'
import Header from './components/Header'
import LoadState from './components/LoadState'
import PokemonDetails from './components/PokemonDetails'
import PokemonForm from './components/PokemonForm'
import PokemonList from './components/PokemonList'
import SearchBar from './components/SearchBar'
import TrainerList from './components/TrainerList'
import TypeFilter from './components/TypeFilter'
import {
  createPokemon,
  deletePokemon,
  getPokemon,
  getPokemons,
  getTrainers,
  getTypes,
  updatePokemon,
} from './services/api'
import { SORT_OPTIONS, availableTypesFrom, matchesQuery, sortPokemons } from './utils/pokemon'

const FAVORITES_KEY = 'pokedex:favorites'

function loadFavorites() {
  try {
    return JSON.parse(localStorage.getItem(FAVORITES_KEY)) ?? []
  } catch {
    return []
  }
}

export default function App() {
  // Dados vindos da API (Spring Boot + MongoDB)
  const [pokemons, setPokemons] = useState([])
  const [types, setTypes] = useState([])
  const [trainers, setTrainers] = useState([])
  const [loadStatus, setLoadStatus] = useState('loading')
  const [loadError, setLoadError] = useState('')
  // Formulário de cadastro/edição: null (fechado), { pokemon: null } (novo) ou { pokemon } (edição)
  const [form, setForm] = useState(null)

  const [view, setView] = useState('dex')
  const [query, setQuery] = useState('')
  const [activeType, setActiveType] = useState('')
  const [sortBy, setSortBy] = useState('id')
  const [onlyFavorites, setOnlyFavorites] = useState(false)
  const [favorites, setFavorites] = useState(loadFavorites)
  const [selectedId, setSelectedId] = useState(null)

  useEffect(() => {
    try {
      localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites))
    } catch {
      /* armazenamento indisponível: ignorar */
    }
  }, [favorites])

  // Carrega Pokémon, tipos e treinadores da API (refaz a busca a cada "Tentar novamente")
  const [reloadKey, setReloadKey] = useState(0)

  useEffect(() => {
    let active = true
    Promise.all([getPokemons(), getTypes(), getTrainers()])
      .then(([pokemonData, typeData, trainerData]) => {
        if (!active) return
        setPokemons(pokemonData)
        setTypes(typeData)
        setTrainers(trainerData)
        setLoadStatus('ok')
      })
      .catch((err) => {
        if (!active) return
        setLoadError(err.message)
        setLoadStatus('error')
      })
    return () => {
      active = false
    }
  }, [reloadKey])

  const retryLoad = () => {
    setLoadStatus('loading')
    setReloadKey((k) => k + 1)
  }

  // Ao abrir os detalhes, consulta GET /api/pokemons/{id} para exibir a versão mais recente do banco
  useEffect(() => {
    if (selectedId == null) return
    let active = true
    getPokemon(selectedId)
      .then((fresh) => {
        if (active) setPokemons((list) => list.map((p) => (p.id === fresh.id ? fresh : p)))
      })
      .catch(() => {
        /* mantém os dados já carregados na lista */
      })
    return () => {
      active = false
    }
  }, [selectedId])

  const availableTypes = useMemo(() => availableTypesFrom(types, pokemons), [types, pokemons])

  // Estado derivado: lista filtrada e ordenada
  const visible = useMemo(() => {
    const filtered = pokemons.filter(
      (p) =>
        matchesQuery(p, query) &&
        (!activeType || p.types.some((t) => t.name === activeType)) &&
        (!onlyFavorites || favorites.includes(p.id)),
    )
    return sortPokemons(filtered, sortBy)
  }, [pokemons, query, activeType, sortBy, onlyFavorites, favorites])

  const toggleFavorite = useCallback((id) => {
    setFavorites((prev) => (prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]))
  }, [])

  const closeDetails = useCallback(() => setSelectedId(null), [])

  const resetFilters = () => {
    setQuery('')
    setActiveType('')
    setOnlyFavorites(false)
  }

  const pickRandom = () => {
    if (pokemons.length === 0) return
    setSelectedId(pokemons[Math.floor(Math.random() * pokemons.length)].id)
  }

  const nextId = pokemons.reduce((max, p) => Math.max(max, p.id), 0) + 1

  const openCreate = () => setForm({ pokemon: null })

  const openEdit = (pokemon) => {
    setSelectedId(null)
    setForm({ pokemon })
  }

  const closeForm = useCallback(() => {
    // Ao cancelar uma edição, volta para os detalhes do Pokémon
    if (form?.pokemon) setSelectedId(form.pokemon.id)
    setForm(null)
  }, [form])

  const savePokemon = async (data) => {
    const editing = form?.pokemon
    const saved = editing ? await updatePokemon(editing.id, data) : await createPokemon(data)
    setPokemons((list) => (editing ? list.map((p) => (p.id === saved.id ? saved : p)) : [...list, saved]))
    setForm(null)
    setSelectedId(saved.id)
  }

  const removePokemon = async (id) => {
    await deletePokemon(id)
    setPokemons((list) => list.filter((p) => p.id !== id))
    setFavorites((prev) => prev.filter((f) => f !== id))
    setSelectedId(null)
  }

  const selected = pokemons.find((p) => p.id === selectedId)

  return (
    <div className="min-h-screen">
      <Header view={view} onViewChange={setView} />

      <main className="mx-auto max-w-6xl px-4 py-6">
        {loadStatus !== 'ok' ? (
          <LoadState error={loadStatus === 'error' ? loadError : ''} onRetry={retryLoad} />
        ) : view === 'dex' ? (
          <>
            <section className="mb-6 space-y-4" aria-label="Pesquisa e filtros">
              <div className="flex flex-col gap-4 md:flex-row">
                <SearchBar value={query} onChange={setQuery} />

                <label className="flex items-center gap-2 text-sm font-medium text-slate-300">
                  Ordenar por
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="rounded-xl bg-dex-panel px-2 py-3 text-base text-white"
                  >
                    {SORT_OPTIONS.map((o) => (
                      <option key={o.value} value={o.value}>{o.label}</option>
                    ))}
                  </select>
                </label>
              </div>

              <TypeFilter types={availableTypes} active={activeType} onChange={setActiveType} />

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => setOnlyFavorites((v) => !v)}
                  aria-pressed={onlyFavorites}
                  className={`rounded-lg px-4 py-2 font-display text-sm font-semibold ${
                    onlyFavorites ? 'bg-dex-yellow text-dex-shell' : 'bg-dex-panel text-white hover:bg-dex-panel/70'
                  }`}
                >
                  ★ Favoritos ({favorites.length})
                </button>
                <button
                  type="button"
                  onClick={pickRandom}
                  className="rounded-lg bg-dex-lens px-4 py-2 font-display text-sm font-semibold text-white hover:brightness-110"
                >
                  Pokémon aleatório
                </button>
                <button
                  type="button"
                  onClick={openCreate}
                  className="rounded-lg bg-dex-green px-4 py-2 font-display text-sm font-semibold text-dex-shell hover:brightness-110"
                >
                  + Novo Pokémon
                </button>
                <p className="ml-auto text-sm text-slate-400" aria-live="polite">
                  {visible.length} de {pokemons.length} Pokémon
                </p>
              </div>
            </section>

            {visible.length > 0 ? (
              <PokemonList
                pokemons={visible}
                favorites={favorites}
                onSelect={setSelectedId}
                onToggleFavorite={toggleFavorite}
              />
            ) : (
              <EmptyState onReset={resetFilters} />
            )}
          </>
        ) : (
          <TrainerList trainers={trainers} pokemons={pokemons} onSelectPokemon={setSelectedId} />
        )}
      </main>

      {selected && (
        <PokemonDetails
          key={selected.id}
          pokemon={selected}
          isFavorite={favorites.includes(selected.id)}
          onClose={closeDetails}
          onToggleFavorite={toggleFavorite}
          onEdit={openEdit}
          onDelete={removePokemon}
        />
      )}

      {form && (
        <PokemonForm
          pokemon={form.pokemon}
          types={types}
          nextId={nextId}
          onSubmit={savePokemon}
          onClose={closeForm}
        />
      )}
    </div>
  )
}
