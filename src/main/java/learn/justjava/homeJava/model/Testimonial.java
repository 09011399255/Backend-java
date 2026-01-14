package learn.justjava.homeJava.model;

public class Testimonial {
    private Long id;
    private String name;
    private String position;
    private String company;
    private String testimonialText;
    private String imageUrl;
    private int rating;

    // Constructors
    public Testimonial() {
    }

    public Testimonial(Long id, String name, String position, String company,
                       String testimonialText, String imageUrl, int rating) {
        this.id = id;
        this.name = name;
        this.position = position;
        this.company = company;
        this.testimonialText = testimonialText;
        this.imageUrl = imageUrl;
        this.rating = rating;
    }

    // Getters and Setters
    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getPosition() {
        return position;
    }

    public void setPosition(String position) {
        this.position = position;
    }

    public String getCompany() {
        return company;
    }

    public void setCompany(String company) {
        this.company = company;
    }

    public String getTestimonialText() {
        return testimonialText;
    }

    public void setTestimonialText(String testimonialText) {
        this.testimonialText = testimonialText;
    }

    public String getImageUrl() {
        return imageUrl;
    }

    public void setImageUrl(String imageUrl) {
        this.imageUrl = imageUrl;
    }

    public int getRating() {
        return rating;
    }

    public void setRating(int rating) {
        this.rating = rating;
    }
}

