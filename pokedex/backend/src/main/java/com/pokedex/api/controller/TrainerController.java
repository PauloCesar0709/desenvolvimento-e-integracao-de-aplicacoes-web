package com.pokedex.api.controller;

import com.pokedex.api.model.Trainer;
import com.pokedex.api.service.TrainerService;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/trainers")
public class TrainerController {

    private final TrainerService trainerService;

    public TrainerController(TrainerService trainerService) {
        this.trainerService = trainerService;
    }

    /** GET /api/trainers: lista os treinadores e os números dos Pokémon de cada time. */
    @GetMapping
    public List<Trainer> findAll() {
        return trainerService.findAll();
    }
}
