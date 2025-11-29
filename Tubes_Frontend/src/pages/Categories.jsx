import { useEffect, useState } from 'react'
import Navbar from '../components/Navbar'
import api from '../api/axios'

function Categories() {
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [editCategory, setEditCategory] = useState(null)
  const [formData, setFormData] = useState({ name: '', description: '', content: '' })
  const [search, setSearch] = useState('')

  useEffect(() => {
    fetchCategories()
  }, [])

  const fetchCategories = async (searchQuery = '') => {
    try {
      const url = searchQuery ? `/categories?search=${searchQuery}` : '/categories'
      const response = await api.get(url)
      setCategories(response.data)
    } catch (error) {
      console.error('Error fetching categories:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleSearch = (e) => {
    const value = e.target.value
    setSearch(value)
    fetchCategories(value)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      if (editCategory) {
        await api.put(`/categories/${editCategory._id}`, formData)
        alert('Category berhasil diupdate')
      } else {
        await api.post('/categories', formData)
        alert('Category berhasil ditambahkan')
      }
      setShowModal(false)
      setEditCategory(null)
      setFormData({ name: '', description: '', content: '' })
      fetchCategories()
    } catch (error) {
      alert('Gagal menyimpan category')
    }
  }

  const handleEdit = (category) => {
    setEditCategory(category)
    setFormData({ name: category.name, description: category.description || '', content: category.content || '' })
    setShowModal(true)
  }

  const handleDelete = async (id) => {
    if (window.confirm('Yakin ingin menghapus category ini?')) {
      try {
        await api.delete(`/categories/${id}`)
        fetchCategories()
        alert('Category berhasil dihapus')
      } catch (error) {
        alert('Gagal menghapus category')
      }
    }
  }

  const handleAddNew = () => {
    setEditCategory(null)
    setFormData({ name: '', description: '', content: '' })
    setShowModal(true)
  }

  return (
    <div className="dashboard-container">
      <Navbar />
      <div className="content">
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
            <h2>Manage Categories</h2>
            <button className="btn btn-sm btn-success" onClick={handleAddNew}>
              + Add Category
            </button>
          </div>
          
          <div className="form-group" style={{ marginBottom: '1rem' }}>
            <input
              type="text"
              placeholder="Cari kategori..."
              value={search}
              onChange={handleSearch}
              style={{ width: '100%', padding: '0.75rem', border: '1px solid #ddd', borderRadius: '6px' }}
            />
          </div>

          {loading ? (
            <div className="loading">Loading...</div>
          ) : categories.length === 0 ? (
            <div className="empty-state">
              <p>Belum ada kategori</p>
            </div>
          ) : (
            <div className="table-container">
              <table>
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Description</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {categories.map((category) => (
                    <tr key={category._id}>
                      <td>{category.name}</td>
                      <td>{category.description}</td>
                      <td>
                        <div className="actions">
                          <button className="btn btn-sm btn-secondary" onClick={() => handleEdit(category)}>Edit</button>
                          <button className="btn btn-sm btn-danger" onClick={() => handleDelete(category._id)}>Delete</button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>


      </div>

      {showModal && (
        <div className="modal">
          <div className="modal-content">
            <div className="modal-header">
              <h3>{editCategory ? 'Edit Category' : 'Add Category'}</h3>
              <button className="close-btn" onClick={() => setShowModal(false)}>×</button>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Name</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <label>Description</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  rows="2"
                  style={{ width: '100%', padding: '0.75rem', border: '1px solid #ddd', borderRadius: '6px', fontSize: '1rem' }}
                />
              </div>
              <div className="form-group">
                <label>Content (Materi)</label>
                <textarea
                  value={formData.content}
                  onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                  rows="6"
                  style={{ width: '100%', padding: '0.75rem', border: '1px solid #ddd', borderRadius: '6px', fontSize: '1rem' }}
                />
              </div>
              <button type="submit" className="btn">{editCategory ? 'Update' : 'Add'} Category</button>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

export default Categories
