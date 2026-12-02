package com.pokedex.api.service;

import com.pokedex.api.exception.BadRequestException;
import com.pokedex.api.exception.ConflictException;
import com.pokedex.api.exception.ResourceNotFoundException;
import com.pokedex.api.model.Pokemon;
import com.pokedex.api.model.Type;
import com.pokedex.api.model.TypeRef;
import com.pokedex.api.repository.PokemonRepository;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.HashSet;
import java.util.List;
import java.util.Set;

@Service
public class PokemonService {

    private final PokemonRepository pokemonRepository;
    private final TypeService typeService;

    public PokemonService(PokemonRepository pokemonRepository, TypeService typeService) {
        this.pokemonRepository = pokemonRepository;
        this.typeService = typeService;
    }

    public List<Pokemon> findAll() {
        return pokemonRepository.findAll(Sort.by("id"));
    }

    public Pokemon findById(Integer id) {
        return pokemonRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Pokémon #" + id + " não encontrado"));
    }

    public Pokemon create(Pokemon pokemon) {
        if (pokemon.getId() == null) {
            pokemon.setId(nextId());
        } else if (pokemonRepository.existsById(pokemon.getId())) {
            throw new ConflictException("Já existe um Pokémon com o número #" + pokemon.getId());
        }
        prepare(pokemon);
        return pokemonRepository.save(pokemon);
    }

    public Pokemon update(Integer id, Pokemon pokemon) {
        if (!pokemonRepository.existsById(id)) {
            throw new ResourceNotFoundException("Pokémon #" + id + " não encontrado");
        }
        pokemon.setId(id); // o ID da URL prevalece sobre o do corpo
        prepare(pokemon);
        return pokemonRepository.save(pokemon);
    }

    public void delete(Integer id) {
        if (!pokemonRepository.existsById(id)) {
            throw new ResourceNotFoundException("Pokémon #" + id + " não encontrado");
        }
        pokemonRepository.deleteById(id);
    }

    private Integer nextId() {
        return pokemonRepository.findTopByOrderByIdDesc()
                .map(p -> p.getId() + 1)
                .orElse(1);
    }

    /** Normaliza o nome e completa os tipos com o nome cadastrado na coleção "types". */
    private void prepare(Pokemon pokemon) {
        pokemon.setName(pokemon.getName().trim());

        Set<Integer> seen = new HashSet<>();
        List<TypeRef> resolved = new ArrayList<>();
        for (TypeRef ref : pokemon.getTypes()) {
            if (!seen.add(ref.getId())) {
                throw new BadRequestException("O mesmo tipo foi informado mais de uma vez");
            }
            Type type = typeService.findById(ref.getId())
                    .orElseThrow(() -> new BadRequestException("Tipo de id " + ref.getId() + " não existe"));
            resolved.add(new TypeRef(type.getId(), type.getName()));
        }
        pokemon.setTypes(resolved);
    }
}
