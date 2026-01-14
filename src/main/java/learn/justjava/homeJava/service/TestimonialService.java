package learn.justjava.homeJava.service;

import learn.justjava.homeJava.model.Testimonial;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

@Service
public class TestimonialService {

    // In-memory storage for now (you can replace with database later)
    private List<Testimonial> testimonials = new ArrayList<>();
    private Long nextId = 1L;

    public TestimonialService() {
        // Initialize with some sample data
        testimonials.add(new Testimonial(
            nextId++,
            "SUARAU UTHMAN",
            "founder Ripplflow",
            "Google",
            "Just-Java helped us build our MVP in record time. Their expertise in both design and development is unmatched!",
            "Images/testimonial.png",
            5
        ));

        testimonials.add(new Testimonial(
            nextId++,
            "Michael William",
            "Founder",
            "FinTech Solutions",
            "The team at Just-Java transformed our ideas into a beautiful, functional product. Highly recommend!",
            "Images/testimonial.png",
            5
        ));

        testimonials.add(new Testimonial(
            nextId++,
            "Emily Rodriguez",
            "Product Manager",
            "StartUp Labs",
            "Working with Just-Java was a game-changer for our startup. They delivered quality and speed.",
            "Images/testimonial.png",
            5
        ));
    }

    // Get all testimonials
    public List<Testimonial> getAllTestimonials() {
        return new ArrayList<>(testimonials);
    }

    // Get testimonial by ID
    public Optional<Testimonial> getTestimonialById(Long id) {
        return testimonials.stream()
                .filter(t -> t.getId().equals(id))
                .findFirst();
    }

    // Add new testimonial
    public Testimonial addTestimonial(Testimonial testimonial) {
        testimonial.setId(nextId++);
        testimonials.add(testimonial);
        return testimonial;
    }

    // Update testimonial
    public Optional<Testimonial> updateTestimonial(Long id, Testimonial updatedTestimonial) {
        Optional<Testimonial> existingTestimonial = getTestimonialById(id);

        if (existingTestimonial.isPresent()) {
            Testimonial testimonial = existingTestimonial.get();
            testimonial.setName(updatedTestimonial.getName());
            testimonial.setPosition(updatedTestimonial.getPosition());
            testimonial.setCompany(updatedTestimonial.getCompany());
            testimonial.setTestimonialText(updatedTestimonial.getTestimonialText());
            testimonial.setImageUrl(updatedTestimonial.getImageUrl());
            testimonial.setRating(updatedTestimonial.getRating());
            return Optional.of(testimonial);
        }

        return Optional.empty();
    }

    // Delete testimonial
    public boolean deleteTestimonial(Long id) {
        return testimonials.removeIf(t -> t.getId().equals(id));
    }
}

