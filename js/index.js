

window.addEventListener("load", function () {
  const n = [
    {
      name: "Creamy Spaghetti Carbonara",
      description:
        "A classic Italian pasta dish with eggs, cheese, and pancetta",
      image:
        "gourmet spaghetti carbonara pasta dish, professional food photography, appetizing",
      imgCover:
        "https://images.unsplash.com/photo-1612874742237-6526221588e3?q=80&w=800&auto=format&fit=crop",
      prepTime: "15 min",
      cookTime: "20 min",
      totalTime: 35,
      servings: "4 people",
      difficulty: "Easy",
      category: "Italian",
      ratingsAverage: 4.8,
      ratingsQuantity: 234,
      ingredients: [
        "400g spaghetti pasta",
        "200g pancetta or guanciale, diced",
        "4 large eggs",
        "100g Pecorino Romano cheese, grated",
        "50g Parmesan cheese, grated",
        "Freshly ground black pepper",
        "Salt for pasta water",
      ],
      instructions: [
        "Bring a large pot of salted water to boil. Cook spaghetti according to package directions until al dente.",
        "While pasta cooks, heat a large skillet over medium heat. Add diced pancetta and cook until crispy, about 5-7 minutes.",
        "In a bowl, whisk together eggs, grated Pecorino Romano, and Parmesan cheese. Add plenty of freshly ground black pepper.",
        "Reserve 1 cup of pasta cooking water before draining. Drain pasta and immediately add to the skillet with pancetta.",
        "Remove skillet from heat. Quickly pour in egg mixture while tossing pasta vigorously. Add reserved pasta water as needed to create a creamy sauce.",
        "Serve immediately with extra cheese and black pepper on top. Enjoy your authentic carbonara!",
      ],
      nutrition: {
        calories: "520 kcal",
        protein: "28g",
        carbs: "62g",
        fat: "18g",
        fiber: "3g",
        sodium: "680mg",
      },
      tips: [
        "Use room temperature eggs for a smoother sauce consistency",
        "Work quickly when mixing eggs with hot pasta to avoid scrambling",
        "Reserve extra pasta water - it's the secret to perfect creaminess",
        "Freshly grated cheese makes all the difference in flavor",
        "Never add cream - authentic carbonara is made with eggs only",
      ],
    },
    {
      name: "Honey Garlic Salmon",
      description: "Pan-seared salmon with a sweet and savory glaze",
      image:
        "honey garlic salmon with vegetables, gourmet presentation, food photography",
      imgCover:
        "https://images.unsplash.com/photo-1467003909585-2f8a72700288?q=80&w=800&auto=format&fit=crop",
      prepTime: "10 min",
      cookTime: "15 min",
      totalTime: 25,
      servings: "2 people",
      difficulty: "Easy",
      category: "Seafood",
      ratingsAverage: 4.9,
      ratingsQuantity: 187,
      ingredients: [
        "2 salmon fillets (6oz each)",
        "3 tablespoons honey",
        "2 tablespoons soy sauce",
        "4 cloves garlic, minced",
        "1 tablespoon olive oil",
        "1 teaspoon fresh ginger, grated",
        "Sesame seeds for garnish",
        "Green onions, sliced",
      ],
      instructions: [
        "Pat salmon fillets dry with paper towels. Season with salt and pepper.",
        "In a small bowl, whisk together honey, soy sauce, minced garlic, and grated ginger.",
        "Heat olive oil in a large skillet over medium-high heat.",
        "Place salmon fillets skin-side up in the pan. Cook for 4-5 minutes until golden.",
        "Flip salmon and pour honey garlic sauce over the top. Cook for another 4-5 minutes.",
        "Garnish with sesame seeds and sliced green onions. Serve with steamed vegetables or rice.",
      ],
      nutrition: {
        calories: "380 kcal",
        protein: "35g",
        carbs: "28g",
        fat: "14g",
        fiber: "0g",
        sodium: "720mg",
      },
      tips: [
        "Don't overcook salmon - it should be slightly pink in the center",
        "Use wild-caught salmon for best flavor and nutrition",
        "Let the sauce caramelize slightly for deeper flavor",
        "Pair with steamed broccoli or asparagus for a complete meal",
      ],
    },
    {
      name: "Thai Green Curry",
      description:
        "Vibrant and aromatic curry with vegetables and coconut milk",
      image:
        "thai green curry with vegetables, vibrant and aromatic, asian cuisine, food photography",
      imgCover:
        "https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?q=80&w=800&auto=format&fit=crop",
      prepTime: "15 min",
      cookTime: "25 min",
      totalTime: 40,
      servings: "4 people",
      difficulty: "Intermediate",
      category: "Asian",
      ratingsAverage: 4.7,
      ratingsQuantity: 312,
      ingredients: [
        "2 tablespoons green curry paste",
        "400ml coconut milk",
        "300g chicken breast, sliced",
        "1 red bell pepper, sliced",
        "100g green beans",
        "1 eggplant, cubed",
        "2 tablespoons fish sauce",
        "1 tablespoon palm sugar",
        "Fresh Thai basil leaves",
      ],
      instructions: [
        "Heat a large pot or wok over medium heat. Add curry paste and cook for 1 minute until fragrant.",
        "Add half the coconut milk and stir to combine with the curry paste.",
        "Add sliced chicken and cook until no longer pink, about 5 minutes.",
        "Add remaining coconut milk, vegetables, fish sauce, and palm sugar.",
        "Simmer for 15-20 minutes until vegetables are tender and sauce has thickened.",
        "Stir in fresh Thai basil leaves. Serve hot with jasmine rice.",
      ],
      nutrition: {
        calories: "420 kcal",
        protein: "26g",
        carbs: "22g",
        fat: "26g",
        fiber: "5g",
        sodium: "890mg",
      },
      tips: [
        "Adjust spice level by using more or less curry paste",
        "Add vegetables in stages based on cooking time needed",
        "Fresh Thai basil is essential for authentic flavor",
        "Use full-fat coconut milk for richest, creamiest sauce",
      ],
    },
    {
      name: "Classic Beef Burger",
      description: "Juicy homemade burger with all the fixings",
      image:
        "gourmet beef burger with lettuce tomato cheese, professional food photography",
      imgCover:
        "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=800&auto=format&fit=crop",
      prepTime: "15 min",
      cookTime: "20 min",
      totalTime: 35,
      servings: "4 people",
      difficulty: "Easy",
      category: "American",
      ratingsAverage: 4.6,
      ratingsQuantity: 421,
      ingredients: [
        "500g ground beef (80/20)",
        "4 burger buns",
        "4 slices cheddar cheese",
        "Lettuce leaves",
        "Tomato slices",
        "Red onion, sliced",
        "Pickles",
        "Burger sauce or condiments",
      ],
      instructions: [
        "Divide ground beef into 4 equal portions. Form into patties, making a small indent in the center.",
        "Season patties generously with salt and pepper on both sides.",
        "Heat a grill or skillet over high heat. Cook patties for 4-5 minutes per side for medium.",
        "Add cheese slices in the last minute of cooking and cover to melt.",
        "Toast burger buns lightly on the grill or in a pan.",
        "Assemble burgers with lettuce, tomato, onion, pickles, and your favorite sauce.",
      ],
      nutrition: {
        calories: "650 kcal",
        protein: "38g",
        carbs: "42g",
        fat: "35g",
        fiber: "2g",
        sodium: "920mg",
      },
      tips: [
        "Don't press down on burgers while cooking - keeps them juicy",
        "Make indent in center to prevent burger from puffing up",
        "Let patties rest for 2-3 minutes before serving",
        "Toast buns for better texture and flavor",
      ],
    },
    {
      name: "Mediterranean Quinoa Bowl",
      description: "Healthy bowl with quinoa, vegetables, and tahini dressing",
      image:
        "mediterranean quinoa bowl with vegetables and tahini, healthy food, colorful presentation",
      imgCover:
        "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=800&auto=format&fit=crop",
      prepTime: "20 min",
      cookTime: "35 min",
      totalTime: 55,
      servings: "2 people",
      difficulty: "Easy",
      category: "Mediterranean",
      ratingsAverage: 4.5,
      ratingsQuantity: 156,
      ingredients: [
        "1 cup quinoa",
        "Cherry tomatoes, halved",
        "Cucumber, diced",
        "Red onion, sliced",
        "Kalamata olives",
        "Feta cheese, crumbled",
        "Fresh parsley",
        "Tahini dressing",
      ],
      instructions: [
        "Rinse quinoa thoroughly. Cook according to package directions, usually 15 minutes.",
        "While quinoa cooks, prepare all vegetables and set aside.",
        "For tahini dressing: mix tahini, lemon juice, garlic, and water until smooth.",
        "Fluff cooked quinoa with a fork and let cool slightly.",
        "Arrange quinoa in bowls. Top with tomatoes, cucumber, onion, and olives.",
        "Sprinkle with feta cheese and fresh parsley. Drizzle with tahini dressing.",
      ],
      nutrition: {
        calories: "480 kcal",
        protein: "18g",
        carbs: "58g",
        fat: "20g",
        fiber: "10g",
        sodium: "540mg",
      },
      tips: [
        "Rinse quinoa well to remove bitter coating",
        "Let quinoa cool before adding fresh ingredients",
        "Make extra tahini dressing - it keeps well in the fridge",
        "Add grilled chicken or chickpeas for extra protein",
      ],
    },
    {
      name: "Chicken Tikka Masala",
      description: "Rich and creamy Indian curry with tender chicken pieces",
      image:
        "chicken tikka masala curry with rice, indian food, professional photography",
      imgCover:
        "https://images.unsplash.com/photo-1565557623262-b51c2513a641?q=80&w=800&auto=format&fit=crop",
      prepTime: "20 min",
      cookTime: "30 min",
      totalTime: 50,
      servings: "4 people",
      difficulty: "Intermediate",
      category: "Asian",
      ratingsAverage: 4.7,
      ratingsQuantity: 389,
      ingredients: [
        "600g chicken breast, cubed",
        "1 cup plain yogurt",
        "2 tablespoons tikka masala paste",
        "400ml coconut cream",
        "1 onion, diced",
        "4 cloves garlic, minced",
        "2 tablespoons ginger, grated",
        "400g canned tomatoes",
        "Fresh cilantro for garnish",
      ],
      instructions: [
        "Marinate chicken in half the yogurt and 1 tablespoon tikka paste for at least 30 minutes.",
        "Heat oil in a large pan, cook marinated chicken until browned. Remove and set aside.",
        "In the same pan, sauté onion until soft. Add garlic and ginger, cook for 1 minute.",
        "Add remaining tikka paste and canned tomatoes. Simmer for 10 minutes.",
        "Stir in coconut cream and remaining yogurt. Add chicken back to the pan.",
        "Simmer for 15 minutes until sauce thickens. Garnish with cilantro and serve with rice.",
      ],
      nutrition: {
        calories: "450 kcal",
        protein: "38g",
        carbs: "24g",
        fat: "22g",
        fiber: "4g",
        sodium: "760mg",
      },
      tips: [
        "Marinate chicken overnight for deeper flavor",
        "Use full-fat coconut cream for richest sauce",
        "Adjust spice level by varying the tikka paste amount",
        "Serve with naan bread and basmati rice",
      ],
    },
  ];

  let s = -1;
  function getRandomRecipe() {
    if (n.length <= 1) return n[0];
    let e;
    do {
      e = Math.floor(Math.random() * n.length);
    } while (e === s);
    return ((s = e), n[e]);
  }

  function updateDOM(e) {
    document.getElementById("recipe-name").textContent = e.name;
    document.getElementById("recipe-description").textContent = e.description;

    const img = document.getElementById("recipe-image");
    if (img && e.imgCover) {
      img.src = e.imgCover;
      img.alt = e.name;
    }

    
    document.getElementById("prep-time").textContent = e.prepTime;
    document.getElementById("cook-time").textContent = e.cookTime;
    document.getElementById("servings").textContent = e.servings;
    document.getElementById("difficulty").textContent = e.difficulty;
    document.getElementById("category").textContent = e.category;

  
    document.getElementById("calories").textContent = e.nutrition.calories;
    document.getElementById("protein").textContent = e.nutrition.protein;
    document.getElementById("carbs").textContent = e.nutrition.carbs;
    document.getElementById("fat").textContent = e.nutrition.fat;
    document.getElementById("fiber").textContent = e.nutrition.fiber;
    document.getElementById("sodium").textContent = e.nutrition.sodium;

    const ingredientsList = document.getElementById("ingredients-list");
    if (ingredientsList) {
      ingredientsList.innerHTML = "";
      e.ingredients.forEach((m, o) => {
        const li = document.createElement("li");
        li.className = "d-flex align-items-start mb-3";
        li.innerHTML = `
                    <div class="rounded-circle d-flex align-items-center justify-content-center text-white fw-bold mt-1 me-3 flex-shrink-0" style="background-color: #f97316; width: 24px; height: 24px; font-size: 0.75rem;">${o + 1}</div>
                    <span class="text-secondary">${m}</span>
                `;
        ingredientsList.appendChild(li);
      });
    }

    const instructionsList = document.getElementById("instructions-list");
    if (instructionsList) {
      instructionsList.innerHTML = "";
      e.instructions.forEach((m, o) => {
        const li = document.createElement("li");
        li.className = "d-flex align-items-center mb-4";
        li.innerHTML = `
                    <div class="bdc d-flex align-items-center justify-content-center text-white fw-bold mt-1 me-3 flex-shrink-0" style="background-color: #f97316; width: 48px; height: 48px; font-size: 1.2rem;">${o + 1}</div>
                    <span class="text-secondary">${m}</span>
                `;
        instructionsList.appendChild(li);
      });
    }

    
    const tipsList = document.getElementById("tips-list");
    if (tipsList) {
      tipsList.innerHTML = "";
      e.tips.forEach((m) => {
        const div = document.createElement("div");
        div.className = "d-flex align-items-start p-3 rounded-4 tip-card mb-3";
        div.innerHTML = `
                    <i class="fa-solid fa-circle-check me-3 mt-1 flex-shrink-0" style="color: #f97316;"></i>
                    <p class="mb-0 text-secondary">${m}</p>
                `;
        tipsList.appendChild(div);
      });
    }
  }


  const initialRecipe = getRandomRecipe();
  updateDOM(initialRecipe);

  const refreshBtn = document.getElementById("try-another-btn");
  if (refreshBtn) {
    refreshBtn.addEventListener("click", function () {
      const newRecipe = getRandomRecipe();
      updateDOM(newRecipe);
    });
  }
});
