// app/profile/addresses/page.tsx
import { getAddresses } from "@/actions/addresses.action";
import AddAddressButton from "@/app/_components/AddAddressButton/AddAddressButton";
import DeleteAddressButton from "@/app/_components/DeleteAddressButton/DeleteAddressButtont";
import { FiMapPin, FiPhone, FiEdit2 } from "react-icons/fi";


export default async function AddressesPage() {
  const addresses = await getAddresses();

  return (
    <div>
      {/* Header */}
      <div className="mb-6 flex items-start justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-gray-900">My Addresses</h2>
          <p className="text-sm text-gray-500">
            Manage your saved delivery addresses
          </p>
        </div>
      <AddAddressButton label="Add Address"/>
      </div>

      {/* Empty state */}
      {(!addresses || addresses.length === 0) && (
        <div className="rounded-2xl border border-gray-100 bg-white py-16 text-center">
          <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-gray-100 text-gray-400">
            <FiMapPin className="h-8 w-8" />
          </div>
          <h3 className="mt-6 font-bold">No Addresses Yet</h3>
          <p className="mt-2 text-sm text-gray-500">
            Add your first delivery address to make checkout faster and easier.
          </p>
          <div className="mt-6 flex justify-center">
            <AddAddressButton label="Add Your First Address"/>
          </div>
        </div>
      )}

      {/* Cards */}
      <div className="space-y-4">
        {addresses?.map((addr) => (
          <div
            key={addr._id}
            className="flex items-start justify-between gap-4 rounded-xl border border-gray-100 bg-white p-4 shadow-sm"
          >
            <div className="flex gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-green-50 text-green-600">
                <FiMapPin />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">{addr.city}</h3>
                <p className="text-sm text-gray-500">{addr.details}</p>
                <div className="mt-2 flex flex-wrap gap-4 text-xs text-gray-500">
                  <span className="flex items-center gap-1">
                    <FiPhone /> {addr.phone}
                  </span>
                  <span>{addr.name}</span>
                </div>
              </div>
            </div>

            <div className="flex gap-2">
              <button
                aria-label="Edit"
                className="rounded-lg border p-2 text-gray-400 hover:text-green-600"
              >
                <FiEdit2 />
              </button>
            <DeleteAddressButton id={addr._id} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
