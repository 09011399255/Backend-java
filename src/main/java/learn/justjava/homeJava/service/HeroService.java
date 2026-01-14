package learn.justjava.homeJava.service;

import org.springframework.stereotype.Service;

@Service
public class HeroService {

    // Store the hero description (in-memory for now)
    private String heroDescription = "Turn your product ideas into market-ready and modern reliable software with the speed to scale and consistency every project deserves.";

    // Get current description
    public String getHeroDescription() {
        return heroDescription;
    }

    // Update description
    public void updateHeroDescription(String newDescription) {
        this.heroDescription = newDescription;
        System.out.println("💾 Hero description updated in service!");
        System.out.println("New value: " + newDescription);
    }
}

