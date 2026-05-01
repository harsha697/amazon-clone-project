package com.amazonclone.project.model;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Data
@Table(name = "products")
public class Product {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;
    private String description;
    private double price;

    private Double oldPrice;       // add this
    private String image;          // rename from imageUrl → image
    private Boolean isFeatured;    // add this for featured products

    private String category;
}