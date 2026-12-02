package com.pokedex.api.repository;

import com.pokedex.api.model.Pokemon;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface PokemonRepository extends MongoRepository<Pokemon, Integer> {

    /** Pokémon com o maior número da Pokédex (usado para sugerir o próximo ID). */
    Optional<Pokemon> findTopByOrderByIdDesc();
}
