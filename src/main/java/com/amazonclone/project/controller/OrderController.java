package com.amazonclone.project.controller;

import com.amazonclone.project.model.Order;
import com.amazonclone.project.service.OrderService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/api/orders")
public class OrderController {

    @Autowired
    private OrderService orderService;

    // Place order
    @PostMapping("/checkout")
    public Order placeOrder(@RequestBody Order order) {
        return orderService.placeOrder(order);
    }

    // Get orders by userId
    @GetMapping("/user/{userId}")
    public List<Order> getOrders(@PathVariable Long userId) {
        return orderService.getOrdersByUser(userId);
    }

    // ✅ Delete single order
    @DeleteMapping("/{orderId}")
    public void deleteOrder(@PathVariable Long orderId) {
        orderService.deleteOrder(orderId);
    }

    // ✅ Clear all orders for a user
    @DeleteMapping("/user/{userId}")
    public void clearOrders(@PathVariable Long userId) {
        orderService.deleteAllOrdersForUser(userId);
    }
}