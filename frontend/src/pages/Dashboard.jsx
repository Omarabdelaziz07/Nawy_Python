import React, { useState, useEffect } from 'react'
import { statsAPI, meetingsAPI, clientsAPI } from '../services/api'
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import moment from 'moment'

const Dashboard = () => {
  const [stats, setStats] = useState(null)
  const [upcomingMeetings, setUpcomingMeetings] = useState([])
  const [recentClients, setRecentClients] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadDashboardData()
  }, [])

  const loadDashboardData = async () => {
    try {
      const [statsRes, meetingsRes, clientsRes] = await Promise.all([
        statsAPI.get(),
        meetingsAPI.getUpcoming(),
        clientsAPI.getAll(5, 0)
      ])

      setStats(statsRes.data)
      setUpcomingMeetings(meetingsRes.data.slice(0, 5))
      setRecentClients(clientsRes.data.slice(0, 5))
    } catch (error) {
      console.error('Error loading dashboard data:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading dashboard...</p>
        </div>
      </div>
    )
  }

  const statCards = [
    { label: 'Total Clients', value: stats?.totalClients || 0, icon: '👥', color: 'bg-blue-500' },
    { label: 'Conversations', value: stats?.totalConversations || 0, icon: '💬', color: 'bg-green-500' },
    { label: 'Upcoming Meetings', value: stats?.upcomingMeetings || 0, icon: '📅', color: 'bg-purple-500' },
    { label: 'Pending Follow-ups', value: stats?.pendingFollowUps || 0, icon: '⏰', color: 'bg-orange-500' }
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold text-gray-800">Dashboard Overview</h2>
        <button
          onClick={loadDashboardData}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          🔄 Refresh
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((card, index) => (
          <div key={index} className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm font-medium">{card.label}</p>
                <p className="text-3xl font-bold text-gray-800 mt-2">{card.value}</p>
              </div>
              <div className={`${card.color} w-14 h-14 rounded-full flex items-center justify-center text-2xl`}>
                {card.icon}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-md p-6">
          <h3 className="text-xl font-bold text-gray-800 mb-4">📅 Upcoming Meetings</h3>
          {upcomingMeetings.length === 0 ? (
            <p className="text-gray-500 text-center py-8">No upcoming meetings</p>
          ) : (
            <div className="space-y-3">
              {upcomingMeetings.map((meeting) => (
                <div key={meeting.id} className="border-l-4 border-blue-500 bg-blue-50 p-4 rounded-r-lg">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="font-semibold text-gray-800">{meeting.name || 'Unknown Client'}</p>
                      <p className="text-sm text-gray-600">{meeting.meeting_type}</p>
                      <p className="text-xs text-gray-500 mt-1">
                        {moment(meeting.scheduled_date).format('MMM DD, YYYY - h:mm A')}
                      </p>
                    </div>
                    <span className="px-3 py-1 bg-green-100 text-green-800 text-xs font-semibold rounded-full">
                      {meeting.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="bg-white rounded-xl shadow-md p-6">
          <h3 className="text-xl font-bold text-gray-800 mb-4">👥 Recent Clients</h3>
          {recentClients.length === 0 ? (
            <p className="text-gray-500 text-center py-8">No clients yet</p>
          ) : (
            <div className="space-y-3">
              {recentClients.map((client) => (
                <div key={client.id} className="border border-gray-200 bg-gray-50 p-4 rounded-lg hover:bg-gray-100 transition-colors">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="font-semibold text-gray-800">{client.name || 'Unknown'}</p>
                      <p className="text-sm text-gray-600">{client.phone_number}</p>
                      <p className="text-xs text-gray-500 mt-1">
                        Joined {moment(client.created_at).fromNow()}
                      </p>
                    </div>
                    <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">
                      View →
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-md p-6">
        <h3 className="text-xl font-bold text-gray-800 mb-4">📊 Activity Overview</h3>
        <div className="h-64 flex items-center justify-center text-gray-500">
          <p>Activity chart will be displayed here with real data</p>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
