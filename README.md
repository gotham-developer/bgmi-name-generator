# BGMI Name Generator

A fast, modern, and highly customizable **BGMI Name Generator** built using **Vite**, **React**, and **Bootstrap**.  
The application allows users to generate stylish BGMI names, copy symbols, explore multiple font variants, and personalize names instantly.

## Features

- Generate stylish BGMI names in various fancy fonts
- 60+ Unicode text-style transformations
- 200+ BGMI-friendly symbols for decoration
- One-click copy for names and symbols
- Responsive symbol grid with Bootstrap
- Animated hero section with vertical scrolling background
- Clean architecture:
  - `Hero` section
  - `NameInput` component
  - `GeneratedNames` list
  - `SymbolsSection` grid
  - Modular config files for fonts, templates, and symbols

## Technology Stack

- **React** (Vite + JSX)
- **Bootstrap** for layout, spacing, and responsiveness
- **JavaScript (ES Modules)**
- **Minimal inline styling** (no custom CSS files except background animation)
- Config-driven architecture using:
  - `generatorConfig.js`
  - `textTransforms.js`
  - `symbolsConfig.js`

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/your-username/bgmi-name-generator.git
cd bgmi-name-generator
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start development server

```bash
npm run dev
```

Your app will run at:

```
http://localhost:5173/
```

## Build for Production

```bash
npm run build
```

The production build will be generated inside the `dist` folder.

## Folder Structure

```
src/
  components/
    Hero.jsx
    NameInput.jsx
    GeneratedNames.jsx
    SymbolsSection.jsx
  config/
    generatorConfig.js
    textTransforms.js
    symbolsConfig.js
  styles/
    scrollingBackground.css
  App.jsx
  main.jsx
```

This modular structure maintains a clear separation between UI components, configuration files, and global styles.

## Customization

- Add or remove symbols in `symbolsConfig.js`
- Modify style variants in `generatorConfig.js`
- Extend or adjust text transformations in `textTransforms.js`
- Change background animation parameters inside `scrollingBackground.css`
- Adjust display sizes using Bootstrap utility classes

## License

This project is open for personal and educational use.  
Feel free to modify, enhance, and adapt it to your needs.
