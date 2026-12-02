package com.pokedex.api.model;

import jakarta.validation.constraints.NotNull;

/**
 * Tipo embutido no documento do Pokémon (equivale a uma linha de Rel_Pokemon_Type).
 * No POST/PUT basta enviar o "id"; o nome é preenchido pela API a partir da coleção "types".
 */
public class TypeRef {

    @NotNull(message = "O id do tipo é obrigatório")
    private Integer id;

    private String name;

    public TypeRef() {
    }

    public TypeRef(Integer id, String name) {
        this.id = id;
        this.name = name;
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
}
