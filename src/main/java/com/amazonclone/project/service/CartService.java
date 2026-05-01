package com.amazonclone.project.service;

import com.amazonclone.project.model.CartItem;
import com.amazonclone.project.repository.CartItemRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class CartService {

    @Autowired
    private CartItemRepository cartRepo;

    public List<CartItem> getCartByUser(Long userId) {
        return cartRepo.findByUserId(userId);
    }

    public CartItem addToCart(CartItem item) {
        return cartRepo.save(item);
    }

    public void removeFromCart(Long id) {
        cartRepo.deleteById(id);
    }
}