package com.pokedex.api.model;

import jakarta.validation.Valid;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import java.util.ArrayList;
import java.util.List;

/**
 * Documento da coleção "pokemons".
 * Une as tabelas Pokemon, Rel_Pokemon_Type e Types do Script_Pokedex.sql:
 * os atributos ficam agrupados em "stats" e os tipos são embutidos no próprio documento.
 */
@Document(collection = "pokemons")
public class Pokemon {

    /** Número da Pokédex (ID_Pokemon). Opcional no POST: se ausente, a API usa o próximo número livre. */
    @Id
    @Min(value = 1, message = "O número deve ser maior que zero")
    private Integer id;

    @NotBlank(message = "O nome é obrigatório")
    @Size(max = 30, message = "O nome deve ter no máximo 30 caracteres")
    private String name;

    @NotNull(message = "Os atributos são obrigatórios")
    @Valid
    private Stats stats;

    @NotEmpty(message = "Informe ao menos um tipo")
    @Size(max = 2, message = "Um Pokémon pode ter no máximo 2 tipos")
    @Valid
    private List<TypeRef> types = new ArrayList<>();

    public Pokemon() {
    }

    public Pokemon(Integer id, String name, Stats stats, List<TypeRef> types) {
        this.id = id;
        this.name = name;
        this.stats = stats;
        this.types = types;
    }

    public Integer getId() {
        return id;
    }

    public void setId(Integer id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public Stats getStats() {
        return stats;
    }

    public void setStats(Stats stats) {
        this.stats = stats;
    }

    public List<TypeRef> getTypes() {
        return types;
    }

    public void setTypes(List<TypeRef> types) {
        this.types = types;
    }
}
