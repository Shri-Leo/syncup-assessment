"use client"

import { useEffect, useState } from "react"

import { getFeedsApi } from "../api/feedApi"

import socket from "../sockets/socket"

export default function Home() {

  const [feeds, setFeeds] = useState([])

  const [loading, setLoading] = useState(true)

  const [offset, setOffset] = useState(0)

  const [error, setError] = useState("")

  const LIMIT = 5

  const fetchFeeds = async () => {

    try {

      setError("")

      const response = await getFeedsApi(LIMIT, offset)

      setFeeds(response.data.feeds)

    } catch (error) {

      setError("Failed to fetch feeds. Please try again later.")

      console.log(error)

    } finally {

      setLoading(false)
    }
  }

  useEffect(() => {

    fetchFeeds()

    socket.off("new-feed")

    socket.on("new-feed", (newFeed) => {

      setFeeds((prev) => [
        newFeed,
        ...prev
      ])
    })

    return () => {

      socket.off("new-feed")
    }

  }, [offset])

  return (

    <main className="min-h-screen bg-gradient-to-br from-black via-zinc-900 to-zinc-950 text-white">
      <nav className="sticky top-0 z-50 border-b border-zinc-800 bg-black/70 backdrop-blur-md">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">
              Realtime Feed
            </h1>
            <p className="text-zinc-400 text-sm mt-1">
              Live updates powered by Socket.IO + Redis
            </p>
          </div>
          <a
            href="/admin"
            className="bg-white text-black px-5 py-2 rounded-xl font-semibold hover:scale-105 transition"
          >
            Admin Panel
          </a>
        </div>
      </nav>
      <section className="max-w-5xl mx-auto px-6 py-10">
        {error && (
          <div className="border border-red-700 bg-red-900/30 text-red-300 rounded-2xl px-5 py-4 mb-6">         
            {error}
          </div>
        )}
        {loading ? (
          <div className="flex justify-center py-20">
            <div className="w-12 h-12 border-4 border-zinc-700 border-t-white rounded-full animate-spin" />
          </div>
        ) : feeds.length === 0 ? (
          <div className="border border-dashed border-zinc-700 rounded-3xl p-16 text-center bg-zinc-900/40">
            <h2 className="text-2xl font-semibold mb-3">
              No feeds available
            </h2>
            <p className="text-zinc-400">
              Create a feed from the admin page.
            </p>
          </div>
        ) : (
          <div>
            <div className="space-y-5">
              {feeds.map((feed) => (
                <div key={feed.id} className="border border-zinc-800 bg-zinc-900/70 hover:border-zinc-600 hover:shadow-2xl transition rounded-3xl p-6">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <p className="text-lg md:text-xl font-medium break-words leading-relaxed">
              
                        {feed.message}
              
                      </p>
                      <div className="mt-4 flex items-center gap-3 text-sm text-zinc-400">
              
                        <span className="bg-zinc-800 px-3 py-1 rounded-full">
                          Feed #{feed.id}
                        </span>
              
                        <span>
                          {new Date(feed.created_at).toLocaleString()}
                        </span>
                      </div>
                    </div>
                    <div className="w-3 h-3 rounded-full bg-green-500 mt-2 animate-pulse" />
                  </div>
                </div>
              ))}
            </div>
            <div className="flex items-center justify-center gap-4 mt-10">

              <button
                onClick={() =>
                  setOffset((prev) =>
                    Math.max(prev - LIMIT, 0)
                  )
                }
                disabled={offset === 0}
                className="border border-zinc-700 px-5 py-2 rounded-xl disabled:opacity-40"
              >
                Previous
              </button>
              
              <span className="text-zinc-400">
                Offset: {offset}
              </span>
              
              <button
                onClick={() =>
                  setOffset((prev) =>
                    prev + LIMIT
                  )
                }
                className="border border-zinc-700 px-5 py-2 rounded-xl"
              >
                Next
              </button>
              
            </div>
          </div>
        )}
      </section>
    </main>
  )
}