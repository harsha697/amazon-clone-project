package com.amazonclone.project.service;

import com.amazonclone.project.model.Order;
import com.amazonclone.project.model.OrderItem;
import com.amazonclone.project.repository.OrderRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.Date;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class OrderService {

    @Autowired
    private OrderRepository orderRepo;

    // Place order (maps items including image)
    public Order placeOrder(Order orderRequest) {
        Order order = new Order();
        order.setUserId(orderRequest.getUserId());
        order.setTotalPrice(orderRequest.getTotalPrice());
        order.setStatus("COMPLETED"); // simulated payment success
        order.setOrderDate(new Date());

        List<OrderItem> items = orderRequest.getItems().stream().map(itemDto -> {
            OrderItem item = new OrderItem();
            item.setProductName(itemDto.getProductName());
            item.setPrice(itemDto.getPrice());
            item.setQuantity(itemDto.getQuantity());
            item.setImage(itemDto.getImage()); // save image
            return item;
        }).collect(Collectors.toList());

        order.setItems(items);
        return orderRepo.save(order);
    }

    public List<Order> getOrdersByUser(Long userId) {
        return orderRepo.findByUserId(userId);
    }

    // ✅ Delete a single order by ID
    public void deleteOrder(Long orderId) {
        orderRepo.deleteById(orderId);
    }

    // ✅ Delete all orders of a user
    public void deleteAllOrdersForUser(Long userId) {
        List<Order> orders = orderRepo.findByUserId(userId);
        orderRepo.deleteAll(orders);
    }
}