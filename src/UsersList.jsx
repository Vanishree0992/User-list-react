import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchUsers } from "./features/users/usersSlice";

function UsersList() {
  const dispatch = useDispatch();
  const { users, status, error } = useSelector((state) => state.users);

  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    dispatch(fetchUsers());
  }, [dispatch]);

  // Filter users based on search
  const filteredUsers = users.filter((user) =>
    user.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-blue-50 to-green-50 p-8">
      <h1 className="text-4xl font-extrabold text-center mb-6 text-pink-500">
        🌸 User List 🌸
      </h1>

      {/* Search Bar */}
      <div className="flex justify-center mb-8">
        <input
          type="text"
          placeholder="Search users by name..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full max-w-md p-3 rounded-xl shadow-md focus:outline-none focus:ring-2 focus:ring-pink-300"
        />
      </div>

      {/* Loading */}
      {status === "loading" && (
        <p className="text-gray-400 text-center animate-pulse text-lg">
          Loading users...
        </p>
      )}

      {/* Error fetching */}
      {status === "failed" && (
        <p className="text-red-400 text-center font-semibold text-lg">
          Error: {error}
        </p>
      )}

      {/* No users found */}
      {status === "succeeded" && filteredUsers.length === 0 && (
        <p className="text-red-500 text-center font-semibold text-lg mt-6">
          ❌ No users found matching "{searchTerm}"
        </p>
      )}

      {/* Display Users */}
      {status === "succeeded" && filteredUsers.length > 0 && (
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {filteredUsers.map((user) => (
            <div
              key={user.id}
              className="bg-gradient-to-br from-pink-100 via-purple-100 to-blue-100 rounded-3xl p-6 shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300"
            >
              <h2 className="text-2xl font-bold text-purple-700 mb-2">
                {user.name}
              </h2>
              <p className="text-gray-700 mb-1">
                <span className="font-semibold">Username:</span> {user.username}
              </p>
              <p className="text-gray-700 mb-1">
                <span className="font-semibold">Email:</span> {user.email}
              </p>
              <p className="text-gray-700">
                <span className="font-semibold">City:</span> {user.address.city}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default UsersList;
