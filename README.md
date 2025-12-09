Overview
A full-stack Retail Sales Management System built for the TruEstate assignment. The application provides server-side search, multi-select filtering, sorting, and pagination on the provided sales dataset. It includes a clean React UI and an optimized Node/Express backend that handles all core data operations.

Tech Stack
Backend: Node.js, Express, csv-parse
Frontend: React (Vite), Axios
Tools: Nodemon

Search Implementation Summary
Search is implemented on the backend as a case-insensitive substring match across Customer Name and Phone Number. Search is combined with filters, sorting, and pagination in the same API request to ensure consistency and performance.

Filter Implementation Summary
Filters are passed as query parameters and processed server-side. The backend supports multi-select filters (Region, Gender, Product Category, Tags, Payment Method) and range filters (Age Min–Max, Date From–To). Filters can be combined freely, and invalid or empty ranges are handled safely.

Sorting Implementation Summary
Sorting is implemented on the backend using sortBy and sortOrder parameters. Supported fields include Date, Quantity, and Customer Name. Sorting is stable and applied after search and filtering to ensure accurate results.

Pagination Implementation Summary
Pagination uses page and pageSize parameters, with a default of 10 items per page. The backend returns { total, page, pageSize, data }, and the React frontend provides Next/Previous navigation while preserving search, filter, and sort state.

Setup Instructions

Place the provided sales CSV at: backend/data/sales.csv
Backend setup:
cd backend
npm install
npm run dev
Frontend setup:
cd frontend
npm install
npm run dev
Open  http://localhost:5173/ and ensure backend runs on http://localhost:4000
