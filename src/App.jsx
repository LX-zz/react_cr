import React, { useState } from 'react';
import './App.css';

const recipesData = [
  {
    id: 1,
    name: "Спагетти Карбонара",
    description: "Классическое итальянское блюдо с беконом, яйцами и сыром пармезан",
    category: "Паста",
    cookingTime: "20 мин",
    difficulty: "Средняя"
  },
  {
    id: 2,
    name: "Цезарь с курицей",
    description: "Салат с хрустящим салатом романо, курицей-гриль и соусом цезарь",
    category: "Салаты",
    cookingTime: "25 мин",
    difficulty: "Легкая"
  },
  {
    id: 3,
    name: "Том Ям",
    description: "Острый и кислый тайский суп с креветками и грибами",
    category: "Супы",
    cookingTime: "30 мин",
    difficulty: "Средняя"
  },
  {
    id: 4,
    name: "Тирамису",
    description: "Итальянский десерт с кофейной пропиткой и кремом маскарпоне",
    category: "Десерты",
    cookingTime: "40 мин",
    difficulty: "Сложная"
  },
  {
    id: 5,
    name: "Говядина по-бургундски",
    description: "Тушеная говядина в красном вине с овощами и травами",
    category: "Мясо",
    cookingTime: "3 часа",
    difficulty: "Сложная"
  }
];

function App() {
  const [recipes] = useState(recipesData);
  const [selectedCategory, setSelectedCategory] = useState('Все');
  const [searchTerm, setSearchTerm] = useState('');

  const categories = ['Все', 'Паста', 'Салаты', 'Супы', 'Десерты', 'Мясо'];

  const filteredRecipes = recipes.filter(recipe => {
    const matchesCategory = selectedCategory === 'Все' || recipe.category === selectedCategory;
    const matchesSearch = recipe.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         recipe.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="app">
      <header className="header">
        <div className="container">
          <h1>Каталог рецептов</h1>
          <p>Найдите идеальное блюдо для любого случая</p>
        </div>
      </header>

      <div className="divider"></div>

      <main className="main">
        <div className="container">
          <div className="search-section">
            <input
              type="text"
              placeholder="Поиск рецептов..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
          </div>

          <div className="categories-section">
            <div className="categories">
              {categories.map(category => (
                <button
                  key={category}
                  className={`category-btn ${selectedCategory === category ? 'active' : ''}`}
                  onClick={() => setSelectedCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          <div className="divider"></div>

          <div className="recipes-section">
            {filteredRecipes.map(recipe => (
              <div key={recipe.id} className="recipe-card">
                <div className="recipe-header">
                  <h2 className="recipe-title">{recipe.name}</h2>
                  <p className="recipe-description">{recipe.description}</p>
                </div>
                
                <div className="recipe-details">
                  <div className="recipe-category">{recipe.category}</div>
                  <div className="recipe-meta">
                    <span className="cooking-time">{recipe.cookingTime}</span>
                    <span className={`difficulty ${recipe.difficulty.toLowerCase()}`}>
                      {recipe.difficulty}
                    </span>
                  </div>
                </div>

                <div className="divider"></div>

                <button className="view-recipe-btn">
                  Посмотреть рецепт
                </button>
              </div>
            ))}
          </div>

          {filteredRecipes.length === 0 && (
            <div className="no-results">
              <h3>Рецепты не найдены</h3>
              <p>Попробуйте изменить параметры поиска или выбрать другую категорию</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

export default App;