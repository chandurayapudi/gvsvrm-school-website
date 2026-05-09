"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";

interface Contact {
  _id: string;
  name: string;
  phone: string;
  message: string;
}

export default function AdminPage() {

  const router = useRouter();

  const [contacts, setContacts] = useState<Contact[]>([]);

  useEffect(() => {

    const isAdmin = localStorage.getItem("isAdmin");

    if (!isAdmin) {

      router.push("/login");

    } else {

      fetchContacts();

    }

  }, []);

  const fetchContacts = async () => {

    try {

      const response = await axios.get(
        "http://localhost:5000/api/contact"
      );

      setContacts(response.data);

    } catch (error) {

      console.log(error);

    }

  };

  const deleteContact = async (id: string) => {

    try {

      await axios.delete(
        `http://localhost:5000/api/contact/${id}`
      );

      fetchContacts();

    } catch (error) {

      console.log(error);

    }

  };

  const handleLogout = () => {

    localStorage.removeItem("isAdmin");

    router.push("/login");

  };

  return (
    <div className="min-h-screen bg-gray-100 p-10">

      <div className="flex justify-between items-center mb-10">

        <h1 className="text-4xl font-bold text-blue-900">
          Admin Dashboard
        </h1>

        <button
          onClick={handleLogout}
          className="bg-red-500 text-white px-5 py-2 rounded-lg hover:bg-red-600"
        >
          Logout
        </button>

      </div>

      <div className="overflow-x-auto bg-white rounded-2xl shadow-md">

        <table className="w-full">

          <thead className="bg-blue-900 text-white">

            <tr>

              <th className="p-4 text-left">
                Name
              </th>

              <th className="p-4 text-left">
                Phone
              </th>

              <th className="p-4 text-left">
                Message
              </th>

              <th className="p-4 text-left">
                Action
              </th>

            </tr>

          </thead>

          <tbody>

            {contacts.map((contact) => (

              <tr
                key={contact._id}
                className="border-b"
              >

                <td className="p-4">
                  {contact.name}
                </td>

                <td className="p-4">
                  {contact.phone}
                </td>

                <td className="p-4">
                  {contact.message}
                </td>

                <td className="p-4">

                  <button
                    onClick={() => deleteContact(contact._id)}
                    className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600"
                  >
                    Delete
                  </button>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
}