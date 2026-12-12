
import {
  Users,
  UserRound,
  CalendarCheck,
  TrendingUp,
  ArrowUpRight
} from 'lucide-react'

function Dashboard() {

  const stats = [
    {
      title: 'Total Leads',
      value: '250',
      change: '+12.5%',
      icon: Users,
      color: 'bg-blue-100 text-blue-600'
    },
    {
      title: 'Total Customers',
      value: '120',
      change: '+8.2%',
      icon: UserRound,
      color: 'bg-green-100 text-green-600'
    },
    {
      title: 'Pending Follow-ups',
      value: '18',
      change: 'Today',
      icon: CalendarCheck,
      color: 'bg-orange-100 text-orange-600'
    },
    {
      title: 'Conversion Rate',
      value: '48%',
      change: '+5.4%',
      icon: TrendingUp,
      color: 'bg-purple-100 text-purple-600'
    }
  ]

  return (
    <div className="space-y-8">

      {/* Page Heading */}
      <div>
        <h1 className="text-2xl font-bold text-slate-800">
          Dashboard
        </h1>

        <p className="text-slate-500 mt-1">
          Welcome back! Here's what's happening with your CRM.
        </p>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">

        {stats.map((item) => {
          const Icon = item.icon

          return (
            <div
              key={item.title}
              className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm"
            >

              <div className="flex items-center justify-between">

                <div>
                  <p className="text-sm text-slate-500">
                    {item.title}
                  </p>

                  <h2 className="text-3xl font-bold text-slate-800 mt-3">
                    {item.value}
                  </h2>
                </div>

                <div className={`p-3 rounded-xl ${item.color}`}>
                  <Icon size={25} />
                </div>

              </div>

              <div className="flex items-center gap-1 mt-4 text-sm text-green-600">
                <ArrowUpRight size={16} />
                <span>{item.change}</span>
                <span className="text-slate-400 ml-1">
                  vs last month
                </span>
              </div>

            </div>
          )
        })}

      </div>

      {/* Recent Activity */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm">

        <div className="p-6 border-b border-slate-200">
          <h2 className="text-lg font-bold text-slate-800">
            Recent Leads
          </h2>

          <p className="text-sm text-slate-500 mt-1">
            Recently added enquiries
          </p>
        </div>

        <div className="p-6 overflow-x-auto">

          <table className="w-full text-left">

            <thead>
              <tr className="text-sm text-slate-500 border-b">
                <th className="pb-4">Name</th>
                <th className="pb-4">Course</th>
                <th className="pb-4">Phone</th>
                <th className="pb-4">Status</th>
              </tr>
            </thead>

            <tbody className="text-sm">

              <tr className="border-b">
                <td className="py-4 font-medium">Rahul Sharma</td>
                <td>Full Stack Development</td>
                <td>9876543210</td>
                <td>
                  <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs">
                    New
                  </span>
                </td>
              </tr>

              <tr className="border-b">
                <td className="py-4 font-medium">Priya Verma</td>
                <td>Data Analytics</td>
                <td>9876543211</td>
                <td>
                  <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs">
                    Interested
                  </span>
                </td>
              </tr>

              <tr>
                <td className="py-4 font-medium">Amit Singh</td>
                <td>Full Stack Development</td>
                <td>9876543212</td>
                <td>
                  <span className="bg-orange-100 text-orange-700 px-3 py-1 rounded-full text-xs">
                    Contacted
                  </span>
                </td>
              </tr>

            </tbody>

          </table>

        </div>

      </div>

    </div>
  )
}

export default Dashboard
