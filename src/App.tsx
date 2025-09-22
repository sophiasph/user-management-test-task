import React from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { UserList } from './components/UserList';

const queryClient = new QueryClient();

const App: React.FC = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <UserList />
    </QueryClientProvider>
  );
};

export default App;
