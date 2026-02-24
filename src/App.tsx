import UserList from './components/UserList';

function App() {
  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f8fafc' }}>
      <div className="max-w-6xl mx-auto px-4 py-12 sm:px-6">
        <header className="mb-10 text-center">
          <h1 className="text-4xl font-bold text-slate-800 tracking-tight">
            User <span style={{ color: '#2563eb' }}>Portal</span>
          </h1>
          <p className="mt-2 text-base text-slate-400">
            Browse user profiles fetched live from JSONPlaceholder.
          </p>
        </header>
        <main>
          <UserList />
        </main>
      </div>
    </div>
  );
}

export default App;
