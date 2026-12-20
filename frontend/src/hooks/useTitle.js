import { useEffect } from 'react'

const BASE = 'SHADOWMONARCH — Full Stack Java Developer'

export default function useTitle(page) {
  useEffect(() => {
    document.title = page ? `${page} | SHADOWMONARCH` : BASE
  }, [page])
}