// Cliente da API REST (Spring Boot). A URL pode ser trocada em frontend/.env (VITE_API_URL).
const API_URL = (import.meta.env.VITE_API_URL ?? 'http://localhost:8080/api').replace(/\/$/, '')

async function request(path, { method = 'GET', body } = {}) {
  let res
  try {
    res = await fetch(`${API_URL}${path}`, {
      method,
      headers: body ? { 'Content-Type': 'application/json' } : undefined,
      body: body ? JSON.stringify(body) : undefined,
    })
  } catch {
    throw new Error('Não foi possível conectar à API. Verifique se o backend está em execução.')
  }

  if (!res.ok) {
    let message = `Erro ${res.status} ao acessar a API`
    try {
      const data = await res.json()
      if (data?.message) message = data.message
    } catch {
      /* resposta sem corpo JSON */
    }
    throw new Error(message)
  }

  return res.status === 204 ? null : res.json()
}

export const getPokemons = () => request('/pokemons')
export const getPokemon = (id) => request(`/pokemons/${id}`)
export const createPokemon = (pokemon) => request('/pokemons', { method: 'POST', body: pokemon })
export const updatePokemon = (id, pokemon) => request(`/pokemons/${id}`, { method: 'PUT', body: pokemon })
export const deletePokemon = (id) => request(`/pokemons/${id}`, { method: 'DELETE' })

export const getTypes = () => request('/types')
export const getTrainers = () => request('/trainers')
