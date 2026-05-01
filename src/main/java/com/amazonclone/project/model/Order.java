package com.amazonclone.project.model;

import jakarta.persistence.*;
import lombok.Data;
import java.util.Date;
import java.util.List;

@Entity
@Data
@Table(name = "orders")
public class Order {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Long userId;

    private double totalPrice;

    private String status;

    private Date orderDate;

    // ✅ One-to-many relationship with items
    @OneToMany(cascade = CascadeType.ALL)
    private List<OrderItem> items;
}