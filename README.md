# F1 Telemetry Tracker

A React-based dashboard for exploring Formula 1 data — driver and constructor standings, race results, and lap-by-lap comparisons between two drivers, all built with real historical data going back to 1994.

## Features

- Driver and constructor standings by season (1994–2026)
- Full race results for any race in a selected season
- Head-to-head lap time comparison between two drivers, visualized as a line chart
- Handles incomplete data gracefully (e.g. drivers who retired mid-race)

## Tech Stack

- React
- Vite
- Tailwind CSS
- Recharts (data visualization)
- Jolpica F1 API (a free, actively maintained mirror of the original Ergast API)

## Data Source

This project originally targeted the Ergast API, the long-standing free source for F1 historical data, which was discontinued in 2024. It now uses **Jolpica** (`api.jolpi.ca`), a community-maintained mirror that preserves the same data structure and endpoints, ensuring continued access to F1 results dating back to 1950.

## Setup

1. Clone the repo
2. Install dependencies:
npm install
3. Run the dev server:


## What I Learned

- Coordinating multiple dependent API calls (standings, race results, and per-driver lap data) across several `useEffect` hooks with different triggers
- Transforming raw JSON (lap time strings like `"1:32.190"`) into numeric data suitable for charting
- Building and composing charts with Recharts, including handling missing data points (DNFs) without misrepresenting the underlying data
- Structuring a multi-view single-page app using conditional rendering instead of a routing library
- Working with a real public dataset that changed providers mid-project, and adapting the code with minimal disruption
