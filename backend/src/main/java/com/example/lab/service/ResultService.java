package com.example.lab.service;

import com.example.lab.entity.Result;
import com.example.lab.repository.ResultRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ResultService {
    
    @Autowired
    private ResultRepository resultRepository;
    
    public Result addResult(Result result) {
        return resultRepository.save(result);
    }
    
    public List<Result> getAllResults() {
        return resultRepository.findAll();
    }
}
