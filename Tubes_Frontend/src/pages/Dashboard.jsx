import { useEffect, useState } from 'react'
import Navbar from '../components/Navbar'
import api from '../api/axios'

function Dashboard() {
  const [stats, setStats] = useState({ users: 0, categories: 0, quiz: 0 })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchStats()
  }, [])

  const fetchStats = async () => {
    try {
      const [usersResponse, categoriesResponse, quizResponse] = await Promise.all([
        api.get('/users'),
        api.get('/categories'),
        api.get('/quiz')
      ])
      setStats({
        users: usersResponse.data.length,
        categories: categoriesResponse.data.length,
        quiz: quizResponse.data.length
      })
    } catch (error) {
      console.error('Error fetching stats:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="dashboard-container">
      <Navbar />
      <div className="content">
        <h1>Dashboard</h1>
        {loading ? (
          <div className="loading">Loading...</div>
        ) : (
          <div className="stats-grid">
            <div className="stat-card">
              <h3>{stats.users}</h3>
              <p>Total Users</p>
            </div>
            <div className="stat-card">
              <h3>{stats.categories}</h3>
              <p>Total Categories</p>
            </div>
            <div className="stat-card">
              <h3>{stats.quiz}</h3>
              <p>Total Kuisioner</p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default Dashboard
