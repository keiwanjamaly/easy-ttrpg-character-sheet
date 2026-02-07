# Easy TTRPG Character Sheet

A digital character sheet for **Call of Cthulhu 7th Edition**, built with React, TypeScript, and Bootstrap. This application provides a modern, responsive, and persistent interface for managing your investigator's stats, skills, and gear seamlessly during play.

## Features

- **Call of Cthulhu 7e Support**: Native fields for Characteristics, Stats (HP, MP, Luck, Sanity), Skills, Combat, and Backstory.
- **Data Persistence**: 
  - Save and load your character data using a highly compressed text string (via Brotli + Base32768).
  - Perfect for backing up characters or moving them between devices.
- **Smart Tracking**: 
  - Visual Number Grids for Sanity and Magic Points.
  - Skill development checkboxes.
  - Automated calculation of half and fifth values for characteristics.
- **Responsive Design**: Built with Bootstrap 5 to ensure usability on both desktop and mobile screens.

## Tech Stack

- **Frontend**: React 19 + TypeScript
- **Build Tool**: Vite
- **Styling**: Bootstrap 5
- **State Management**: React Context + Hooks (`useReducer`)

## Getting Started

### Prerequisites

- Node.js (Latest LTS recommended)
- npm

### Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/dmanion/easy-ttrpg-character-sheet.git
   cd easy-ttrpg-character-sheet
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Run the development server**

   ```bash
   npm run dev
   ```

   Open http://localhost:5173 to view the app.

4. **Build for production**

   To create a production build in the `dist` folder:

   ```bash
   npm run build
   ```

## License

Distributed under the MIT License. See `LICENSE` for more information.

