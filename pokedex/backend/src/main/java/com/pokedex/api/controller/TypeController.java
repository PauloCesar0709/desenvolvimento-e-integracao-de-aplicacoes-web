package com.pokedex.api.controller;

import com.pokedex.api.model.Type;
import com.pokedex.api.service.TypeService;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/types")
public class TypeController {

    private final TypeService typeService;

    public TypeController(TypeService typeService) {
        this.typeService = typeService;
    }

    /** GET /api/types: lista os tipos (usado no filtro e no formulário do frontend). */
    @GetMapping
    public List<Type> findAll() {
        return typeService.findAll();
    }
}
