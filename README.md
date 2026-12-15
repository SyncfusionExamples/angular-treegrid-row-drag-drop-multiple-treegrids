# Angular Tree Grid Row Drag and Drop Between Multiple Tree Grids

This sample demonstrates how to drag and drop rows between multiple Syncfusion Angular Tree Grid components.

The project is built with Angular 21 and the standalone component architecture. It contains:

- A source Tree Grid populated with hierarchical task data
- Two empty destination Tree Grids
- Multiple-row selection
- Cross-grid row drag-and-drop
- Paging support
- The Syncfusion Material 3 theme
- A responsive layout for smaller screens

## Prerequisites

- Node.js 20.19 or later
- npm

Angular 21 is used in this project. Angular CLI is declared as a local development dependency, so a separate global CLI installation is not required.

## Install and run

From the project directory, run:

```bash
npm install
npm start
```

Open `http://localhost:4200/` in a browser.

## Build

Create a production build with:

```bash
npm run build
```

Build output is written to `dist/angularlocalsample1/`.

## Drag-and-drop behavior

The three grids can exchange rows based on their `rowDropSettings` configuration:

- `TreeGrid` accepts drops from the third grid.
- `DestGrid` accepts drops from the source and third grids.
- `ThirdGrid` accepts drops from the source and destination grids.

To use it, select one or more rows in a grid and drag them to another grid. `taskID` is configured as the primary key.

The main implementation is in:

- `src/app/app.ts`
- `src/app/app.html`
- `src/app/jsontreegriddata.ts`
- `src/app/app.css`

## Syncfusion license

This sample uses Syncfusion Essential JS 2 packages. Register a valid Syncfusion license key in the application for production use and to remove the trial license banner.

For license setup and registration details, see the [Syncfusion licensing documentation](https://ej2.syncfusion.com/angular/documentation/licensing/overview).
