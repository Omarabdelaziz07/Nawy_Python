import React, { useState, useEffect } from 'react'
import { clientsAPI, conversationsAPI, messagesAPI } from '../services/api'
import moment from 'moment'

const Clients = () => {
  const [clients, setClients] = useState([])
  const [selectedClient, setSelectedClient] = useState(null)
  const [conversations, setConversations] = useState([])
  const [newMessage, setNewMessage] = useState('')
  const [loading, setLoading] = useState(true)
  const [sending, setSending] = useState(false)

  useEffect(() => {
    loadClients()
  }, [])

  const loadClients = async () => {
    try {
      const response = await clientsAPI.getAll()
      setClients(response.data)
    } catch (error) {
      console.error('Error loading clients:', error)
    } finally {
      setLoading(false)
    }
  }

  const loadClientDetails = async (clientId) => {
    try {
      const [clientRes, conversationsRes] = await Promise.all([
        clientsAPI.getById(clientId),
        conversationsAPI.getByClientId(clientId)
      ])
      setSelectedClient(clientRes.data)
      setConversations(conversationsRes.data.reverse())
    } catch (error) {
      console.error('Error loading client details:', error)
    }
  }

  const handleSendMessage = async () => {
    if (!newMessage.trim() || !selectedClient) return

    setSending(true)
    try {
      await messagesAPI.send(selectedClient.id, newMessage)
      setNewMessage('')
      await loadClientDetails(selectedClient.id)
    } catch (error) {
      console.error('Error sending message:', error)
      alert('Failed to send message')
    } finally {
      setSending(false)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  return (
    <div className="h-full flex flex-col">
      <h2 className="text-3xl font-bold text-gray-800 mb-6">Clients Management</h2>

      <div className="flex-1 grid grid-cols-1 lg:grid-cols-3 gap-6 overflow-hidden">
        <div className="bg-white rounded-xl shadow-md p-6 overflow-y-auto">
          <h3 className="text-xl font-bold text-gray-800 mb-4">All Clients ({clients.length})</h3>
          <div className="space-y-3">
            {clients.map((client) => (
              <div
                key={client.id}
                onClick={() => loadClientDetails(client.id)}
                className={`p-4 rounded-lg cursor-pointer transition-all ${
                  selectedClient?.id === client.id
                    ? 'bg-blue-100 border-2 border-blue-500'
                    : 'bg-gray-50 hover:bg-gray-100 border-2 border-transparent'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-gray-800">{client.name || 'Unknown'}</p>
                    <p className="text-sm text-gray-600">{client.phone_number}</p>
                    <p className="text-xs text-gray-500 mt-1">
                      {moment(client.created_at).fromNow()}
                    </p>
                  </div>
                  <span className="text-2xl">👤</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-2 bg-white rounded-xl shadow-md flex flex-col">
          {selectedClient ? (
            <>
              <div className="p-6 border-b border-gray-200">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-xl font-bold text-gray-800">{selectedClient.name || 'Unknown Client'}</h3>
                    <p className="text-sm text-gray-600">{selectedClient.phone_number}</p>
                    {selectedClient.email && (
                      <p className="text-sm text-gray-600">{selectedClient.email}</p>
                    )}
                  </div>
                  <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                    Edit Client
                  </button>
                </div>
              </div>

              <div className="flex-1 p-6 overflow-y-auto space-y-4">
                {conversations.length === 0 ? (
                  <p className="text-center text-gray-500 py-8">No conversations yet</p>
                ) : (
                  conversations.map((conv) => (
                    <div
                      key={conv.id}
                      className={`flex ${conv.sender === 'client' ? 'justify-start' : 'justify-end'}`}
                    >
                      <div
                        className={`max-w-md px-4 py-3 rounded-lg ${
                          conv.sender === 'client'
                            ? 'bg-gray-100 text-gray-800'
                            : 'bg-blue-600 text-white'
                        }`}
                      >
                        <p className="text-sm font-semibold mb-1">
                          {conv.sender === 'client' ? 'Client' : 'Agent'}
                        </p>
                        <p className="whitespace-pre-wrap">{conv.message}</p>
                        <p className={`text-xs mt-2 ${conv.sender === 'client' ? 'text-gray-500' : 'text-blue-100'}`}>
                          {moment(conv.timestamp).format('MMM DD, h:mm A')}
                        </p>
                      </div>
                    </div>
                  ))
                )}
              </div>

              <div className="p-6 border-t border-gray-200">
                <div className="flex space-x-3">
                  <input
                    type="text"
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                    placeholder="Type a message..."
                    className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    disabled={sending}
                  />
                  <button
                    onClick={handleSendMessage}
                    disabled={sending || !newMessage.trim()}
                    className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
                  >
                    {sending ? '⏳' : '📤'} Send
                  </button>
                </div>
              </div>
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center text-gray-500">
              <div className="text-center">
                <p className="text-6xl mb-4">👥</p>
                <p className="text-xl">Select a client to view conversations</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Clients
