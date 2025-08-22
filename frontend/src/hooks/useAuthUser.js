import React from 'react'
import { getAuthUser } from '../lib/api'
import { useQuery } from '@tanstack/react-query'

export const useAuthUser = () => {
 
  const authUser = useQuery({
    queryKey: ['authUser'],

    queryFn: getAuthUser,
    retry: false, // auth check
  })
  return {isLoading: authUser.isLoading,authUser:authUser.data?.user}
}
