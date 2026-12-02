import {
  FiUser,
  FiSave,
  FiLock,
  FiEye,
} from "react-icons/fi";

const inputClass =
  "w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none placeholder:text-gray-400 focus:border-green-500";

const labelClass = "mb-1.5 block text-xs font-medium text-gray-700";

export default function SettingsPage() {
  return (
    <div>
      {/* Header */}
      <div className="mb-6">
        <h2 className="text-xl font-bold text-gray-900">Account Settings</h2>
        <p className="text-sm text-gray-500">
          Update your profile information and change your password
        </p>
      </div>

      <div className="space-y-6">
        {/* Profile Information */}
        <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
          <div className="p-6">
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-100 text-green-600">
                <FiUser className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-gray-900">
                  Profile Information
                </h3>
                <p className="text-xs text-gray-500">Update your personal details</p>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <label className={labelClass}>Full Name</label>
                <input
                  type="text"
                  defaultValue="Usama"
                  className={inputClass}
                />
              </div>

              <div>
                <label className={labelClass}>Email Address</label>
                <input
                  type="email"
                  placeholder="Enter your email"
                  className={inputClass}
                />
              </div>

              <div>
                <label className={labelClass}>Phone Number</label>
                <input
                  type="tel"
                  placeholder="01xxxxxxxxx"
                  className={inputClass}
                />
              </div>
            </div>

            <button className="mt-6 flex items-center gap-2 rounded-xl bg-green-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-green-600/20 hover:bg-green-700">
              <FiSave />
              Save Changes
            </button>
          </div>

          {/* Account Information */}
          <div className="bg-gray-50 px-6 py-5">
            <h4 className="mb-3 text-sm font-bold text-gray-900">
              Account Information
            </h4>
            <div className="space-y-2 text-xs text-gray-500">
              <div className="flex items-center justify-between">
                <span>User ID</span>
                <span>—</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Role</span>
                <span className="rounded-full bg-green-100 px-2.5 py-1 text-[11px] font-medium text-green-700">
                  User
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Change Password */}
        <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
          <div className="mb-6 flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-100 text-orange-500">
              <FiLock className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-gray-900">Change Password</h3>
              <p className="text-xs text-gray-500">Update your account password</p>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label className={labelClass}>Current Password</label>
              <div className="relative">
                <input
                  type="password"
                  placeholder="Enter your current password"
                  className={`${inputClass} pr-11`}
                />
                <FiEye className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400" />
              </div>
            </div>

            <div>
              <label className={labelClass}>New Password</label>
              <div className="relative">
                <input
                  type="password"
                  placeholder="Enter your new password"
                  className={`${inputClass} pr-11`}
                />
                <FiEye className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400" />
              </div>
              <p className="mt-1.5 text-[11px] text-gray-400">
                Must be at least 6 characters
              </p>
            </div>

            <div>
              <label className={labelClass}>Confirm New Password</label>
              <div className="relative">
                <input
                  type="password"
                  placeholder="Confirm your new password"
                  className={`${inputClass} pr-11`}
                />
                <FiEye className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400" />
              </div>
            </div>
          </div>

          <button className="mt-6 flex items-center gap-2 rounded-xl bg-orange-500 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-orange-500/20 hover:bg-orange-600">
            <FiLock />
            Change Password
          </button>
        </div>
      </div>
    </div>
  );
}