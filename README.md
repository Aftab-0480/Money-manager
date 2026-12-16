# Money Manager App

A personal finance management application that helps users track their income, expenses, and overall financial activity through a clean and responsive dashboard.

## Features
- Add income and expense transactions
- View current balance instantly
- Categorize transactions
- Dashboard with financial summary
- Redis caching for faster financial summary retrieval
- Automatic cache invalidation when transactions are updated
- Clean and responsive UI
- Easy transaction management

## Tech Stack

- **Frontend:** HTML, CSS, JavaScript, React.js
- **Backend:** Node.js, Express.js
- **Database:** MongoDB
- **Caching:** Redis (Upstash)
- **Data Visualization:** Pie Charts
- **Version Control:** Git & GitHub

## Redis Integration

Redis is integrated to improve application performance by caching frequently accessed financial summaries.

- Stores users' financial summary data in Redis.
- Reduces repeated database queries.
- Uses cache invalidation when transactions are modified to keep cached summaries up to date.

## Project Highlights

- Full-stack application with React.js and Node.js.
- RESTful APIs for transaction management.
- MongoDB for persistent transaction storage.
- Redis caching for optimized data retrieval.
