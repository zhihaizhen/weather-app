'use client'

import type { HydrationBoundaryProps } from '@tanstack/react-query'
import { HydrationBoundary } from '@tanstack/react-query'

const HydrateClient = (props: HydrationBoundaryProps) => {
  return <HydrationBoundary {...props} />
}

export default HydrateClient
