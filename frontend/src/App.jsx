import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import ApplicationsList from './pages/ApplicationsList';
import AddApplication from './pages/AddApplication';
import EditApplication from './pages/EditApplication';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <div className="app">
        <header className="app-header">
          <h1>Job Application Tracker</h1>
        </header>
        <main className="app-main">
          <nav className="app-nav">
            <ul>
              <li><a href="/">Dashboard</a></li>
              <li><a href="/applications">All Applications</a></li>
              <li><a href="/applications/add">Add Application</a></li>
            </ul>
          </nav>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/applications" element={<ApplicationsList />} />
            <Route path="/applications/add" element={<AddApplication />} />
            <Route path="/applications/edit/:id" element={<EditApplication />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;