package com.pokedex.api.service;

import com.pokedex.api.model.Type;
import com.pokedex.api.repository.TypeRepository;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class TypeService {

    private final TypeRepository typeRepository;

    public TypeService(TypeRepository typeRepository) {
        this.typeRepository = typeRepository;
    }

    public List<Type> findAll() {
        return typeRepository.findAll(Sort.by("id"));
    }

    public Optional<Type> findById(Integer id) {
        return typeRepository.findById(id);
    }
}
