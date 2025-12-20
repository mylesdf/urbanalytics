# Urbanalytics | Population Data Explorer

## Project Description
Urbanalytics is a data visualization dashboard that allows users to analyze global population trends. It fetches real-time demographic data from the World Bank API and country details from the RestCountries API. Users can search for countries, compare statistics on a dynamic chart, and save their favorite searches to a permanent database.

## Technical Stack
- Frontend: HTML5, CSS3, JavaScript
- Maps: Leaflet.js
- Charts: Chart.js
- Backend: Node.js 
- Database: Supabase 

## Features
- Interactive Mapping: Click or search for countries to see their geographic location.
- Data Comparison: Compare population growth across multiple countries on a single graph.
- Persistence: Bookmark specific countries; bookmarks are saved to Supabase and persist across sessions.

## Setup & Installation
1. Clone the repository:
   `git clone https://github.com/myleslaney/urbanalytics`
2. Install dependencies:
   `npm install`
3. Run locally:
   Open `index.html` via a Live Server

## Database Schema
The project uses a Supabase table named `bookmarks` with the following structure:
- `id`: int4 (Primary Key)
- `name`: text (The name of the country)
- `created_at`: timestamptz (Default timestamp)