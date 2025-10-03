# 🧮 Natural Language Calculator

A modern web-based calculator that understands natural language input. Calculate with words, convert units, perform date operations, and more!

![Natural Language Calculator](https://img.shields.io/badge/React-18.2-blue) ![TypeScript](https://img.shields.io/badge/TypeScript-5.2-blue) ![Vite](https://img.shields.io/badge/Vite-5.0-purple)

## ✨ Features

### 🔢 Mathematical Calculations
- Basic arithmetic: `2 + 2`, `10 * 5`, `100 / 4`
- Natural language: `5 plus 3`, `10 times 2`, `20 divided by 4`
- Advanced functions: `sqrt(144)`, `sin(45)`, `log(100)`
- Powers: `2^8`, `5 squared`, `3 cubed`
- Previous result: Use `ans` or `prev` to reference last result

### 📏 Unit Conversions
- Length: `100 meters to feet`, `5 miles to kilometers`
- Weight: `10 kg to pounds`, `500 grams to ounces`
- Temperature: `32 fahrenheit to celsius`, `100 celsius to kelvin`
- Volume: `5 liters to gallons`, `2 cups to milliliters`
- Area: `100 square meters to acres`
- Time: `5 hours to seconds`, `120 minutes to hours`

### 📅 Date Operations
- Date arithmetic: `today + 2 weeks`, `now + 30 days`
- Future dates: `today + 3 months`, `now + 1 year`
- Past dates: `today - 5 days`

### 💯 Percentage Calculations
- Percentage of value: `20% of 500` → 100
- Value as percentage: `150 as % of 200` → 75%

### 🔢 Number Systems
- Binary: `0b1010` → 10
- Hexadecimal: `0xFF` → 255
- Octal: `0o77` → 63

### 💾 Variables
- Store values: `x = 100`
- Use in calculations: `x * 2`, `x + 50`
- Multiple variables: `a = 10`, `b = 20`, `a + b`

### 🎨 User Experience
- ⚡ Real-time calculation as you type
- 🌓 Dark/light theme support
- 📜 Calculation history
- 📱 Responsive design for mobile and desktop
- ⌨️ Keyboard shortcuts (Esc to clear)
- 🎯 Example suggestions

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ and npm/yarn/pnpm

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

The app will be available at `http://localhost:3000`

## 📖 Usage Examples

### Basic Math
```
2 + 2                → 4
10 * 5 + 3           → 53
sqrt(144)            → 12
2^10                 → 1024
```

### Natural Language
```
5 plus 3             → 8
10 times 2           → 20
100 divided by 4     → 25
5 squared            → 25
```

### Unit Conversions
```
100 meters to feet           → 328.084 feet
5 kg to pounds              → 11.0231 pounds
32 fahrenheit to celsius    → 0 celsius
2 liters to gallons         → 0.528344 gallons
```

### Date Operations
```
today + 2 weeks     → [2 weeks from now]
now + 30 days       → [30 days from now]
today - 5 days      → [5 days ago]
```

### Percentage
```
20% of 500          → 100
150 as % of 200     → 75%
```

### Variables
```
x = 100             → x = 100
x * 2               → 200
y = 50              → y = 50
x + y               → 150
```

### Number Systems
```
0b1010              → 10 (binary)
0xFF                → 255 (hexadecimal)
0o77                → 63 (octal)
```

## 🏗️ Technology Stack

- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite 5
- **Styling**: Tailwind CSS 3
- **State Management**: Zustand
- **Math Engine**: Math.js
- **Unit Conversion**: convert-units
- **Date Handling**: date-fns

## 📁 Project Structure

```
├── src/
│   ├── components/        # React components
│   │   ├── Header.tsx
│   │   ├── CalculatorInput.tsx
│   │   ├── ResultDisplay.tsx
│   │   ├── History.tsx
│   │   └── Examples.tsx
│   ├── lib/              # Core logic
│   │   └── calculator.ts # Calculator engine
│   ├── store/            # State management
│   │   └── useCalculatorStore.ts
│   ├── App.tsx           # Main app component
│   ├── main.tsx          # Entry point
│   └── index.css         # Global styles
├── public/               # Static assets
├── index.html           # HTML template
├── package.json         # Dependencies
├── vite.config.ts       # Vite configuration
├── tailwind.config.js   # Tailwind configuration
└── tsconfig.json        # TypeScript configuration
```

## 🎯 Roadmap

### Phase 2: Advanced Features (Upcoming)
- [ ] Currency conversion with real-time exchange rates
- [ ] More date formats and timezone support
- [ ] Scientific calculator mode
- [ ] Graph plotting for functions
- [ ] Export/import calculations
- [ ] Custom unit definitions
- [ ] Equation solver

### Phase 3: PWA Features
- [ ] Offline support
- [ ] Install as desktop/mobile app
- [ ] Push notifications for scheduled calculations

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

MIT License - feel free to use this project for personal or commercial purposes.

## 🙏 Acknowledgments

- Inspired by [Numi](https://numi.app/)
- Built with modern web technologies
- Icons from Heroicons

---

**Made with ❤️ using React + TypeScript + Vite**
