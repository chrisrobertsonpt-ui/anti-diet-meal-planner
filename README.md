# The Anti Diet Diet Club Meal Planner

A modern, premium meal planning web app for online fitness coaching businesses. Create personalized meal plans based on calorie and protein targets without restrictive, boring bodybuilding meals.

## Features

✅ **Personalized Targets** - Set daily calorie and protein goals
✅ **Flexible Preferences** - Choose meal preferences (high-carb, low-carb, quick meals, etc.)
✅ **Allergy Management** - Select allergies and exclusions
✅ **Smart Generation** - AI-powered meal plan generation that hits macro targets
✅ **Recipe Variety** - 50+ diverse recipes across all meal types
✅ **Mobile Responsive** - Works seamlessly on all devices
✅ **Dark Premium UI** - Modern fitness brand aesthetic

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

```bash
npm install
```

### Running the App

```bash
npm start
```

The app will open at `http://localhost:3000`

## Project Structure

```
src/
├── components/           # React components
│   ├── TargetInput.jsx
│   ├── PreferencesScreen.jsx
│   ├── MealStructure.jsx
│   ├── GeneratedPlan.jsx
│   ├── RecipeCard.jsx
│   └── MacroSummary.jsx
├── utils/               # Business logic
│   ├── recipeDatabase.js
│   ├── filteringLogic.js
│   └── mealGeneration.js
├── App.jsx
├── App.css
└── index.js
```

## How It Works

1. **Target Input** - User sets daily calorie and protein targets
2. **Preferences** - User optionally selects meal preferences and allergies
3. **Meal Structure** - User configures number and type of meals
4. **Generation** - App generates optimal meal plan matching targets
5. **Review & Swap** - User can regenerate or swap individual meals

## Key Design Principles

- **Maximum Recipe Availability** - Default shows ALL recipes
- **Smart Filtering** - Only active selections filter results
- **Hard vs Soft Constraints** - Allergies are strict, preferences are flexible
- **Flexible Tolerances** - ±10% calories, ±10g protein
- **User-Friendly** - Clear step-by-step flow

## Technologies

- React 18
- CSS3 (Grid, Flexbox)
- Lucide Icons
- Vanilla JavaScript

## License

MIT
