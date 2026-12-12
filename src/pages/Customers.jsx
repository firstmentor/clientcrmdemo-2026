
import { useState } from 'react'
import {
  Plus,
  Search,
  Eye,
  Pencil,
  Trash2,
  X,
  UserRound
} from 'lucide-react'

function Customers() {

  const [customers, setCustomers] = useState([
    {
      id: 1,
      name: 'Rahul Sharma',
      phone: '9876543210',
      email: 'rahul@gmail.com',
      course: 'Full Stack Development',
      admissionDate: '2026-11-10'
    },
    {
      id: 2,
      name: 'Priya Verma',
      phone: '9876543211',
      email: 'priya@gmail.com',
      course: 'Data Analytics',
      admissionDate: '2026-11-15'
    },
    {
      id: 3,
      name: 'Amit Singh',
      phone: '9876543212',
      email: 'amit@gmail.com',
      course: 'Full Stack Development',
      admissionDate: '2026-12-01'
    }
  ])

  const [search, setSearch] = useState('')
  const [showModal, setShowModal] = useState(false)
  const [editId, setEditId] = useState(null)
  const [viewCustomer, setViewCustomer] = useState(null)

  const initialForm = {
    name: '',
    phone: '',
    email: '',
    course: '',
    admissionDate: ''
  }

  const [formData, setFormData] = useState(initialForm)

  // Search Customers
  const filteredCustomers = customers.filter((customer) =>
    customer.name.toLowerCase().includes(search.toLowerCase()) ||
    customer.phone.includes(search)
  )

  // Handle Input
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  // Add / Update Customer
  const handleSubmit = (e) => {
    e.preventDefault()

    if (editId) {
      setCustomers(customers.map((customer) =>
        customer.id === editId
          ? { ...customer, ...formData }
          : customer
      ))
    } else {
      setCustomers([
        ...customers,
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
  const openEditModal = (customer) => {
    setEditId(customer.id)

    setFormData({
      name: customer.name,
      phone: customer.phone,
      email: customer.email,
      course: customer.course,
      admissionDate: customer.admissionDate
    })

    setShowModal(true)
  }

  // Close Modal
  const closeModal = () => {
    setShowModal(false)
    setEditId(null)
    setFormData(initialForm)
  }

  // Delete Customer
  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this customer?')) {
      setCustomers(customers.filter((customer) => customer.id !== id))
    }
  }

  return (
    <div className="space-y-6">

      {/* Heading */}
      <div className="flex items-center justify-between">

        <div>
          <h1 className="text-2xl font-bold text-slate-800">
            Customer Management
          </h1>

          <p className="text-slate-500 mt-1">
            Manage your admitted students and customers.
          </p>
        </div>

        <button
          onClick={openAddModal}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2.5 rounded-lg"
        >
          <Plus size={20} />
          Add Customer
        </button>

      </div>

      {/* Total Customers */}
      <div className="bg-white border border-slate-200 rounded-xl p-5">
        <div className="flex items-center justify-between">

          <div>
            <p className="text-sm text-slate-500">
              Total Customers
            </p>

            <h2 className="text-3xl font-bold text-slate-800 mt-2">
              {customers.length}
            </h2>
          </div>

          <div className="bg-green-100 text-green-600 p-3 rounded-xl">
            <UserRound size={25} />
          </div>

        </div>
      </div>

      {/* Search */}
      <div className="bg-white border border-slate-200 rounded-xl p-5">

        <div className="relative w-full md:w-96">

          <Search
            size={19}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
          />

          <input
            type="text"
            placeholder="Search customer name or phone..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
          />

        </div>

      </div>

      {/* Customer Table */}
      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">

        <div className="overflow-x-auto">

          <table className="w-full text-left">

            <thead className="bg-slate-50 text-slate-500 text-sm">
              <tr>
                <th className="px-6 py-4">Customer</th>
                <th className="px-6 py-4">Phone</th>
                <th className="px-6 py-4">Course</th>
                <th className="px-6 py-4">Admission Date</th>
                <th className="px-6 py-4">Actions</th>
              </tr>
            </thead>

            <tbody className="text-sm divide-y divide-slate-100">

              {filteredCustomers.map((customer) => (

                <tr key={customer.id} className="hover:bg-slate-50">

                  <td className="px-6 py-4">

                    <p className="font-semibold text-slate-800">
                      {customer.name}
                    </p>

                    <p className="text-xs text-slate-400 mt-1">
                      {customer.email}
                    </p>

                  </td>

                  <td className="px-6 py-4 text-slate-600">
                    {customer.phone}
                  </td>

                  <td className="px-6 py-4 text-slate-600">
                    {customer.course}
                  </td>

                  <td className="px-6 py-4 text-slate-600">
                    {customer.admissionDate}
                  </td>

                  <td className="px-6 py-4">

                    <div className="flex items-center gap-3">

                      <button
                        title="View"
                        onClick={() => setViewCustomer(customer)}
                        className="text-blue-600"
                      >
                        <Eye size={18} />
                      </button>

                      <button
                        title="Edit"
                        onClick={() => openEditModal(customer)}
                        className="text-green-600"
                      >
                        <Pencil size={18} />
                      </button>

                      <button
                        title="Delete"
                        onClick={() => handleDelete(customer.id)}
                        className="text-red-600"
                      >
                        <Trash2 size={18} />
                      </button>

                    </div>

                  </td>

                </tr>

              ))}

              {filteredCustomers.length === 0 && (
                <tr>
                  <td colSpan="5" className="text-center py-10 text-slate-400">
                    No customers found.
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
                {editId ? 'Edit Customer' : 'Add New Customer'}
              </h2>

              <button onClick={closeModal}>
                <X size={22} />
              </button>

            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-4">

              <div>
                <label className="block text-sm font-medium mb-2">
                  Customer Name
                </label>

                <input
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="Enter customer name"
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
                  Admission Date
                </label>

                <input
                  type="date"
                  name="admissionDate"
                  value={formData.admissionDate}
                  onChange={handleChange}
                  required
                  className="w-full border rounded-lg px-4 py-2.5 outline-none"
                />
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
                  {editId ? 'Update Customer' : 'Save Customer'}
                </button>

              </div>

            </form>

          </div>

        </div>

      )}

      {/* View Customer Modal */}
      {viewCustomer && (

        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">

          <div className="bg-white w-full max-w-md rounded-xl shadow-xl">

            <div className="flex items-center justify-between p-6 border-b">

              <h2 className="text-xl font-bold text-slate-800">
                Customer Details
              </h2>

              <button onClick={() => setViewCustomer(null)}>
                <X size={22} />
              </button>

            </div>

            <div className="p-6 space-y-4">

              <div>
                <p className="text-sm text-slate-500">Name</p>
                <p className="font-semibold">{viewCustomer.name}</p>
              </div>

              <div>
                <p className="text-sm text-slate-500">Phone</p>
                <p className="font-semibold">{viewCustomer.phone}</p>
              </div>

              <div>
                <p className="text-sm text-slate-500">Email</p>
                <p className="font-semibold">{viewCustomer.email || '-'}</p>
              </div>

              <div>
                <p className="text-sm text-slate-500">Course</p>
                <p className="font-semibold">{viewCustomer.course}</p>
              </div>

              <div>
                <p className="text-sm text-slate-500">Admission Date</p>
                <p className="font-semibold">{viewCustomer.admissionDate}</p>
              </div>

            </div>

            <div className="p-6 border-t text-right">
              <button
                onClick={() => setViewCustomer(null)}
                className="bg-blue-600 text-white px-5 py-2 rounded-lg"
              >
                Close
              </button>
            </div>

          </div>

        </div>

      )}

    </div>
  )
}

export default Customers
