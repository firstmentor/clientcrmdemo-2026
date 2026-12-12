
import { useState } from 'react'
import {
  Plus,
  Search,
  Pencil,
  Trash2,
  X,
  CalendarDays,
  Phone,
  Mail,
  MessageCircle,
  Users,
  CheckCircle,
  Clock
} from 'lucide-react'

function FollowUps() {

  const [followUps, setFollowUps] = useState([
    {
      id: 1,
      name: 'Rahul Sharma',
      phone: '9876543210',
      type: 'Call',
      date: '2026-12-12',
      time: '15:00',
      status: 'Pending',
      notes: 'Admission confirmation ke liye call karna hai'
    },
    {
      id: 2,
      name: 'Priya Verma',
      phone: '9876543211',
      type: 'WhatsApp',
      date: '2026-12-13',
      time: '11:00',
      status: 'Pending',
      notes: 'Course details WhatsApp par bhejni hain'
    },
    {
      id: 3,
      name: 'Amit Singh',
      phone: '9876543212',
      type: 'Meeting',
      date: '2026-12-12',
      time: '17:00',
      status: 'Completed',
      notes: 'Office mein counselling complete'
    }
  ])

  const initialForm = {
    name: '',
    phone: '',
    type: 'Call',
    date: '',
    time: '',
    status: 'Pending',
    notes: ''
  }

  const [formData, setFormData] = useState(initialForm)
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')
  const [showModal, setShowModal] = useState(false)
  const [editId, setEditId] = useState(null)

  // Filter Follow-ups
  const filteredFollowUps = followUps.filter((item) => {

    const matchesSearch =
      item.name.toLowerCase().includes(search.toLowerCase()) ||
      item.phone.includes(search)

    const matchesStatus =
      statusFilter === 'All' || item.status === statusFilter

    return matchesSearch && matchesStatus
  })

  // Input Change
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  // Add / Update
  const handleSubmit = (e) => {
    e.preventDefault()

    if (editId) {
      setFollowUps(followUps.map((item) =>
        item.id === editId
          ? { ...item, ...formData }
          : item
      ))
    } else {
      setFollowUps([
        ...followUps,
        {
          ...formData,
          id: Date.now()
        }
      ])
    }

    closeModal()
  }

  // Open Add Modal
  const openAddModal = () => {
    setEditId(null)
    setFormData(initialForm)
    setShowModal(true)
  }

  // Open Edit Modal
  const openEditModal = (item) => {
    setEditId(item.id)
    setFormData({
      name: item.name,
      phone: item.phone,
      type: item.type,
      date: item.date,
      time: item.time,
      status: item.status,
      notes: item.notes
    })
    setShowModal(true)
  }

  // Close Modal
  const closeModal = () => {
    setShowModal(false)
    setEditId(null)
    setFormData(initialForm)
  }

  // Delete
  const handleDelete = (id) => {
    if (window.confirm('Delete this follow-up?')) {
      setFollowUps(followUps.filter((item) => item.id !== id))
    }
  }

  // Status Update
  const updateStatus = (id, status) => {
    setFollowUps(followUps.map((item) =>
      item.id === id
        ? { ...item, status }
        : item
    ))
  }

  // Counts
  const total = followUps.length
  const pending = followUps.filter((item) => item.status === 'Pending').length
  const completed = followUps.filter((item) => item.status === 'Completed').length

  const today = new Date().toISOString().split('T')[0]

  const todayCount = followUps.filter(
    (item) => item.date === today
  ).length

  const statusStyle = {
    Pending: 'bg-orange-100 text-orange-700',
    Completed: 'bg-green-100 text-green-700',
    Cancelled: 'bg-red-100 text-red-700'
  }

  const typeIcons = {
    Call: Phone,
    Email: Mail,
    WhatsApp: MessageCircle,
    Meeting: Users
  }

  return (
    <div className="space-y-6">

      {/* Heading */}
      <div className="flex items-center justify-between">

        <div>
          <h1 className="text-2xl font-bold text-slate-800">
            Follow-up Management
          </h1>

          <p className="text-slate-500 mt-1">
            Manage your student calls, meetings and reminders.
          </p>
        </div>

        <button
          onClick={openAddModal}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2.5 rounded-lg"
        >
          <Plus size={20} />
          Add Follow-up
        </button>

      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">

        <StatCard
          title="Total Follow-ups"
          value={total}
          icon={CalendarDays}
          color="bg-blue-100 text-blue-600"
        />

        <StatCard
          title="Today's Follow-ups"
          value={todayCount}
          icon={Clock}
          color="bg-purple-100 text-purple-600"
        />

        <StatCard
          title="Pending"
          value={pending}
          icon={Clock}
          color="bg-orange-100 text-orange-600"
        />

        <StatCard
          title="Completed"
          value={completed}
          icon={CheckCircle}
          color="bg-green-100 text-green-600"
        />

      </div>

      {/* Search and Filter */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 flex flex-wrap justify-between gap-4">

        <div className="relative w-full md:w-96">

          <Search
            size={19}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
          />

          <input
            type="text"
            placeholder="Search student name or phone..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
          />

        </div>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="border border-slate-200 rounded-lg px-4 py-2.5 outline-none"
        >
          <option value="All">All Status</option>
          <option value="Pending">Pending</option>
          <option value="Completed">Completed</option>
          <option value="Cancelled">Cancelled</option>
        </select>

      </div>

      {/* Follow-up Table */}
      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">

        <div className="overflow-x-auto">

          <table className="w-full text-left">

            <thead className="bg-slate-50 text-slate-500 text-sm">
              <tr>
                <th className="px-6 py-4">Student</th>
                <th className="px-6 py-4">Type</th>
                <th className="px-6 py-4">Date & Time</th>
                <th className="px-6 py-4">Notes</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Actions</th>
              </tr>
            </thead>

            <tbody className="text-sm divide-y divide-slate-100">

              {filteredFollowUps.map((item) => {

                const Icon = typeIcons[item.type] || Phone

                return (
                  <tr key={item.id} className="hover:bg-slate-50">

                    <td className="px-6 py-4">
                      <p className="font-semibold text-slate-800">
                        {item.name}
                      </p>
                      <p className="text-xs text-slate-400 mt-1">
                        {item.phone}
                      </p>
                    </td>

                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2 text-slate-600">
                        <Icon size={17} />
                        {item.type}
                      </div>
                    </td>

                    <td className="px-6 py-4 text-slate-600">
                      <p>{item.date}</p>
                      <p className="text-xs text-slate-400 mt-1">
                        {item.time}
                      </p>
                    </td>

                    <td className="px-6 py-4 text-slate-600 max-w-xs">
                      {item.notes}
                    </td>

                    <td className="px-6 py-4">
                      <select
                        value={item.status}
                        onChange={(e) => updateStatus(item.id, e.target.value)}
                        className={`px-3 py-1.5 rounded-full text-xs font-medium outline-none ${statusStyle[item.status]}`}
                      >
                        <option value="Pending">Pending</option>
                        <option value="Completed">Completed</option>
                        <option value="Cancelled">Cancelled</option>
                      </select>
                    </td>

                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">

                        <button
                          onClick={() => openEditModal(item)}
                          className="text-green-600"
                          title="Edit"
                        >
                          <Pencil size={18} />
                        </button>

                        <button
                          onClick={() => handleDelete(item.id)}
                          className="text-red-600"
                          title="Delete"
                        >
                          <Trash2 size={18} />
                        </button>

                      </div>
                    </td>

                  </tr>
                )
              })}

              {filteredFollowUps.length === 0 && (
                <tr>
                  <td colSpan="6" className="text-center py-10 text-slate-400">
                    No follow-ups found.
                  </td>
                </tr>
              )}

            </tbody>

          </table>

        </div>

      </div>

      {/* Add / Edit Modal */}
      {showModal && (

        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">

          <div className="bg-white w-full max-w-lg rounded-xl shadow-xl max-h-[90vh] overflow-y-auto">

            <div className="flex items-center justify-between p-6 border-b">

              <h2 className="text-xl font-bold text-slate-800">
                {editId ? 'Edit Follow-up' : 'Add New Follow-up'}
              </h2>

              <button onClick={closeModal}>
                <X size={22} />
              </button>

            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-4">

              <div>
                <label className="block text-sm font-medium mb-2">
                  Student Name
                </label>

                <input
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="Enter student name"
                  className="w-full border rounded-lg px-4 py-2.5 outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Phone Number
                </label>

                <input
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  placeholder="Enter phone number"
                  className="w-full border rounded-lg px-4 py-2.5 outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Follow-up Type
                </label>

                <select
                  name="type"
                  value={formData.type}
                  onChange={handleChange}
                  className="w-full border rounded-lg px-4 py-2.5 outline-none"
                >
                  <option>Call</option>
                  <option>Email</option>
                  <option>Meeting</option>
                  <option>WhatsApp</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">

                <div>
                  <label className="block text-sm font-medium mb-2">
                    Follow-up Date
                  </label>

                  <input
                    type="date"
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                    required
                    className="w-full border rounded-lg px-3 py-2.5 outline-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    Follow-up Time
                  </label>

                  <input
                    type="time"
                    name="time"
                    value={formData.time}
                    onChange={handleChange}
                    required
                    className="w-full border rounded-lg px-3 py-2.5 outline-none"
                  />
                </div>

              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Notes
                </label>

                <textarea
                  name="notes"
                  value={formData.notes}
                  onChange={handleChange}
                  rows="3"
                  placeholder="Enter follow-up notes..."
                  className="w-full border rounded-lg px-4 py-2.5 outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Status
                </label>

                <select
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                  className="w-full border rounded-lg px-4 py-2.5 outline-none"
                >
                  <option>Pending</option>
                  <option>Completed</option>
                  <option>Cancelled</option>
                </select>
              </div>

              <div className="flex justify-end gap-3 pt-4">

                <button
                  type="button"
                  onClick={closeModal}
                  className="px-5 py-2.5 border rounded-lg"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="px-5 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                  {editId ? 'Update Follow-up' : 'Save Follow-up'}
                </button>

              </div>

            </form>

          </div>

        </div>

      )}

    </div>
  )
}

// Reusable Statistics Card
function StatCard({ title, value, icon: Icon, color }) {
  return (
    <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">

      <div className="flex items-center justify-between">

        <div>
          <p className="text-sm text-slate-500">{title}</p>
          <h2 className="text-3xl font-bold text-slate-800 mt-2">
            {value}
          </h2>
        </div>

        <div className={`p-3 rounded-xl ${color}`}>
          <Icon size={24} />
        </div>

      </div>

    </div>
  )
}

export default FollowUps
