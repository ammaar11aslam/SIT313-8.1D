import { useEffect, useState, useMemo } from 'react'
import dayjs from 'dayjs'
import { listenPosts } from '../services/posts'

export default function usePosts(filters) {
  const [posts, setPosts] = useState([])

  useEffect(() => {
    const unsub = listenPosts(setPosts)
    return () => unsub()
  }, [])

  const filtered = useMemo(() => {
    const { titleQuery, tagQuery, fromDate, toDate, onlyQuestions } = filters || {}

    return posts.filter(p => {
      if (onlyQuestions && p.type !== 'question') return false

      if (titleQuery && !p.title?.toLowerCase().includes(titleQuery.toLowerCase())) {
        return false
      }
      if (tagQuery) {
        const q = tagQuery.toLowerCase()
        const has = (p.tags || []).some(t => t.toLowerCase().includes(q))
        if (!has) return false
      }
      if (fromDate) {
        const created = p.createdAt?.toDate?.() || new Date(0)
        if (dayjs(created).isBefore(dayjs(fromDate), 'day')) return false
      }
      if (toDate) {
        const created = p.createdAt?.toDate?.() || new Date(0)
        if (dayjs(created).isAfter(dayjs(toDate), 'day')) return false
      }
      return true
    })
  }, [posts, filters])

  return { posts: filtered }
}
