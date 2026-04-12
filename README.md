# Proyecto ORION Dashboard

Este proyecto tiene como objetivo demostrar el dominio de consultas SQL de todo tipo (JOINs, subconsultas, agregaciones, vistas, filtros avanzados, entre otras), presentándolas mediante un framework moderno como **Astro**, con una interfaz visual limpia y funcional.

---

Este proyecto es la interfaz web para el sistema de base de datos ORION (Observatorio de Riesgos Interplanetarios y Órbitas NEAs).

## Capturas de Pantalla

### Dashboard Principal
![Dashboard](assets/dashboard.png)

### Asteroides
![Asteroides](assets/asteroides.png)

### Misiones
![Misiones](assets/misiones.png)

### Estaciones
![Estaciones](assets/estaciones.png)

### Observaciones
![Observaciones](assets/observaciones.png)

### Consultas / Reportes
![Consultas](assets/consultas.png)

---

## Cómo correrlo en tu PC

### 1. Requisitos Previos
*   Tener **Node.js** instalado (versión 18 o superior).
*   Tener **PostgreSQL** instalado y el script de la base de datos (`Orion.txt`) ya ejecutado.

### 2. Configurar la Conexión (.env)
El proyecto necesita saber cómo entrar a tu base de datos.

1.  Busca el archivo llamado `.env` en la carpeta del proyecto.
2.  Ábrelo con el bloc de notas o VS Code.
3.  Verás una línea como esta:
    ```properties
    DATABASE_URL=postgres://usuario:contraseña@localhost:5432/nombre_base_datos
    ```
4.  **Debes editarla con TUS datos**:
    *   **usuario**: Generalmente es `postgres`.
    *   **contraseña**: La contraseña que TÚ le pusiste a tu PostgreSQL al instalarlo.
    *   **5432**: Es el puerto por defecto. **OJO**: Si instalaste varias versiones de Postgres, podría ser `5433`. Revisa en pgAdmin en "Connection" para estar seguro.
    *   **nombre_base_datos**: El nombre exacto de la base de datos donde corriste el script (ej. `orion` o `postgres`).

    *Ejemplo:*
    `DATABASE_URL=postgres://postgres:123456@localhost:5433/orion`

### 3. Instalar y Correr
Abre una terminal (PowerShell o CMD) dentro de la carpeta del proyecto y ejecuta:

```bash
# 1. Instalar las librerías (solo la primera vez)
npm install

# 2. Iniciar la página web
npm run dev
```

Si todo sale bien, verás un mensaje que dice `Local: http://localhost:4321`. Abre ese link en tu navegador.

---

### Solución de Problemas Comunes

*   **Error "database does not exist"**: Revisa que el nombre de la base de datos al final del link en el `.env` sea correcto.
*   **Error "password authentication failed"**: Tu contraseña está mal escrita en el `.env`.
*   **Error de conexión (ECONNREFUSED)**: Probablemente el puerto no es `5432`. Intenta con `5433`.

---

## Stack Tecnológico
*   **Frontend**: Astro + React + Tailwind CSS (Diseño Espacial).
*   **Backend/Data**: PostgreSQL.
