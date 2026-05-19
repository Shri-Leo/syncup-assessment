import db from "../../config/db.js"

export const getAllFeedModel = async (limit, offset) => {
  const result = await db.query(
    `
      SELECT * 
      FROM feeds
      ORDER BY created_at DESC
      LIMIT $1 OFFSET $2
    `,
    [limit, offset]
  )

  return result.rows
}

export const createFeedModel = async (message) => {
  const result = await db.query(
    `
      INSERT INTO feeds (message)
      VALUES ($1)
      RETURNING *
    `,
    [message]
  )

  return result.rows[0]
}