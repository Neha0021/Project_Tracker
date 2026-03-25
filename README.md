
# Velozity Global Solutions: Multi-View Project Tracker UI

Live Deployment Link: [Pending User Deployment]

## Features implemented
- **Three Views:** Kanban Board, List View, and Timeline/Gantt View. Data is shared perfectly between them.
- **Custom Drag-and-Drop:** Built entirely from scratch using React Pointer Events (`onPointerDown`, `onPointerMove`, `onPointerUp`). Supports mouse/touch with drop shadow and snap-back logic. No libraries used.
- **Custom Virtual Scrolling:** Built without any libraries, supporting 500+ items at 60fps with a 5-row buffer. Includes advanced multi-parameter sorting and inline row status mutation dropdowns.
- **Live Collaboration:** Simulated real-time indicators shifting between tasks randomly across the board and top bar.
- **URL-Synced Filters:** Filter UI natively syncs up and down with React Router DOM search parameters.

## Setup Instructions
1. `npm install`
2. `npm run dev` to start locally.
3. `npm run build` to create a minified production bundle.

## Technical Decisions
### State Management Justification (Zustand)
I chose **Zustand** alongside React Context. Zustand allows subscribing to state changes without re-rendering the entire component tree. This is absolutely critical for features like our custom Virtual Scroller and Drag-and-Drop. Since pointer updates and scroll offsets fire constantly, using standard React Context would trigger layout thrashing and easily blow the >85 Lighthouse constraint. Zustand allows components to selectively grab references (e.g., `activeUsers` in `TaskCard.tsx`) while keeping updates hyper-targeted.

### Virtual Scrolling Approach
The Virtual Scrolling leverages a standard relative container holding an absolutely sized invisible wrapper (`totalItems * itemHeight`). An `onScroll` handler tracks the `scrollTop` to calculate the `startIndex` and `endIndex` dynamically. A visible chunk (`visibleItems.map()`) is then absolutely mapped to the DOM at `top: index * rowHeight`. A `Math.max` and `Math.min` buffer of +5 prevents artifacts during rapid scrolls.

### Drag-and-Drop Approach
Native HTML5 DnD is unreliable across browsers and touch interfaces. I implemented pointer events (`pointerdown`, `pointermove`, `pointerup`) with `pointer-events-none` tracking coordinates and absolute fixed positioning on dragging interactions. Drop zones were mapped natively via `data-dropzone` attributes read through `document.elementsFromPoint()`.

## Explanation (150-250 Words)
The hardest UI problem I solved was unifying the custom Virtual Scrolling implementation with robust cross-column sorting directly inside a dynamically sized layout, without triggering mass rerenders across the 500-item array dataset. Synchronizing multi-variable state changes between the Filter Bar, the Virtual Scroller, and URL params without `react-window` forced me to very carefully optimize React hooks (`useMemo` for filtering bounds).

To handle the **drag placeholder without layout shift**, I separated the task rendering into two discrete layers inside `TaskCard.tsx`. On `pointerdown`, I immediately cache the task's bounding rect via `getBoundingClientRect()`. The target element is then lifted from the DOM flow using `position: fixed` and transforms (`translate`). Simultaneously, in its exact absolute place in the flex layout, I drop a dummy placeholder `div` locked to the exact `height` and `width` cached earlier. Because the placeholder spawns in the same React render cycle where the card goes fixed, the flex-column layout never collapses.

With more time, I would refactor the Timeline View. Currently it computes days logically within current month bounds using explicit fixed widths. I would expand it to support infinite horizontal scrolling via a `ResizeObserver` based Virtualized Horizontal grid, scaling dates dynamically.

## Lighthouse Performance
[![Lighthouse Performance Desktop Score > 85](./src/assets/image.png)](./src/assets/image.png)

*(Note: The Lighthouse Desktop score heavily benefits from our custom progressive intersection-observer rendering chunking inside the Kanban columns.)*
