import { useState } from "react";

const AdminUsers = () => {
    const [users, setUsers] = useState([]);
    const fetchUsers = async () => {
        try {
            const response = await fetch(`${import.meta.env.VITE_API_URL}/users`);
            if (!response.ok) {
                throw new Error("Failed to fetch users");
            }
            const data = await response.json();
            setUsers(data);
        }
        catch (error) {
            console.error("Error fetching users:", error);
        }
    };
    useState(() => {
        fetchUsers();
    }, []);
    return (
        <div className="px-8 py-4">
            <h1 className="text-2xl font-bold">User List</h1>
            <table className="w-full mt-4 border-collapse border border-gray-300">
                <thead>
                    <tr className="bg-gray-200">
                        <th className="border border-gray-300 px-4 py-2">ID</th>
                        <th className="border border-gray-300 px-4 py-2">Name</th>
                        <th className="border border-gray-300 px-4 py-2">Email</th>
                        <th className="border border-gray-300 px-4 py-2">Created At</th>
                        <th className="border border-gray-300 px-4 py-2">Updated At</th>
                    </tr>
                </thead>
                <tbody>
                    {users.map((user) => (
                        <tr key={user.id}>
                            <td className="border border-gray-300 px-4 py-2">{user.id}</td>
                            <td className="border border-gray-300 px-4 py-2">{user.full_name}</td>
                            <td className="border border-gray-300 px-4 py-2">{user.email}</td>
                            <td className="border border-gray-300 px-4 py-2">
                                <>
                                    Date: {user.created_at.split("T")[0]}
                                    <br />
                                    Time: {user.created_at.split("T")[1].split("Z")[0]}
                                </>
                            </td>
                            <td className="border border-gray-300 px-4 py-2">
                                <>
                                    Date: {user.updated_at.split("T")[0]}
                                    <br />
                                    Time: {user.updated_at.split("T")[1].split("Z")[0]}
                                </>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default AdminUsers;