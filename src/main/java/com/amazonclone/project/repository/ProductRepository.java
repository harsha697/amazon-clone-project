package com.amazonclone.project.repository;

import com.amazonclone.project.model.Product;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface ProductRepository extends JpaRepository<Product, Long> {

    // Fetch only products where isFeatured = true
    List<Product> findByIsFeaturedTrue();
}