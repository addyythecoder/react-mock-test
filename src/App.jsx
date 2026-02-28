import { useState, useEffect } from 'react'
import axios from 'axios'
import UserForm from './components/UserForm'
import UserTable from './components/UserTable'
import SearchBar from './components/SearchBar'
import Pagination from './components/Pagination'
import './App.css'

const API_URL = 'http://localhost:3001'

function App() {
  const [users, setUsers] = useState([])
  const [editingId, setEditingId] = useState(null)
  const [editingData, setEditingData] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [currentPage, setCurrentPage] = useState(1)
  const [recordsPerPage, setRecordsPerPage] = useState(5)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  // Fetch all users
  const fetchUsers = async () => {
    try {
      setLoading(true)
      const response = await axios.get(`${API_URL}/users`)
      // Filter out soft deleted users (status = false)
      const activeUsers = response.data.filter(user => user.status !== false)
      setUsers(activeUsers)
      setError('')
    } catch (err) {
      setError('Failed to fetch users')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  // Add new user
  const handleAddUser = async (userData) => {
    try {
      const newUser = {
        ...userData,
        id: Date.now(),
        status: true,
        createdAt: new Date().toISOString()
      }
      console.log('Posting user:', newUser)
      console.log('API URL:', `${API_URL}/users`)
      const response = await axios.post(`${API_URL}/users`, newUser)
      console.log('Response:', response.data)
      setUsers([...users, response.data])
      setError('')
      setCurrentPage(1)
    } catch (err) {
      console.error('Error details:', err.response?.data || err.message)
      setError(`Failed to add user: ${err.response?.data?.message || err.message || 'Unknown error'}`)
    }
  }

  // Update user
  const handleUpdateUser = async (userData) => {
    try {
      const updatedUser = {
        ...editingData,
        ...userData
      }
      await axios.put(`${API_URL}/users/${editingId}`, updatedUser)
      setUsers(users.map(u => u.id === editingId ? updatedUser : u))
      setEditingId(null)
      setEditingData(null)
      setError('')
    } catch (err) {
      setError('Failed to update user')
      console.error(err)
    }
  }

  // Soft delete user
  const handleDeleteUser = async (id) => {
    if (confirm('Are you sure you want to delete this user?')) {
      try {
        const userData = users.find(u => u.id === id)
        await axios.put(`${API_URL}/users/${id}`, { ...userData, status: false })
        setUsers(users.filter(u => u.id !== id))
        setError('')
      } catch (err) {
        setError('Failed to delete user')
        console.error(err)
      }
    }
  }

  // Start editing
  const handleEditUser = (user) => {
    setEditingId(user.id)
    setEditingData(user)
  }

  // Filter users based on search term
  const filteredUsers = users.filter(user => 
    user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.phone.includes(searchTerm)
  )

  // Pagination
  const indexOfLastRecord = currentPage * recordsPerPage
  const indexOfFirstRecord = indexOfLastRecord - recordsPerPage
  const currentRecords = filteredUsers.slice(indexOfFirstRecord, indexOfLastRecord)
  const totalPages = Math.ceil(filteredUsers.length / recordsPerPage)

  // Reset to page 1 when search term changes
  useEffect(() => {
    setCurrentPage(1)
  }, [searchTerm, recordsPerPage])

  // Fetch users on component mount
  useEffect(() => {
    fetchUsers()
  }, [])

  return (
    <div className="app">
      <div className="container">
        <h1>User Management App</h1>
        
        {error && <div className="error-message">{error}</div>}
        
        <div className="main-content">
          <div className="form-section">
            <h2>{editingId ? 'Edit User' : 'Add New User'}</h2>
            <UserForm 
              onSubmit={editingId ? handleUpdateUser : handleAddUser}
              initialData={editingData}
              onCancel={() => {
                setEditingId(null)
                setEditingData(null)
              }}
            />
          </div>

          <div className="table-section">
            <div className="search-and-controls">
              <SearchBar value={searchTerm} onChange={setSearchTerm} />
              <div className="records-per-page">
                <label>Records per page:</label>
                <select value={recordsPerPage} onChange={(e) => setRecordsPerPage(Number(e.target.value))}>
                  <option value={5}>5</option>
                  <option value={10}>10</option>
                  <option value={15}>15</option>
                </select>
              </div>
            </div>

            {loading ? (
              <div className="loading">Loading...</div>
            ) : (
              <>
                <UserTable 
                  users={currentRecords}
                  onEdit={handleEditUser}
                  onDelete={handleDeleteUser}
                />
                {currentRecords.length === 0 && !loading && (
                  <div className="no-data">No users found</div>
                )}
              </>
            )}

            {filteredUsers.length > 0 && (
              <Pagination 
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={setCurrentPage}
                totalRecords={filteredUsers.length}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
