package com.estore.shopping.service;

import com.estore.catalog.entity.Product;
import com.estore.catalog.repository.ProductRepository;
import com.estore.customer.entity.User;
import com.estore.customer.repository.UserRepository;
import com.estore.inventory.service.InventoryService;
import com.estore.shared.exception.BadRequestException;
import com.estore.shared.exception.ResourceNotFoundException;
import com.estore.shopping.dto.*;
import com.estore.shopping.entity.Cart;
import com.estore.shopping.entity.CartItem;
import com.estore.shopping.repository.CartItemRepository;
import com.estore.shopping.repository.CartRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class CartService {

    private final CartRepository cartRepository;
    private final CartItemRepository cartItemRepository;
    private final ProductRepository productRepository;
    private final UserRepository userRepository;
    private final InventoryService inventoryService;

    public CartDto getCartByUserId(Long userId) {
        Cart cart = getOrCreateCart(userId);
        return toCartDto(cart);
    }

    @Transactional
    public CartDto addToCart(AddToCartRequest request) {
        Product product = productRepository.findById(request.getProductId())
                .orElseThrow(() -> new ResourceNotFoundException("Produit introuvable avec l'id: " + request.getProductId()));

        if (!inventoryService.isAvailable(request.getProductId(), request.getQuantity())) {
            throw new BadRequestException("Stock insuffisant pour le produit: " + product.getName());
        }

        Cart cart = getOrCreateCart(request.getUserId());

        CartItem existingItem = cartItemRepository.findByCartIdAndProductId(cart.getId(), request.getProductId())
                .orElse(null);

        if (existingItem != null) {
            existingItem.setQuantity(existingItem.getQuantity() + request.getQuantity());
            cartItemRepository.save(existingItem);
        } else {
            CartItem item = CartItem.builder()
                    .cart(cart)
                    .product(product)
                    .quantity(request.getQuantity())
                    .unitPrice(product.getPrice())
                    .build();
            cart.getItems().add(item);
            cartItemRepository.save(item);
        }

        return toCartDto(cartRepository.findById(cart.getId()).get());
    }

    @Transactional
    public CartDto updateCartItem(UpdateCartItemRequest request) {
        CartItem item = cartItemRepository.findById(request.getItemId())
                .orElseThrow(() -> new ResourceNotFoundException("Ligne de panier introuvable avec l'id: " + request.getItemId()));

        if (!inventoryService.isAvailable(item.getProduct().getId(), request.getQuantity())) {
            throw new BadRequestException("Stock insuffisant pour le produit: " + item.getProduct().getName());
        }

        item.setQuantity(request.getQuantity());
        cartItemRepository.save(item);

        return toCartDto(cartRepository.findById(item.getCart().getId()).get());
    }

    @Transactional
    public CartDto removeCartItem(Long itemId) {
        CartItem item = cartItemRepository.findById(itemId)
                .orElseThrow(() -> new ResourceNotFoundException("Ligne de panier introuvable avec l'id: " + itemId));
        Long cartId = item.getCart().getId();
        cartItemRepository.delete(item);

        Cart cart = cartRepository.findById(cartId).get();
        cart.getItems().remove(item);
        return toCartDto(cart);
    }

    @Transactional
    public void clearCart(Long userId) {
        Cart cart = cartRepository.findByUserId(userId).orElse(null);
        if (cart != null) {
            cart.getItems().clear();
            cartRepository.save(cart);
        }
    }

    public Cart getOrCreateCart(Long userId) {
        return cartRepository.findByUserId(userId)
                .orElseGet(() -> {
                    User user = userRepository.findById(userId)
                            .orElseThrow(() -> new ResourceNotFoundException("Utilisateur introuvable avec l'id: " + userId));
                    Cart newCart = Cart.builder().user(user).build();
                    return cartRepository.save(newCart);
                });
    }

    private CartDto toCartDto(Cart cart) {
        var items = cart.getItems().stream().map(item ->
                CartItemDto.builder()
                        .id(item.getId())
                        .productId(item.getProduct().getId())
                        .productName(item.getProduct().getName())
                        .productImageUrl(item.getProduct().getImageUrl())
                        .quantity(item.getQuantity())
                        .unitPrice(item.getUnitPrice())
                        .subtotal(item.getUnitPrice() * item.getQuantity())
                        .build()
        ).collect(Collectors.toList());

        double total = items.stream().mapToDouble(CartItemDto::getSubtotal).sum();

        return CartDto.builder()
                .id(cart.getId())
                .userId(cart.getUser().getId())
                .createdAt(cart.getCreatedAt())
                .items(items)
                .totalAmount(total)
                .build();
    }
}
