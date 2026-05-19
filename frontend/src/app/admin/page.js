"use client"

import { useState } from "react"

import { createFeedApi } from "../../api/feedApi"

export default function AdminPage() {

  const [message, setMessage] = useState("")

  const [loading, setLoading] = useState(false)

  const [success, setSuccess] = useState(false)

  const handleSubmit = async (e) => {

    e.preventDefault()

    if (!message.trim()) {
      return
    }

    try {

      setLoading(true)

      await createFeedApi(message)

      setMessage("")

      setSuccess(true)

      setTimeout(() => {

        setSuccess(false)

      }, 2000)

    } catch (error) {

      console.log(error)

    } finally {

      setLoading(false)
    }
  }

  return (

    <main className="min-h-screen bg-gradient-to-br from-black via-zinc-900 to-zinc-950 text-white flex items-center justify-center px-6 py-10">

      <div className="w-full max-w-2xl border border-zinc-800 bg-zinc-900/70 rounded-[32px] p-8 md:p-10 shadow-2xl">

        <div className="mb-8">

          <h1 className="text-4xl font-bold mb-3">
            Admin Feed Creator
          </h1>

          <p className="text-zinc-400 text-lg">
            Publish realtime feed updates instantly.
          </p>

        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-5"
        >

          <div>

            <textarea
              placeholder="Write your realtime feed message here..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              rows={5}
              maxLength={250}
              className="w-full border border-zinc-700 bg-black/40 rounded-2xl p-5 text-lg resize-none outline-none focus:border-white transition"
            />

            <div className="flex items-center justify-between mt-3 text-sm">

              <span className="text-zinc-500">
                Max 250 characters
              </span>

              <span className="text-zinc-400">
                {message.length}/250
              </span>

            </div>

          </div>

          <div className="flex items-center gap-4">

            <button
              type="submit"
              disabled={loading}
              className="bg-white text-black px-8 py-4 rounded-2xl font-bold hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed transition"
            >

              {loading
                ? "Publishing..."
                : "Publish Feed"}

            </button>

            <a
              href="/"
              className="border border-zinc-700 px-6 py-4 rounded-2xl hover:bg-zinc-800 transition"
            >
              View Feed
            </a>

          </div>

          {success && (

            <div className="border border-green-700 bg-green-900/30 text-green-300 rounded-2xl px-5 py-4 animate-pulse">

              Feed published successfully.

            </div>
          )}

        </form>

      </div>

    </main>
  )
}