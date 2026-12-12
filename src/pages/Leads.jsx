
import { useState } from 'react'
import {
  Plus,
  Search,
  Eye,
  Pencil,
  Trash2,
  X
} from 'lucide-react'

function Leads() {
  const [leads, setLeads] = useState([
    {
      id: 1,
      name: 'Rahul Sharma',
      phone: '9876543210',
      email: 'rahul@gmail.com',
      course: 'Full Stack Development',
      status: 'New'
    },
    {
      id: 2,
      name: 'Priya Verma',
      phone: '9876543211',
      email: 'priya@gmail.com',
      course: 'Data Analytics',
      status: 'Interested'
    },
    {
      id: 3,
      name: 'Amit Singh',
      phone: '9876543212',
      email: 'amit@gmail.com',
      course: 'Full Stack Development',
      status: 'Contacted'
    }
  ])

  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')
  const [showModal, setShowModal] = useState(false)
  const [editId, setEditId] = useState(null)

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    course: '',
    status: 'New'
  })

  const filteredLeads = leads.filter((lead) => {
    const matchesSearch =
      lead.name.toLowerCase().includes(search.toLowerCase()) ||
      lead.phone.includes(search)

    const matchesStatus =
      statusFilter === 'All' || lead.status === statusFilter

    return matchesSearch && matchesStatus
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    if (editId) {
      setLeads(leads.map((lead) =>
        lead.id === editId
          ? { ...lead, ...formData }
          : lead
      ))
    } else {
      setLeads([
        ...leads,
        { ...formData, id: Date.now() }
      ])
    }

    closeModal()
  }

  const openAddModal = () => {
    setEditId(null)
    setFormData({
      name: '',
      phone: '',
      email: '',
      course: '',
      status: 'New'
    })
    setShowModal(true)
  }

  const openEditModal = (lead) => {
    setEditId(lead.id)
    setFormData({
      name: lead.name,
      phone: lead.phone,
      email: lead.email,
      course: lead.course,
      status: lead.status
    })
    setShowModal(true)
  }

  const closeModal = () => {
    setShowModal(false)
    setEditId(null)
  }

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this lead?')) {
      setLeads(leads.filter((lead) => lead.id !== id))
    }
  }

  const statusStyle = {
    New: 'bg-blue-100 text-blue-700',
    Contacted: 'bg-orange-100 text-orange-700',
    Interested: 'bg-green-100 text-green-700'
  }

  return (
    <div className="space-y-6">

      {/* Heading */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">
            Lead Management
          </h1>
          <p className="text-slate-500 mt-1">
            Manage and track your student enquiries.
          </p>
        </div>

        <button
          onClick={openAddModal}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2.5 rounded-lg"
        >
          <Plus size={20} />
          Add New Lead
        </button>
      </div>

      {/* Count */}
      <div className="bg-white border border-slate-200 rounded-xl p-5">
        <p className="text-sm text-slate-500">Total Leads</p>
        <h2 className="text-3xl font-bold text-slate-800 mt-2">
          {leads.length}
        </h2>
      </div>

      {/* Search and Filter */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 flex flex-wrap gap-4 justify-between">

        <div className="relative w-full md:w-80">
          <Search
            size={19}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
          />
          <input
            type="text"
            placeholder="Search name or phone..."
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
          <option value="New">New</option>
          <option value="Contacted">Contacted</option>
          <option value="Interested">Interested</option>
        </select>

      </div>

      {/* Leads Table */}
      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">

        <div className="overflow-x-auto">
          <table className="w-full text-left">

            <thead className="bg-slate-50 text-slate-500 text-sm">
              <tr>
                <th className="px-6 py-4">Student</th>
                <th className="px-6 py-4">Phone</th>
                <th className="px-6 py-4">Course</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Actions</th>
              </tr>
            </thead>

            <tbody className="text-sm divide-y divide-slate-100">
              {filteredLeads.map((lead) => (
                <tr key={lead.id} className="hover:bg-slate-50">

                  <td className="px-6 py-4">
                    <p className="font-semibold text-slate-800">
                      {lead.name}
                    </p>
                    <p className="text-slate-400 text-xs mt-1">
                      {lead.email}
                    </p>
                  </td>

                  <td className="px-6 py-4 text-slate-600">
                    {lead.phone}
                  </td>

                  <td className="px-6 py-4 text-slate-600">
                    {lead.course}
                  </td>

                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${statusStyle[lead.status]}`}>
                      {lead.status}
                    </span>
                  </td>

                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <button
                        title="View"
                        className="text-blue-600"
                      >
                        <Eye size={18} />
                      </button>

                      <button
                        title="Edit"
                        onClick={() => openEditModal(lead)}
                        className="text-green-600"
                      >
                        <Pencil size={18} />
                      </button>

                      <button
                        title="Delete"
                        onClick={() => handleDelete(lead.id)}
                        className="text-red-600"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </td>

                </tr>
              ))}

              {filteredLeads.length === 0 && (
                <tr>
                  <td colSpan="5" className="text-center py-10 text-slate-400">
                    No leads found.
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

          <div className="bg-white w-full max-w-lg rounded-xl shadow-xl">

            <div className="flex items-center justify-between p-6 border-b">
              <h2 className="text-xl font-bold text-slate-800">
                {editId ? 'Edit Lead' : 'Add New Lead'}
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
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter email"
                  className="w-full border rounded-lg px-4 py-2.5 outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Course
                </label>
                <select
                  name="course"
                  value={formData.course}
                  onChange={handleChange}
                  required
                  className="w-full border rounded-lg px-4 py-2.5 outline-none"
                >
                  <option value="">Select Course</option>
                  <option>Full Stack Development</option>
                  <option>Data Analytics</option>
                  <option>Python</option>
                  <option>Web Design</option>
                </select>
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
                  <option>New</option>
                  <option>Contacted</option>
                  <option>Interested</option>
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
                  {editId ? 'Update Lead' : 'Save Lead'}
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

    </div>
  )
}

export default Leads
