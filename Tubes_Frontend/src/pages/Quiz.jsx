import { useEffect, useState } from 'react'
import Navbar from '../components/Navbar'
import api from '../api/axios'

function Quiz() {
  const [quizzes, setQuizzes] = useState([])
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [editQuiz, setEditQuiz] = useState(null)
  const [formData, setFormData] = useState({ question: '', answer: '' })

  useEffect(() => {
    fetchQuizzes()
  }, [])

  const fetchQuizzes = async () => {
    try {
      const response = await api.get('/quiz')
      setQuizzes(response.data)
    } catch (error) {
      console.error('Error fetching quizzes:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id) => {
    if (window.confirm('Yakin ingin menghapus kuisioner ini?')) {
      try {
        await api.delete(`/quiz/${id}`)
        fetchQuizzes()
        alert('Kuisioner berhasil dihapus')
      } catch (error) {
        alert('Gagal menghapus kuisioner')
      }
    }
  }

  const handleAddNew = () => {
    setEditQuiz(null)
    setFormData({ question: '', answer: '' })
    setShowModal(true)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    // Validasi data
    if (!formData.question.trim() || !formData.answer.trim()) {
      alert('Pertanyaan dan jawaban tidak boleh kosong')
      return
    }
    
    const payload = {
      question: formData.question.trim(),
      answer: formData.answer.trim()
    }
    
    console.log('Sending data:', payload)
    
    try {
      if (editQuiz) {
        await api.put(`/quiz/${editQuiz._id}`, payload)
        alert('Kuisioner berhasil diupdate')
      } else {
        await api.post('/quiz', payload)
        alert('Kuisioner berhasil ditambahkan')
      }
      setShowModal(false)
      setFormData({ question: '', answer: '' })
      setEditQuiz(null)
      fetchQuizzes()
    } catch (error) {
      console.error('Error:', error.response?.data || error)
      alert('Gagal menyimpan kuisioner: ' + (error.response?.data?.message || error.message))
    }
  }

  const handleEdit = (quiz) => {
    setEditQuiz(quiz)
    setFormData({ question: quiz.question, answer: quiz.answer })
    setShowModal(true)
  }

  return (
    <div className="dashboard-container">
      <Navbar />
      <div className="content">
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
            <h2>Manage Kuisioner</h2>
            <button className="btn btn-sm btn-success" onClick={handleAddNew}>
              + Add Kuisioner
            </button>
          </div>
          
          {loading ? (
            <div className="loading">Loading...</div>
          ) : quizzes.length === 0 ? (
            <div className="empty-state">
              <p>Belum ada kuisioner</p>
            </div>
          ) : (
            <div className="table-container">
              <table>
                <thead>
                  <tr>
                    <th>Pertanyaan</th>
                    <th>Jawaban</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {quizzes.map((quiz) => (
                    <tr key={quiz._id}>
                      <td>{quiz.question}</td>
                      <td>{quiz.answer?.substring(0, 100)}{quiz.answer?.length > 100 ? '...' : ''}</td>
                      <td>
                        <div className="actions">
                          <button className="btn btn-sm btn-secondary" onClick={() => handleEdit(quiz)}>Edit</button>
                          <button className="btn btn-sm btn-danger" onClick={() => handleDelete(quiz._id)}>Delete</button>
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
          <div className="modal-content" style={{ maxWidth: '600px' }}>
            <div className="modal-header">
              <h3>{editQuiz ? 'Edit Kuisioner' : 'Add Kuisioner'}</h3>
              <button className="close-btn" onClick={() => setShowModal(false)}>×</button>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Pertanyaan</label>
                <textarea
                  placeholder="Tulis pertanyaan..."
                  value={formData.question}
                  onChange={(e) => setFormData({ ...formData, question: e.target.value })}
                  rows="3"
                  style={{ width: '100%', padding: '0.75rem', border: '1px solid #ddd', borderRadius: '6px', fontSize: '1rem' }}
                  required
                />
              </div>
              <div className="form-group">
                <label>Jawaban</label>
                <textarea
                  placeholder="Tulis jawaban..."
                  value={formData.answer}
                  onChange={(e) => setFormData({ ...formData, answer: e.target.value })}
                  rows="6"
                  style={{ width: '100%', padding: '0.75rem', border: '1px solid #ddd', borderRadius: '6px', fontSize: '1rem' }}
                  required
                />
              </div>
              <button type="submit" className="btn">{editQuiz ? 'Update' : 'Save'} Kuisioner</button>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

export default Quiz
