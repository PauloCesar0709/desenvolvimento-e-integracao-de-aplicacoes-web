package com.pokedex.api.exception;

/** Conflito com um dado já existente (ex.: número da Pokédex repetido): HTTP 409. */
public class ConflictException extends RuntimeException {

    public ConflictException(String message) {
        super(message);
    }
}
