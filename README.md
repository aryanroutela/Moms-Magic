# Rural Maternal Health Connector

This is a full-stack dashboard for managing pregnant women (High Risk Detection), built with React, Node.js, and TigerGraph.

## Prerequisites

1. Node.js v16+
2. TigerGraph Cloud Account (Free tier is fine)

## 1. Setting up TigerGraph Cloud

1. Create a Blank Graph named **`MaternalHealthGraph`**.
2. Go to **GraphStudio**.
3. Open the **GSQL Web Shell** or use the **Write Queries** section to copy-paste the queries provided in `backend/db/schema.gsql` and `backend/db/queries.gsql`.
4. Install all queries inside GraphStudio (click the "Install" button or `INSTALL QUERY ALL`).
5. Generate a **SECRET** on GraphStudio's Admin portal.
6. Use that SECRET to generate a **RESTPP TOKEN**.

> **Note**: To generate a RESTPP Token, you can make a GET request to `https://<YOUR_CLUSTER_DOMAIN>/restpp/requesttoken?secret=<YOUR_SECRET>` or generate it from the GraphStudio interface.

## 2. Setting up the Backend

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Copy `.env.example` to `.env` and fill it with your TigerGraph details:
   ```env
   PORT=5000
   JWT_SECRET=super_secret_jwt_key
   TIGERGRAPH_HOST=https://your-cluster.i.tgcloud.io
   TIGERGRAPH_GRAPHNAME=MaternalHealthGraph
   TIGERGRAPH_SECRET=your_secret_from_step_5
   TIGERGRAPH_TOKEN=your_token_from_step_6
   ```
4. Start the backend:
   ```bash
   npm start
   ```

## 3. Setting up the Frontend

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the Vite React app:
   ```bash
   npm run dev
   ```

## 4. Usage Flow

1. **Signup**: Register your initial user account with the role "ASHA" or "Doctor".
2. **ASHA Workflow**: Log in as ASHA. Navigate to "Register Patient". All data submitted is instantly UPSERTED to the TigerGraph schema payload. 
3. TigerGraph automatically recalculates the `Risk Level` edges upon patient insertion and updates the values in GraphStudio natively.
4. **Doctor Workflow**: Log in as Doctor. You will immediately see the Patients with `HIGH Risk` due to pregnancy month > 7, complications, or no checkups in 30 days!
