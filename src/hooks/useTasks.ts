import useSWR from 'swr'

const fetcher = async (url: string) => {
  const res = await fetch(url)
  
  if (!res.ok) {
    const error = new Error('An error occurred while fetching the data.')

    // @ts-ignore
    error.info = await res.json()
    // @ts-ignore
    error.status = res.status
    throw error
  }
  
  return res.json()
}

export function useTasks(month?: number, year?: number) {
  const params = new URLSearchParams()
  if (month !== undefined) params.append('month', month.toString())
  if (year !== undefined) params.append('year', year.toString())
  
  const url = `/api/tasks${params.toString() ? `?${params.toString()}` : ''}`
  
  const { data, error, mutate } = useSWR(url, fetcher)
  
  return {
    tasks: data || [],
    isLoading: !error && !data,
    isError: !!error,
    error,
    mutate,
  }
}
