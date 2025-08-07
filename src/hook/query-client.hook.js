import { createSyncStoragePersister } from '@tanstack/query-sync-storage-persister';
import { QueryClient } from '@tanstack/react-query';
import { persistQueryClient } from '@tanstack/react-query-persist-client';

// Create a QueryClient instance
const queryClient = new QueryClient();

// Create a persister
const localStoragePersister = createSyncStoragePersister({
  storage: window.localStorage,
});

// Persist the cache
persistQueryClient({
  queryClient,
  persister: localStoragePersister,
  maxAge: 1000 * 60 * 60 * 24, // 24 hours
  dehydrateOptions: {
    shouldDehydrateQuery: (query) => {
      const key = query.queryKey;
      // Only persist ['user']
      return JSON.stringify(key) === JSON.stringify(['user']);
    },
  },
});

export default queryClient;
