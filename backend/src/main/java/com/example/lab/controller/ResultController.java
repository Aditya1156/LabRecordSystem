package com.example.lab.controller;

import com.example.lab.entity.Result;
import com.example.lab.service.ResultService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/results")
@CrossOrigin(origins = "http://localhost:5173")
public class ResultController {
    
    @Autowired
    private ResultService resultService;
    
    @PostMapping
    public Result addResult(@RequestBody Result result) {
        return resultService.addResult(result);
    }
    
    @GetMapping
    public List<Result> getAllResults() {
        return resultService.getAllResults();
    }
}
