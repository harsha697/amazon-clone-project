package com.amazonclone.project.controller;

import com.amazonclone.project.model.Product;
import com.amazonclone.project.service.ProductService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/api/products")
public class ProductController {

    @Autowired
    private ProductService productService;

    // Public: Get all products
    @GetMapping
    public List<Product> getAllProducts() {
        return productService.getAllProducts();
    }

    // Public: Get featured products
    @GetMapping("/featured")
    public List<Product> getFeaturedProducts() {
        return productService.getFeaturedProducts();
    }

    // Public: Get product by ID
    @GetMapping("/{id}")
    public Product getProduct(@PathVariable Long id) {
        return productService.getProductById(id);
    }

    // ADMIN: Add product
    @PreAuthorize("hasRole('ADMIN')")
    @PostMapping("/admin")
    public Product addProduct(@RequestBody Product product) {
        return productService.addProduct(product);
    }

    // ADMIN: Update product
    @PreAuthorize("hasRole('ADMIN')")
    @PutMapping("/admin")
    public Product updateProduct(@RequestBody Product product) {
        return productService.updateProduct(product);
    }

    // ADMIN: Delete product
    @PreAuthorize("hasRole('ADMIN')")
    @DeleteMapping("/admin/{id}")
    public String deleteProduct(@PathVariable Long id) {
        productService.deleteProduct(id);
        return "Deleted successfully";
    }
}