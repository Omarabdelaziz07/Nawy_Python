import React, { useState, useEffect } from 'react'
import { settingsAPI } from '../services/api'

const Settings = () => {
  const [settings, setSettings] = useState(null)
  const [formData, setFormData] = useState({
    agent_name: '',
    company_name: ''
  })
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState(null)

  useEffect(() => {
    loadSettings()
  }, [])

  const loadSettings = async () => {
    try {
      const response = await settingsAPI.get()
      setSettings(response.data)
      setFormData({
        agent_name: response.data.agent_name,
        company_name: response.data.company_name
      })
    } catch (error) {
      console.error('Error loading settings:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleSave = async (e) => {
    e.preventDefault()
    setSaving(true)
    setMessage(null)

    try {
      await settingsAPI.update(formData)
      setMessage({ type: 'success', text: 'Settings saved successfully!' })
      await loadSettings()
    } catch (error) {
      console.error('Error saving settings:', error)
      setMessage({ type: 'error', text: 'Failed to save settings' })
    } finally {
      setSaving(false)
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
    <div className="max-w-4xl mx-auto space-y-6">
      <h2 className="text-3xl font-bold text-gray-800">Settings</h2>

      <div className="bg-white rounded-xl shadow-md p-8">
        <h3 className="text-xl font-bold text-gray-800 mb-6">Agent Configuration</h3>
        
        {message && (
          <div
            className={`mb-6 p-4 rounded-lg ${
              message.type === 'success'
                ? 'bg-green-100 text-green-800 border border-green-200'
                : 'bg-red-100 text-red-800 border border-red-200'
            }`}
          >
            {message.text}
          </div>
        )}

        <form onSubmit={handleSave} className="space-y-6">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Agent Name
            </label>
            <input
              type="text"
              value={formData.agent_name}
              onChange={(e) => setFormData({ ...formData, agent_name: e.target.value })}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="e.g., Omar Abdelaziz"
              required
            />
            <p className="mt-2 text-sm text-gray-600">
              This is the name the AI chatbot will use when interacting with clients
            </p>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Company Name
            </label>
            <input
              type="text"
              value={formData.company_name}
              onChange={(e) => setFormData({ ...formData, company_name: e.target.value })}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="e.g., Town Capital"
              required
            />
            <p className="mt-2 text-sm text-gray-600">
              The company name that will be mentioned in conversations
            </p>
          </div>

          <div className="pt-4">
            <button
              type="submit"
              disabled={saving}
              className="w-full px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-semibold disabled:bg-gray-400 disabled:cursor-not-allowed"
            >
              {saving ? 'Saving...' : '💾 Save Settings'}
            </button>
          </div>
        </form>
      </div>

      <div className="bg-white rounded-xl shadow-md p-8">
        <h3 className="text-xl font-bold text-gray-800 mb-4">WhatsApp Integration</h3>
        <div className="space-y-4">
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <h4 className="font-semibold text-blue-900 mb-2">📱 Setup Instructions</h4>
            <ol className="list-decimal list-inside space-y-2 text-sm text-blue-800">
              <li>Create a Twilio account at twilio.com</li>
              <li>Get your WhatsApp Business API credentials</li>
              <li>Configure the webhook URL in Twilio dashboard</li>
              <li>Add your credentials to the backend .env file</li>
              <li>Restart the backend server</li>
            </ol>
          </div>

          <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
            <h4 className="font-semibold text-gray-900 mb-2">🔗 Webhook URL</h4>
            <code className="block bg-gray-800 text-green-400 p-3 rounded text-sm">
              http://your-server-url:3001/webhook/whatsapp
            </code>
            <p className="mt-2 text-sm text-gray-600">
              Configure this URL in your Twilio WhatsApp sandbox settings
            </p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-md p-8">
        <h3 className="text-xl font-bold text-gray-800 mb-4">System Information</h3>
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-gray-50 p-4 rounded-lg">
            <p className="text-sm text-gray-600">Version</p>
            <p className="text-lg font-semibold text-gray-800">1.0.0</p>
          </div>
          <div className="bg-gray-50 p-4 rounded-lg">
            <p className="text-sm text-gray-600">AI Model</p>
            <p className="text-lg font-semibold text-gray-800">GPT-4</p>
          </div>
          <div className="bg-gray-50 p-4 rounded-lg">
            <p className="text-sm text-gray-600">Last Updated</p>
            <p className="text-lg font-semibold text-gray-800">
              {settings ? new Date(settings.updated_at).toLocaleDateString() : 'N/A'}
            </p>
          </div>
          <div className="bg-gray-50 p-4 rounded-lg">
            <p className="text-sm text-gray-600">Status</p>
            <p className="text-lg font-semibold text-green-600">● Active</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Settings
