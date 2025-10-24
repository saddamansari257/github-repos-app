import React from 'react';
import RepoList from './components/RepoList';
import ErrorMessage from './components/ErrorMessage';
import useRepositories from './hooks/useRepositories';
import './styles/App.css';

function App() {
  const { repos, loading, error, hasMore, loadMore, refresh } = useRepositories();

  return (
    <div className="app">
      <header className="app-header">
        <h1>🔥 Trending GitHub Repos</h1>
        <p>Most starred repositories created in the last 10 days</p>
      </header>

      <main>
        {error ? (
          <ErrorMessage message={error} onRetry={refresh} />
        ) : (
          <RepoList
            repos={repos}
            loading={loading}
            hasMore={hasMore}
            onLoadMore={loadMore}
          />
        )}
      </main>
    </div>
  );
}

export default App;