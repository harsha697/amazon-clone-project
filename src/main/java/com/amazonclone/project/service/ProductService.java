package com.amazonclone.project.service;

import com.amazonclone.project.exception.ResourceNotFoundException;
import com.amazonclone.project.model.Product;
import com.amazonclone.project.repository.ProductRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ProductService {

    @Autowired
    private ProductRepository productRepo;

    // ✅ Get all products
    public List<Product> getAllProducts() {
        return productRepo.findAll();
    }

    // ✅ Get featured products
    public List<Product> getFeaturedProducts() {
        return productRepo.findByIsFeaturedTrue();
    }

    // ✅ Get product by ID
    public Product getProductById(Long id) {
        return productRepo.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Product not found with id: " + id));
    }

    // ✅ Add product
    public Product addProduct(Product product) {
        return productRepo.save(product);
    }

    // ✅ Update product
    public Product updateProduct(Product product) {
        Product existing = productRepo.findById(product.getId())
                .orElseThrow(() -> new ResourceNotFoundException("Product not found with id: " + product.getId()));

        existing.setName(product.getName());
        existing.setPrice(product.getPrice());
        existing.setOldPrice(product.getOldPrice());
        existing.setDescription(product.getDescription());
        existing.setImage(product.getImage());
        existing.setIsFeatured(product.getIsFeatured());

        return productRepo.save(existing);
    }

    // ✅ Delete product
    public void deleteProduct(Long id) {
        Product existing = productRepo.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Product not found with id: " + id));

        productRepo.delete(existing);
    }
}