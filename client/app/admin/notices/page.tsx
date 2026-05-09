"use client";

import { useEffect, useState } from "react";
import axios from "axios";

interface Notice {
  _id: string;
  title: string;
  content: string;
}

export default function NoticeAdminPage() {

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const [notices, setNotices] = useState<Notice[]>([]);

  useEffect(() => {

    fetchNotices();

  }, []);

  const fetchNotices = async () => {

    try {

      const response = await axios.get(
        "http://localhost:5000/api/notices"
      );

      setNotices(response.data);

    } catch (error) {

      console.log(error);

    }

  };

  const handleSubmit = async (
    e: React.FormEvent
  ) => {

    e.preventDefault();

    try {

      await axios.post(
        "http://localhost:5000/api/notices",
        {
          title,
          content,
        }
      );

      alert("Notice Added");

      setTitle("");
      setContent("");

      fetchNotices();

    } catch (error) {

      console.log(error);

    }

  };

  const deleteNotice = async (id: string) => {

    try {

      await axios.delete(
        `http://localhost:5000/api/notices/${id}`
      );

      fetchNotices();

    } catch (error) {

      console.log(error);

    }

  };

  return (
    <div className="min-h-screen bg-gray-100 p-10">

      <h1 className="text-4xl font-bold text-blue-900 mb-10">
        Notice Management
      </h1>

      {/* Form */}
      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded-2xl shadow-md mb-10"
      >

        <div className="mb-6">

          <label className="block mb-2 font-medium">
            Notice Title
          </label>

          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter notice title"
            className="w-full p-3 border rounded-lg outline-none"
            required
          />

        </div>

        <div className="mb-6">

          <label className="block mb-2 font-medium">
            Notice Content
          </label>

          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Enter notice content"
            rows={5}
            className="w-full p-3 border rounded-lg outline-none"
            required
          ></textarea>

        </div>

        <button
          type="submit"
          className="bg-blue-900 text-white px-6 py-3 rounded-lg"
        >
          Add Notice
        </button>

      </form>

      {/* Notices */}
      <div className="grid gap-6">

        {notices.map((notice) => (

          <div
            key={notice._id}
            className="bg-white p-6 rounded-2xl shadow-md"
          >

            <div className="flex justify-between items-start">

              <div>

                <h2 className="text-2xl font-bold text-blue-900">
                  {notice.title}
                </h2>

                <p className="mt-4 text-gray-700">
                  {notice.content}
                </p>

              </div>

              <button
                onClick={() => deleteNotice(notice._id)}
                className="bg-red-500 text-white px-4 py-2 rounded-lg"
              >
                Delete
              </button>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}