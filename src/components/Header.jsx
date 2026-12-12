
import {
  Search,
  Bell,
  UserCircle,
  ChevronDown
} from 'lucide-react'

function Header() {
  return (
    <header className="h-20 bg-white border-b border-slate-200 px-8 flex items-center justify-between">

      {/* Search */}
      <div className="relative w-96">
        <Search
          size={20}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
        />

        <input
          type="text"
          placeholder="Search anything..."
          className="w-full pl-10 pr-4 py-2.5 bg-slate-100 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-6">

        {/* Notification */}
        <button className="relative text-slate-600 hover:text-blue-600">
          <Bell size={22} />

          <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white"></span>
        </button>

        {/* Profile */}
        <div className="flex items-center gap-3 cursor-pointer">

          <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center">
            <UserCircle size={25} />
          </div>

          <div>
            <h4 className="text-sm font-semibold text-slate-800">
              Admin User
            </h4>

            <p className="text-xs text-slate-500">
              Administrator
            </p>
          </div>

          <ChevronDown size={17} className="text-slate-500" />

        </div>

      </div>

    </header>
  )
}

export default Header
// - flex – elements ko ek line mein arrange karna.
// - relative aur absolute – search aur notification icon ki positioning.
// - focus:ring – input par click karne par blue border effect.
// - hover – mouse le jaane par effect.