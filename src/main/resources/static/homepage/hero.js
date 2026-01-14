/* ===========================
   HERO SECTION
   =========================== */

function createHeroSection() {
  const heroSection = document.getElementById("hero-section");

  // Get the hero description from the data attribute (from backend)
  const heroDescription = heroSection.dataset.heroDescription ||
    "Turn your product ideas into market-ready and modern reliable software with the speed to scale and consistency every project deserves.";

  heroSection.className = "hero-section";
  heroSection.innerHTML = `
        <div class="hero-background-gradient">
            <img src="Images/gradient Vector.svg" alt="">
        </div>
        
        <div class="container">
            <div class="hero-content">
                <div class="hero-text">
                    <h1>
                        We help <span class="highlight-purple">Start-ups</span><br>
                        <span class="code-icon">&lt;/&gt;</span> <span class="highlight-purple">Build</span><br>
                        better <span class="highlight-blue">MVPs</span><br>
                        that just works.
                    </h1>
                    
                    <!-- Form wrapper for hero description -->
                    <form action="/update-hero-description" method="POST" id="hero-description-form" style="position: relative; display: inline-block;">
                        <div class="hero-description-wrapper">
                            <p class="hero-description" id="hero-description-display">
                                ${heroDescription}
                            </p>

                            <textarea
                                name="heroDescription"
                                id="hero-description-textarea"
                                class="hero-description-textarea"
                                style="display: none;"
                                rows="3"
                            >${heroDescription}</textarea>

                            <button type="button" class="edit-icon-btn" id="edit-description-btn" title="Edit description" style="
                                position: absolute;
                                top: -10px;
                                right: -40px;
                                background: #6c5ce7;
                                border: none;
                                border-radius: 50%;
                                width: 32px;
                                height: 32px;
                                cursor: pointer;
                                display: flex;
                                align-items: center;
                                justify-content: center;
                                color: white;
                                font-size: 16px;
                                box-shadow: 0 2px 8px rgba(108, 92, 231, 0.3);
                                transition: all 0.3s ease;
                            ">
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                                    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
                                </svg>
                            </button>

                            <button type="submit" class="save-icon-btn" id="save-description-btn" title="Save changes" style="
                                display: none;
                                position: absolute;
                                top: -10px;
                                right: -40px;
                                background: #10b981;
                                border: none;
                                border-radius: 50%;
                                width: 32px;
                                height: 32px;
                                cursor: pointer;
                                align-items: center;
                                justify-content: center;
                                color: white;
                                font-size: 16px;
                                box-shadow: 0 2px 8px rgba(16, 185, 129, 0.3);
                                transition: all 0.3s ease;
                            ">
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                    <polyline points="20 6 9 17 4 12"></polyline>
                                </svg>
                            </button>
                        </div>
                    </form>

                    <div class="hero-cta">
                        <a href="#contact" class="btn btn-primary btn-hero-cta">
                            <img src="Images/Arrow-Right.svg" alt="" class="btn-icon">
                            <div class="btn-text">
                                <span class="btn-text-small">Ready for a real scale up</span>
                                <span class="btn-text-large">Book a free consultation call</span>
                            </div>
                        </a>
                    </div>
                </div>
                
                <div class="hero-image-container">
                    <div class="hero-image-wrapper">
                        <img src="Images/hero image.png" alt="Just-Java Team Member">
                    </div>
                </div>
            </div>
            
            <!-- Services Cards Grid -->
            <div class="services-cards-grid">
                <!-- CoreCare Card -->
                <div class="product-card">
                    <img src="Images/tag.svg" alt="" class="product-card-badge">

                    <div class="product-card-header">
                        <div class="product-card-icon">
                            <img src="Images/settings.svg" alt="CoreCare Icon">
                        </div>
                        <h3 class="product-card-title">CoreCare<sup>TM</sup></h3>
                    </div>
                    
                    <p class="product-card-subtitle">Our fleet launch System</p>
                </div>
                
                <!-- DeliveryOS Card -->
                <div class="product-card">
                    <img src="Images/tag.svg" alt="" class="product-card-badge">

                    <div class="product-card-header">
                        <div class="product-card-icon">
                            <img src="Images/refresh.svg" alt="DeliveryOS Icon">
                        </div>
                        <h3 class="product-card-title">DeliveryOS</h3>
                    </div>
                    
                    <p class="product-card-subtitle">Our step by step delivery process</p>
                </div>
            </div>
        </div>
    `;
}

// Initialize hero section on page load
createHeroSection();

// Make hero description editable
function makeHeroDescriptionEditable() {
  // Find the hero description paragraph and edit button
  const heroDescription = document.querySelector(".hero-description");
  const editButton = document.querySelector(".edit-icon-btn");

  // When someone clicks on the edit icon button
  editButton.addEventListener("click", function () {
    // Save the current text before editing
    const currentText = heroDescription.textContent;

    // Create a textarea (input box) for editing
    const textarea = document.createElement("textarea");
    textarea.value = currentText;
    textarea.className = "hero-description-edit";
    textarea.style.width = "100%";
    textarea.style.minHeight = "100px";
    textarea.style.fontSize = "1.1rem";
    textarea.style.padding = "10px";
    textarea.style.border = "2px solid #6c5ce7";
    textarea.style.borderRadius = "8px";
    textarea.style.fontFamily = "inherit";
    textarea.style.lineHeight = "1.8";

    // Create a Save button
    const saveButton = document.createElement("button");
    saveButton.textContent = "Save";
    saveButton.style.marginTop = "10px";
    saveButton.style.padding = "10px 20px";
    saveButton.style.background = "#6c5ce7";
    saveButton.style.color = "white";
    saveButton.style.border = "none";
    saveButton.style.borderRadius = "8px";
    saveButton.style.cursor = "pointer";
    saveButton.style.fontWeight = "600";

    // Replace the paragraph with the textarea
    heroDescription.style.display = "none";
    heroDescription.parentElement.insertBefore(textarea, heroDescription);
    heroDescription.parentElement.insertBefore(saveButton, heroDescription);

    // Focus on the textarea so user can start typing
    textarea.focus();

    // When Save button is clicked
    saveButton.addEventListener("click", function () {
      // Get the new text from textarea
      const newText = textarea.value;

      // Update the paragraph with new text
      heroDescription.textContent = newText;

      // Remove the textarea and save button
      textarea.remove();
      saveButton.remove();

      // Show the paragraph again
      heroDescription.style.display = "block";
    });
  });
}

// Initialize hero section on page load
createHeroSection();

// Add edit functionality after hero section is created
setTimeout(() => {
  const editBtn = document.getElementById('edit-description-btn');
  const saveBtn = document.getElementById('save-description-btn');
  const displayText = document.getElementById('hero-description-display');
  const textarea = document.getElementById('hero-description-textarea');

  // Edit button click - show textarea, hide display text
  editBtn.addEventListener('click', function() {
    displayText.style.display = 'none';
    textarea.style.display = 'block';
    textarea.style.width = '100%';
    textarea.style.padding = '12px';
    textarea.style.fontSize = '1.1rem';
    textarea.style.border = '2px solid #6c5ce7';
    textarea.style.borderRadius = '8px';
    textarea.style.fontFamily = 'inherit';
    textarea.style.lineHeight = '1.8';
    textarea.style.resize = 'vertical';

    editBtn.style.display = 'none';
    saveBtn.style.display = 'flex';

    textarea.focus();
  });

  // Form will submit and POST to backend, then redirect
  // The console will log the data!
}, 100);
