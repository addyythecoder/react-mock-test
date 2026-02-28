# CRUD Operation with React JS & Json Server using Axios

A complete user management application with CRUD operations, custom form validation, search functionality, pagination, and soft delete feature.

## Features ✨

1. **CRUD Operations** - Create, Read, Update, Delete users
2. **Form Validation** - Custom validation for all fields:
   - Name: Minimum 3 characters required
   - Email: Valid email format required
   - Phone: Only numbers allowed (minimum 10 digits)
   - Image: Valid online image URL required

3. **Search Functionality** - Search by:
   - Name
   - Email
   - Phone number

4. **Pagination** - Navigate through records with:
   - First, Previous, Next, Last buttons
   - Page number buttons
   - Current page indicator

5. **Records Per Page** - Select to display:
   - 5 records per page
   - 10 records per page
   - 15 records per page

6. **Soft Delete** - Uses status field (true/false) to mark records as deleted without removing them from database

7. **Combined Search & Pagination** - Search results update pagination automatically

## Project Structure

```
├── src/
│   ├── components/
│   │   ├── UserForm.jsx          # Form for adding/editing users
│   │   ├── UserForm.css
│   │   ├── UserTable.jsx         # Table to display users
│   │   ├── UserTable.css
│   │   ├── SearchBar.jsx         # Search component
│   │   ├── SearchBar.css
│   │   ├── Pagination.jsx        # Pagination controls
│   │   └── Pagination.css
│   ├── App.jsx                   # Main application component
│   ├── App.css
│   ├── main.jsx                  # Entry point
│   └── index.css
├── public/                       # Static files
├── db.json                       # JSON Server database
├── package.json
├── vite.config.js
└── index.html
```

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Step 1: Install Dependencies

```bash
npm install
```

### Step 2: Terminal 1 - Start JSON Server

```bash
npm run server
```

This will start JSON Server on `http://localhost:3001` and watch the `db.json` file.

### Step 3: Terminal 2 - Start React Development Server

```bash
npm run dev
```

This will start the Vite development server on `http://localhost:5173`.

### Step 4: Open in Browser

Navigate to `http://localhost:5173` in your web browser.

## Usage

### Adding a User

1. Fill in all required fields in the form
2. Validation errors will appear if any field is invalid
3. Once all validations pass, click "Add User"
4. User will appear in the table below

### Searching Users

1. Use the search bar to filter users by:
   - Name (case-insensitive)
   - Email (case-insensitive)
   - Phone number

2. Results will be updated in real-time
3. Pagination adjusts based on filtered results

### Pagination

1. Use pagination buttons to navigate through pages
2. Select records per page (5, 10, or 15) from the dropdown
3. Current page and total pages are displayed
4. Search + Pagination work seamlessly together

### Editing a User

1. Click the "Edit" button next to a user
2. Form will populate with user's current data
3. Make changes and click "Update User"
4. Click "Cancel" to discard changes

### Deleting a User (Soft Delete)

1. Click the "Delete" button next to a user
2. Confirm the deletion when prompted
3. User is marked as deleted in database (status: false)
4. User disappears from active user list
5. User record is preserved in database for future recovery

## API Endpoints

The application communicates with JSON Server on `http://localhost:3001/users`

- `GET /users` - Get all users
- `POST /users` - Create new user
- `PUT /users/:id` - Update user
- `DELETE /users/:id` - Delete user (or update status field for soft delete)

## Validation Rules

### Name
- Required field
- Minimum 3 characters

### Email
- Required field
- Must be valid email format (contains @ and domain)

### Phone
- Required field
- Only numbers allowed
- Minimum 10 digits

### Image
- Required field
- Must be valid URL
- Should point to online image

## Technologies Used

- **React 18** - UI framework
- **Vite** - Build tool
- **Axios** - HTTP client
- **JSON Server** - Mock backend
- **CSS3** - Styling with responsive design

## Sample Data

You can populate `db.json` with sample data like:

```json
{
  "users": [
    {
      "id": 1,
      "name": "John Doe",
      "email": "john@example.com",
      "phone": "9876543210",
      "image": "https://via.placeholder.com/150",
      "status": true
    }
  ]
}
```

## Build for Production

```bash
npm run build
```

This creates an optimized production build in the `dist` folder.

## Notes

- All user records are stored in `db.json` (JSON Server database)
- Soft delete uses the `status` field (true = active, false = deleted)
- Form resets after successful submission
- Search is case-insensitive
- Pagination automatically resets to page 1 when search term or records per page changes
- Image preview is shown in form while adding/editing
- Responsive design for mobile and tablet devices

## Troubleshooting

### Port Already in Use

If port 3001 or 5173 is already in use:

```bash
# For custom port with JSON Server
json-server --watch db.json --port 3002

# Vite uses automatic port assignment if 5173 is taken
```

### CORS Issues

If you see CORS errors, ensure JSON Server is running on the correct URL (http://localhost:3001) as specified in `App.jsx`.

## License

MIT
