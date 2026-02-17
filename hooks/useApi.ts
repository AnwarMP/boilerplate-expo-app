import { useQuery } from '@tanstack/react-query';

import { api } from '@/lib/api';
import { Post } from '@/types';

async function fetchPosts() {
  const response = await api.get<Post[]>('/posts');
  return response.data;
}

// Example TanStack Query hook with typed response data and default caching behavior.
export function usePosts() {
  return useQuery({
    queryKey: ['posts'],
    queryFn: fetchPosts,
  });
}
