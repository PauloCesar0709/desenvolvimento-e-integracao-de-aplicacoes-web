package com.pokedex.api.exception;

/** Dados inválidos enviados pelo cliente: HTTP 400. */
public class BadRequestException extends RuntimeException {

    public BadRequestException(String message) {
        super(message);
    }
}
