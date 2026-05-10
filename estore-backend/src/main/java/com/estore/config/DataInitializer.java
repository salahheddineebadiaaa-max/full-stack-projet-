package com.estore.config;

import com.estore.catalog.entity.Category;
import com.estore.catalog.entity.Product;
import com.estore.catalog.repository.CategoryRepository;
import com.estore.catalog.repository.ProductRepository;
import com.estore.customer.entity.Profile;
import com.estore.customer.entity.User;
import com.estore.customer.repository.ProfileRepository;
import com.estore.customer.repository.UserRepository;
import com.estore.inventory.entity.Inventory;
import com.estore.inventory.repository.InventoryRepository;
import com.estore.review.document.Review;
import com.estore.review.repository.ReviewRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.time.LocalDateTime;

@Component
@RequiredArgsConstructor
public class DataInitializer implements CommandLineRunner {

    private final UserRepository userRepository;
    private final ProfileRepository profileRepository;
    private final CategoryRepository categoryRepository;
    private final ProductRepository productRepository;
    private final InventoryRepository inventoryRepository;
    private final ReviewRepository reviewRepository;

    @Override
    public void run(String... args) {
        if (userRepository.count() > 0) {
            return;
        }

        // ===== Utilisateurs =====
        User user1 = userRepository.save(User.builder()
                .firstName("Ahmed").lastName("Benali").email("ahmed@estore.com").password("password123").build());
        profileRepository.save(Profile.builder().user(user1).phone("0612345678").address("12 Rue Hassan II").city("Casablanca").country("Maroc").build());

        User user2 = userRepository.save(User.builder()
                .firstName("Fatima").lastName("Zahra").email("fatima@estore.com").password("password123").build());
        profileRepository.save(Profile.builder().user(user2).phone("0698765432").address("45 Bd Mohammed V").city("Rabat").country("Maroc").build());

        // ===== Catégories =====
        Category catInfo = categoryRepository.save(Category.builder().name("Informatique").description("Ordinateurs, accessoires et périphériques").build());
        Category catLivres = categoryRepository.save(Category.builder().name("Livres").description("Livres et manuels").build());
        Category catSport = categoryRepository.save(Category.builder().name("Sport").description("Équipements et vêtements sportifs").build());
        Category catElectro = categoryRepository.save(Category.builder().name("Électronique").description("Smartphones, tablettes et gadgets").build());

        // ===== Produits + Stock =====
        Product p1 = productRepository.save(Product.builder().name("Laptop HP Pavilion").description("Ordinateur portable 15.6 pouces, 8Go RAM, 256Go SSD").price(7500.0).imageUrl("https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400").category(catInfo).build());
        inventoryRepository.save(Inventory.builder().product(p1).quantity(25).build());

        Product p2 = productRepository.save(Product.builder().name("Souris Logitech MX").description("Souris sans fil ergonomique").price(450.0).imageUrl("https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400").category(catInfo).build());
        inventoryRepository.save(Inventory.builder().product(p2).quantity(50).build());

        Product p3 = productRepository.save(Product.builder().name("Clavier Mécanique RGB").description("Clavier gaming mécanique rétroéclairé").price(680.0).imageUrl("https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?w=400").category(catInfo).build());
        inventoryRepository.save(Inventory.builder().product(p3).quantity(30).build());

        Product p4 = productRepository.save(Product.builder().name("Clean Code").description("Robert C. Martin - Guide pratique du code propre").price(320.0).imageUrl("https://images.unsplash.com/photo-1532012197267-da84d127e765?w=400").category(catLivres).build());
        inventoryRepository.save(Inventory.builder().product(p4).quantity(15).build());

        Product p5 = productRepository.save(Product.builder().name("Design Patterns").description("Gang of Four - Patterns de conception").price(380.0).imageUrl("https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400").category(catLivres).build());
        inventoryRepository.save(Inventory.builder().product(p5).quantity(10).build());

        Product p6 = productRepository.save(Product.builder().name("Ballon Adidas").description("Ballon de football officiel taille 5").price(250.0).imageUrl("https://images.unsplash.com/photo-1614632537423-1e6c2e7e0aab?w=400").category(catSport).build());
        inventoryRepository.save(Inventory.builder().product(p6).quantity(40).build());

        Product p7 = productRepository.save(Product.builder().name("Tapis de Yoga").description("Tapis antidérapant 6mm").price(180.0).imageUrl("https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=400").category(catSport).build());
        inventoryRepository.save(Inventory.builder().product(p7).quantity(35).build());

        Product p8 = productRepository.save(Product.builder().name("Samsung Galaxy S24").description("Smartphone 6.2 pouces, 128Go").price(9200.0).imageUrl("https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=400").category(catElectro).build());
        inventoryRepository.save(Inventory.builder().product(p8).quantity(20).build());

        Product p9 = productRepository.save(Product.builder().name("Écouteurs Bluetooth").description("Écouteurs sans fil avec réduction de bruit").price(550.0).imageUrl("https://images.unsplash.com/photo-1590658268037-6bf12f032f55?w=400").category(catElectro).build());
        inventoryRepository.save(Inventory.builder().product(p9).quantity(60).build());

        Product p10 = productRepository.save(Product.builder().name("Tablette iPad Air").description("Apple iPad Air 10.9 pouces, 64Go").price(6800.0).imageUrl("https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400").category(catElectro).build());
        inventoryRepository.save(Inventory.builder().product(p10).quantity(12).build());

        // ===== Avis MongoDB =====
        reviewRepository.save(Review.builder().productId(p1.getId()).userId(user1.getId()).authorName("Ahmed Benali").rating(5).comment("Excellent laptop, très performant pour le développement.").createdAt(LocalDateTime.now().minusDays(5)).build());
        reviewRepository.save(Review.builder().productId(p1.getId()).userId(user2.getId()).authorName("Fatima Zahra").rating(4).comment("Bon rapport qualité/prix, batterie correcte.").createdAt(LocalDateTime.now().minusDays(3)).build());
        reviewRepository.save(Review.builder().productId(p4.getId()).userId(user1.getId()).authorName("Ahmed Benali").rating(5).comment("Un incontournable pour tout développeur.").createdAt(LocalDateTime.now().minusDays(10)).build());
        reviewRepository.save(Review.builder().productId(p8.getId()).userId(user2.getId()).authorName("Fatima Zahra").rating(4).comment("Très bon smartphone, caméra exceptionnelle.").createdAt(LocalDateTime.now().minusDays(1)).build());

        System.out.println("=== Données de démonstration chargées avec succès ===");
    }
}
