package com.estore.inventory.service;

import com.estore.catalog.entity.Product;
import com.estore.catalog.repository.ProductRepository;
import com.estore.inventory.entity.Inventory;
import com.estore.inventory.repository.InventoryRepository;
import com.estore.shared.exception.InsufficientStockException;
import com.estore.shared.exception.ResourceNotFoundException;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class InventoryService {

    private final InventoryRepository inventoryRepository;
    private final ProductRepository productRepository;

    public Inventory getByProductId(Long productId) {
        return inventoryRepository.findByProductId(productId)
                .orElseThrow(() -> new ResourceNotFoundException("Stock introuvable pour le produit: " + productId));
    }

    @Transactional
    public Inventory setStock(Long productId, Integer quantity) {
        Product product = productRepository.findById(productId)
                .orElseThrow(() -> new ResourceNotFoundException("Produit introuvable avec l'id: " + productId));

        Inventory inventory = inventoryRepository.findByProductId(productId)
                .orElseGet(() -> {
                    Inventory inv = new Inventory();
                    inv.setProduct(product);
                    return inv;
                });

        inventory.setQuantity(quantity);
        return inventoryRepository.save(inventory);
    }

    @Transactional
    public void decreaseStock(Long productId, int quantity) {
        Inventory inventory = getByProductId(productId);
        if (inventory.getQuantity() < quantity) {
            throw new InsufficientStockException(
                    "Stock insuffisant pour le produit " + productId +
                    ". Disponible: " + inventory.getQuantity() + ", demandé: " + quantity);
        }
        inventory.setQuantity(inventory.getQuantity() - quantity);
        inventoryRepository.save(inventory);
    }

    public boolean isAvailable(Long productId, int quantity) {
        try {
            Inventory inventory = getByProductId(productId);
            return inventory.getQuantity() >= quantity;
        } catch (ResourceNotFoundException e) {
            return false;
        }
    }
}
