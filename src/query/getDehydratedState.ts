import type { QueryFunction, QueryKey } from '@tanstack/react-query'
import { dehydrate } from '@tanstack/react-query'
import getQueryClient from './getQueryClient'

interface QueryOption {
  queryKey: QueryKey
  queryFn: QueryFunction
}

const getDehydratedState = async (options: QueryOption[] = []) => {
  const queryClient = getQueryClient()
  const tasks = options.map((option) => queryClient.prefetchQuery(option))
  await Promise.allSettled(tasks)
  return dehydrate(queryClient)
}

export default getDehydratedState
