## 🛠 Developer Manual

This document is intended for future developers who will take over this system. It provides the technical specifications and instructions required to install, run, and extend the Urbanalytics application.

---

### 1. Installation & Dependencies

#### Clone the Repository
~~~bash
git clone https://github.com/myleslaney/urbanalytics.git
~~~

#### Install Dependencies
Ensure **Node.js (v18 or higher)** is installed.
~~~bash
npm install
~~~

**Primary Dependencies**
- `@supabase/supabase-js` — database connectivity  
- `dotenv` — environment variable management  

#### Environment Configuration
Create a `.env` file in the root directory and add your Supabase credentials:
~~~
SUPABASE_URL=your_project_url_here
SUPABASE_ANON_KEY=your_anon_key_here
~~~

---

### 2. Running the Application

#### Local Development
Use the **Live Server** extension in VS Code to launch the frontend by opening `index.html`.

#### Running the Backend Locally
Urbanalytics uses **Vercel Serverless Functions**. To run both the frontend and backend together:
~~~bash
vercel dev
~~~

#### Production Deployment
The application is hosted on **Vercel**. Any push to the `main` branch on GitHub will automatically trigger a production build and deployment.

---

### 3. Testing Procedures

The following tests should be performed to verify correct application behavior:

- **Manual API Testing**  
  Use the browser Network tab to confirm that requests to `/api/bookmarks` return `200 OK`.

- **Database CRUD Testing**  
  Bookmark a location in the UI and verify the record appears in the Supabase **Table Editor**.

- **Responsive Layout Testing**  
  Use Chrome DevTools to confirm proper rendering on:
  - iPhone 14  
  - Pixel 7  

---

### 4. Server API Documentation

The application communicates with a Supabase PostgreSQL database through serverless endpoints located in the `/api` directory.

| Method | Endpoint           | Description                                   | Expected Payload |
|------|-------------------|-----------------------------------------------|------------------|
| GET  | `/api/bookmarks`  | Fetches all saved locations                   | N/A              |
| POST | `/api/bookmarks`  | Saves a new urban data entry                  | `{ "name": "Paris", "country": "France" }` |
| DELETE | `/api/bookmarks` | Removes a location by its unique ID           | `{ "id": "unique-id-here" }` |
| PATCH | `/api/bookmarks` | Updates bookmark metadata or notes            | `{ "id": "id", "notes": "text" }` |

---

### 5. Known Bugs & Roadmap

#### Known Bugs
- **State Synchronization:**  
  The UI list may require a manual refresh after deleting a bookmark due to database response latency.

- **Map Rendering:**  
  On some high-refresh-rate monitors, map tiles may appear slightly offset on first load.

#### Roadmap for Future Development
- **User Authentication:**  
  Integrate Supabase Auth for user accounts and private bookmark lists.

- **Data Visualization:**  
  Add Chart.js to visualize population growth and density trends.

- **Export Functionality:**  
  Enable exporting bookmarked data as **CSV** or **JSON** files.

---

### 📄 Documentation
Prepared by **Myles Fantroy** — 2025
