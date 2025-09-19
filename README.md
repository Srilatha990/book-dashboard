Book Management Dashboard -

A simple Book Management System built with React.js and JSON Server that allows users to add, edit, delete, search, and filter books.

This project was created as part of an assessment to demonstrate React skills, CRUD operations, state management, form handling, and UI responsiveness.

Features -

- Add a Book – with Title, Author, Genre, Year, Status

- Edit a Book – update details dynamically

- Delete a Book – remove a book with confirmation

- Search Books – search by Title or Author

- Filter by Status & Genre – filter books instantly

- Pagination – supports multiple pages (10 books per page)

- Responsive Design – works across desktop, tablet, and mobile

- Loader Component – shown while fetching data

Tech Stack -

Frontend: React.js (Hooks, React Router, React Bootstrap, React Hook Form)

Backend (Mock API): JSON Server

Styling: Bootstrap 5 (via React Bootstrap)

API Calls: Axios

Project Structure -
src/
│── api/            # API functions (axios + json-server)
│── components/     # Reusable components (Navbar, Loader, BookTable, etc.)
│── pages/          # Pages (Dashboard, AddBook, EditBook)
│── App.js          # Routes & App entry
│── index.js        # React entry point
db.json             # JSON Server mock backend

Installation & Setup -
1. Clone the Repository
git clone https://github.com/Srilatha990/book-dashboard.git
cd book-dashboard

2. Install Dependencies
npm install

3. Start JSON Server (Backend)
npx json-server --watch db.json --port 5000


This will start a mock API at:
 -> http://localhost:5000/books

4. Start React App (Frontend)
npm start


Runs the frontend on  http://localhost:3000

Usage Flow -

-> Navigate to Dashboard (/)

-> View all books in a table with pagination

-> Use search, filter by status, and filter by genre

-> Perform CRUD operations

-> Click + Add Book button

-> Fill in form → Add new book

-> Edit or Delete any book from the list

Deployment -

Frontend (Optional): Can be deployed to Netlify/Vercel

Backend: Since it uses JSON Server, backend should be run locally

Note: The live demo (if deployed) will only show the frontend UI.  
For full CRUD functionality, you must run the JSON Server locally.


## Screenshots -

### Dashboard
![Dashboard](./screenshots/Screenshot1.png)

### Add Book
![Add Book](./screenshots/Screenshot4.png)

### Pagination
![Pagination](./screenshots/Screenshot2.png)

### Mobile view
![Mobile View](./screenshots/Screenshot3.png)


Author -

D.Srilatha
[LinkedIn](https://www.linkedin.com/in/srilatha69/)

[GitHub](https://github.com/Srilatha990)