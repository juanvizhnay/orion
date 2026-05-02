# ORION Dashboard Project

This project is a practice exercise focused on the use of all kinds of SQL queries (JOINs, subqueries, aggregations, views, advanced filters, and more), presented through a modern framework like **Astro**, with a clean and functional visual interface.

---

This project is the web interface for the ORION database system (Observatory of Interplanetary Risks and Near-Earth Object Orbits).

## Screenshots

### Main Dashboard
![Dashboard](assets/dashboard.png)

### Asteroids
![Asteroids](assets/asteroides.png)

### Missions
![Missions](assets/misiones.png)

### Stations
![Stations](assets/estaciones.png)

### Observations
![Observations](assets/observaciones.png)

### Queries / Reports
![Queries](assets/consultas.png)

---

## How to Run It on Your PC

### 1. Prerequisites
*   Have **Node.js** installed (version 18 or higher).
*   Have **PostgreSQL** installed and the database script (`Orion.txt`) already executed.

### 2. Configure the Connection (.env)
The project needs to know how to access your database.

1.  Find the file named `.env` in the project folder.
2.  Open it with Notepad or VS Code.
3.  You'll see a line like this:
    ```properties
    DATABASE_URL=postgres://user:password@localhost:5432/database_name
    ```
4.  **You must edit it with YOUR data**:
    *   **user**: Usually `postgres`.
    *   **password**: The password YOU set for PostgreSQL when installing it.
    *   **5432**: This is the default port. **NOTE**: If you installed multiple versions of Postgres, it might be `5433`. Check in pgAdmin under "Connection" to make sure.
    *   **database_name**: The exact name of the database where you ran the script (`Orion.txt`).

    *Example:*
    `DATABASE_URL=postgres://postgres:123456@localhost:5433/orion`

### 3. Install and Run
Open a terminal (PowerShell or CMD) inside the project folder and run:

```bash
# 1. Install the libraries (only the first time)
npm install

# 2. Start the website
npm run dev
```

If everything goes well, you'll see a message saying `Local: http://localhost:4321`. Open that link in your browser.

---

### Common Troubleshooting

*   **Error "database does not exist"**: Check that the database name at the end of the link in the `.env` is correct.
*   **Error "password authentication failed"**: Your password is misspelled in the `.env`.
*   **Connection error (ECONNREFUSED)**: The port is probably not `5432`. Try `5433`.

---

## Tech Stack
*   **Frontend**: Astro + React + Tailwind CSS (Space Design).
*   **Backend/Data**: PostgreSQL.
