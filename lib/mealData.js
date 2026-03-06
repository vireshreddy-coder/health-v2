// lib/mealData.js — Dubai-focused food database with macros

export const mealDatabase = [
  // ── Easy Home ─────────────────────────────────────────────────────────────
  { id: 'yog_bowl',         name: 'Greek Yogurt Bowl (200g + berries)',              category: 'home',     emoji: '🫐', calories: 220, protein: 18, carbs: 26, fat: 4  },
  { id: 'protein_shake_1',  name: 'Protein Shake — 1 scoop, water',                 category: 'home',     emoji: '🥛', calories: 130, protein: 25, carbs: 5,  fat: 2  },
  { id: 'protein_shake_2',  name: 'Protein Shake — 2 scoops, water',                category: 'home',     emoji: '🥛', calories: 260, protein: 50, carbs: 10, fat: 4  },
  { id: 'protein_bread',    name: 'Arabic Protein Bread + Smoked Turkey + Mustard', category: 'home',     emoji: '🥪', calories: 350, protein: 38, carbs: 28, fat: 7  },
  { id: 'eggs_3',           name: 'Eggs x3 (scrambled or boiled)',                  category: 'home',     emoji: '🥚', calories: 210, protein: 18, carbs: 2,  fat: 14 },
  { id: 'cottage_cheese',   name: 'Cottage Cheese (200g)',                           category: 'home',     emoji: '🧀', calories: 160, protein: 24, carbs: 6,  fat: 4  },
  { id: 'yog_choco',        name: 'Greek Yogurt + Dark Choc Shavings (dessert swap)',category: 'home',     emoji: '🍫', calories: 240, protein: 16, carbs: 22, fat: 8  },

  // ── Delivery / Meal Plan ──────────────────────────────────────────────────
  { id: 'calo_chicken',     name: 'Calo — Grilled Chicken & Rice',                  category: 'delivery', emoji: '🍱', calories: 480, protein: 42, carbs: 45, fat: 10 },
  { id: 'calo_hp',          name: 'Calo — High Protein Box',                        category: 'delivery', emoji: '🍱', calories: 510, protein: 50, carbs: 28, fat: 14 },
  { id: 'calo_beef',        name: 'Calo — Lean Beef Bowl',                          category: 'delivery', emoji: '🍱', calories: 530, protein: 48, carbs: 38, fat: 15 },
  { id: 'calo_salad',       name: 'Calo — Protein Salad',                           category: 'delivery', emoji: '🥗', calories: 360, protein: 35, carbs: 18, fat: 14 },

  // ── Indian ────────────────────────────────────────────────────────────────
  { id: 'tandoori_half',    name: 'Tandoori Chicken (half bird)',                   category: 'indian',   emoji: '🍗', calories: 380, protein: 48, carbs: 8,  fat: 14 },
  { id: 'chicken_tikka',    name: 'Chicken Tikka (200g, no rice)',                  category: 'indian',   emoji: '🍗', calories: 320, protein: 45, carbs: 6,  fat: 12 },
  { id: 'dal_rice',         name: 'Dal + Brown Rice (medium portion)',              category: 'indian',   emoji: '🍛', calories: 420, protein: 16, carbs: 68, fat: 6  },
  { id: 'seekh_kebab',      name: 'Seekh Kebab (4 pieces)',                         category: 'indian',   emoji: '🥩', calories: 340, protein: 38, carbs: 4,  fat: 18 },

  // ── Sushi ─────────────────────────────────────────────────────────────────
  { id: 'chicken_roll',     name: 'Chicken Teriyaki Roll (8 pcs)',                  category: 'sushi',    emoji: '🍣', calories: 290, protein: 22, carbs: 38, fat: 6  },
  { id: 'beef_tataki_roll', name: 'Beef Tataki Roll (8 pcs)',                       category: 'sushi',    emoji: '🍣', calories: 310, protein: 20, carbs: 38, fat: 8  },
  { id: 'edamame',          name: 'Edamame (150g)',                                 category: 'sushi',    emoji: '🫘', calories: 150, protein: 12, carbs: 10, fat: 6  },
  { id: 'miso_soup',        name: 'Miso Soup (1 bowl)',                             category: 'sushi',    emoji: '🍵', calories: 50,  protein: 4,  carbs: 6,  fat: 1  },

  // ── Korean BBQ ────────────────────────────────────────────────────────────
  { id: 'bulgogi',          name: 'Korean BBQ — Bulgogi Beef (200g)',               category: 'korean',   emoji: '🥩', calories: 380, protein: 36, carbs: 12, fat: 20 },
  { id: 'kor_chicken',      name: 'Korean BBQ — Grilled Chicken (200g)',            category: 'korean',   emoji: '🍗', calories: 290, protein: 42, carbs: 4,  fat: 10 },
  { id: 'bibimbap',         name: 'Bibimbap (extra chicken, no egg)',               category: 'korean',   emoji: '🍚', calories: 480, protein: 32, carbs: 60, fat: 10 },

  // ── Dave's Hot Chicken ────────────────────────────────────────────────────
  { id: 'dhc_4pc',          name: "Dave's — Chicken Tenders 4pc (no fries)",        category: 'daves',    emoji: '🌶️', calories: 480, protein: 46, carbs: 28, fat: 20 },
  { id: 'dhc_2pc',          name: "Dave's — Chicken Tenders 2pc (no fries)",        category: 'daves',    emoji: '🌶️', calories: 240, protein: 23, carbs: 14, fat: 10 },
  { id: 'dhc_slider',       name: "Dave's — Chicken Slider (single)",               category: 'daves',    emoji: '🌶️', calories: 380, protein: 28, carbs: 38, fat: 14 },

  // ── Hotpot ────────────────────────────────────────────────────────────────
  { id: 'hotpot_beef',      name: 'Hotpot — Lean Beef + Vegetables (est.)',         category: 'hotpot',   emoji: '🫕', calories: 420, protein: 38, carbs: 22, fat: 16 },
  { id: 'hotpot_chicken',   name: 'Hotpot — Chicken + Vegetables (est.)',           category: 'hotpot',   emoji: '🫕', calories: 350, protein: 40, carbs: 20, fat: 10 },

  // ── Snacks / Dessert Swaps ────────────────────────────────────────────────
  { id: 'protein_bar',      name: 'Protein Bar (Quest / RXBar)',                    category: 'snack',    emoji: '🍫', calories: 200, protein: 20, carbs: 22, fat: 7  },
  { id: 'dark_choc',        name: 'Dark Chocolate 85% (30g)',                       category: 'snack',    emoji: '🍫', calories: 165, protein: 2,  carbs: 12, fat: 12 },
  { id: 'almonds',          name: 'Almonds (30g)',                                  category: 'snack',    emoji: '🥜', calories: 174, protein: 6,  carbs: 6,  fat: 15 },
  { id: 'fruit_cup',        name: 'Mixed Fruit Cup (200g)',                         category: 'snack',    emoji: '🍓', calories: 90,  protein: 1,  carbs: 22, fat: 0  },
  { id: 'rice_cakes_pb',    name: 'Rice Cakes + Peanut Butter (2 cakes)',           category: 'snack',    emoji: '🫙', calories: 170, protein: 5,  carbs: 24, fat: 7  },
  { id: 'choc_protein_shake', name: 'Chocolate Protein Shake (1 scoop, water)',    category: 'snack',    emoji: '🍫', calories: 140, protein: 25, carbs: 8,  fat: 3  },
]

export const mealCategories = [
  { id: 'all',      label: 'All Foods' },
  { id: 'home',     label: '🏠 Easy Home' },
  { id: 'delivery', label: '📦 Delivery' },
  { id: 'indian',   label: '🍛 Indian' },
  { id: 'sushi',    label: '🍣 Sushi' },
  { id: 'korean',   label: '🥩 Korean' },
  { id: 'daves',    label: '🌶️ Dave\'s' },
  { id: 'hotpot',   label: '🫕 Hotpot' },
  { id: 'snack',    label: '🍫 Snacks' },
]
