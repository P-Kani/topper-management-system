package com.codewith.firstApp;

import org.springframework.web.bind.annotation.*;
import java.util.List;

@CrossOrigin(origins = "http://localhost:3000")
@RestController
@RequestMapping("/toppers")
public class TopperController {

    private final TopperRepository topperRepository;

    public TopperController(TopperRepository topperRepository) {
        this.topperRepository = topperRepository;
    }

    @GetMapping
    public List<Topper> getAllToppers() {
        return topperRepository.findAll();
    }

    @PostMapping
    public Topper addTopper(@RequestBody Topper topper) {
        return topperRepository.save(topper);
    }
}
