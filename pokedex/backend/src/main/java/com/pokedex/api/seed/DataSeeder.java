package com.pokedex.api.seed;

import com.pokedex.api.model.Pokemon;
import com.pokedex.api.model.Stats;
import com.pokedex.api.model.Trainer;
import com.pokedex.api.model.Type;
import com.pokedex.api.model.TypeRef;
import com.pokedex.api.repository.PokemonRepository;
import com.pokedex.api.repository.TrainerRepository;
import com.pokedex.api.repository.TypeRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.beans.factory.SmartInitializingSingleton;
import org.springframework.stereotype.Component;

import java.io.IOException;
import java.io.UncheckedIOException;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

/**
 * Popula o MongoDB a partir do Script_Pokedex.sql na inicialização do backend.
 * Cada coleção só é preenchida se estiver vazia, então os cadastros, edições e
 * exclusões feitos pela API não são sobrescritos ao reiniciar a aplicação.
 *
 * A carga roda em afterSingletonsInstantiated(), ou seja, ANTES de o servidor web
 * abrir a porta 8080: o frontend nunca enxerga o banco pela metade.
 * Com SEED_RESET=true as três coleções são apagadas e recarregadas do script.
 */
@Component
public class DataSeeder implements SmartInitializingSingleton {

    private static final Logger log = LoggerFactory.getLogger(DataSeeder.class);

    private final PokemonRepository pokemonRepository;
    private final TypeRepository typeRepository;
    private final TrainerRepository trainerRepository;
    private final boolean enabled;
    private final boolean reset;
    private final String scriptPath;

    public DataSeeder(PokemonRepository pokemonRepository,
                      TypeRepository typeRepository,
                      TrainerRepository trainerRepository,
                      @Value("${app.seed.enabled:true}") boolean enabled,
                      @Value("${app.seed.reset:false}") boolean reset,
                      @Value("${app.seed.script-path}") String scriptPath) {
        this.pokemonRepository = pokemonRepository;
        this.typeRepository = typeRepository;
        this.trainerRepository = trainerRepository;
        this.enabled = enabled;
        this.reset = reset;
        this.scriptPath = scriptPath;
    }

    @Override
    public void afterSingletonsInstantiated() {
        try {
            seed();
        } catch (IOException e) {
            throw new UncheckedIOException("Falha ao ler o Script_Pokedex.sql", e);
        }
    }

    private void seed() throws IOException {
        if (!enabled) {
            return;
        }
        if (reset) {
            log.warn("SEED_RESET=true: apagando as coleções para recarregar o Script_Pokedex.sql.");
            typeRepository.deleteAll();
            pokemonRepository.deleteAll();
            trainerRepository.deleteAll();
        }
        boolean needsTypes = typeRepository.count() == 0;
        boolean needsPokemons = pokemonRepository.count() == 0;
        boolean needsTrainers = trainerRepository.count() == 0;
        if (!needsTypes && !needsPokemons && !needsTrainers) {
            log.info("MongoDB já populado: carga inicial ignorada.");
            return;
        }

        Path path = Path.of(scriptPath).toAbsolutePath().normalize();
        if (!Files.exists(path)) {
            // Rodando a partir da pasta pokedex/ (ex.: botão Run da IDE), o script está no diretório atual
            path = Path.of("Script_Pokedex.sql").toAbsolutePath().normalize();
        }
        if (!Files.exists(path)) {
            log.warn("Script SQL não encontrado em {}. Defina SEED_SCRIPT_PATH para popular o banco.", path);
            return;
        }

        Map<String, List<Map<String, String>>> tables =
                SqlScriptParser.parse(Files.readString(path, StandardCharsets.UTF_8));

        // Tipos (tabela Types)
        Map<Integer, Type> typesById = new LinkedHashMap<>();
        for (Map<String, String> row : rows(tables, "types")) {
            int id = toInt(row.get("ID_Type"));
            typesById.put(id, new Type(id, row.get("Type")));
        }

        // Relação Pokémon x Tipo (tabela Rel_Pokemon_Type), mantendo a ordem do script
        Map<Integer, List<TypeRef>> typesByPokemon = new HashMap<>();
        for (Map<String, String> row : rows(tables, "rel_pokemon_type")) {
            Type type = typesById.get(toInt(row.get("ID_Type")));
            if (type != null) {
                typesByPokemon.computeIfAbsent(toInt(row.get("ID_Pokemon")), key -> new ArrayList<>())
                        .add(new TypeRef(type.getId(), type.getName()));
            }
        }

        // Pokémon (tabela Pokemon) com atributos e tipos embutidos
        List<Pokemon> pokemons = new ArrayList<>();
        for (Map<String, String> row : rows(tables, "pokemon")) {
            int id = toInt(row.get("ID_Pokemon"));
            Stats stats = new Stats(
                    toInt(row.get("HP")),
                    toInt(row.get("Attack")),
                    toInt(row.get("Defense")),
                    toInt(row.get("Special_Attack")),
                    toInt(row.get("Special_Defense")),
                    toInt(row.get("Speed")));
            pokemons.add(new Pokemon(id, row.get("Pokemon"), stats,
                    typesByPokemon.getOrDefault(id, new ArrayList<>())));
        }

        // Relação Treinador x Pokémon (tabela Rel_Trainer_Pokemon)
        Map<Integer, List<Integer>> teamByTrainer = new HashMap<>();
        for (Map<String, String> row : rows(tables, "rel_trainer_pokemon")) {
            teamByTrainer.computeIfAbsent(toInt(row.get("ID_Trainer")), key -> new ArrayList<>())
                    .add(toInt(row.get("ID_Pokemon")));
        }

        // Treinadores (tabela Trainers)
        List<Trainer> trainers = new ArrayList<>();
        for (Map<String, String> row : rows(tables, "trainers")) {
            int id = toInt(row.get("ID_Trainer"));
            trainers.add(new Trainer(id, row.get("Trainer"), toInt(row.get("Badges")),
                    teamByTrainer.getOrDefault(id, new ArrayList<>())));
        }

        if (needsTypes) {
            typeRepository.insert(new ArrayList<>(typesById.values()));
            log.info("Coleção 'types' populada com {} documentos.", typesById.size());
        }
        if (needsPokemons) {
            pokemonRepository.insert(pokemons);
            log.info("Coleção 'pokemons' populada com {} documentos.", pokemons.size());
        }
        if (needsTrainers) {
            trainerRepository.insert(trainers);
            log.info("Coleção 'trainers' populada com {} documentos.", trainers.size());
        }
    }

    private static List<Map<String, String>> rows(Map<String, List<Map<String, String>>> tables, String table) {
        return tables.getOrDefault(table, List.of());
    }

    private static int toInt(String value) {
        return Integer.parseInt(value.trim());
    }
}
