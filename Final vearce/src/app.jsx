import React from 'react';
import { Route, Routes, BrowserRouter as Router } from 'react-router-dom';
import ScrollToTop from './components/ScrollToTop';
import HomePage from './pages/HomePage';
import ReactionsPage from './pages/ReactionsPage';
import ReactionDetailPage from './pages/ReactionDetailPage';
import InteractiveLabPage from './pages/InteractiveLabPage';

function App() {
    return (
        <Router>
            <ScrollToTop />
            <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/reactions" element={<ReactionsPage />} />
                <Route path="/reactions/:id" element={<ReactionDetailPage />} />
                <Route path="/lab" element={<InteractiveLabPage />} />
                <Route path="*" element={
                    <div className="min-h-screen flex flex-col items-center justify-center bg-background text-foreground">
                        <h1 className="text-6xl font-bold mb-4">404</h1>
                        <p className="text-xl text-muted-foreground mb-8">This page doesn't exist.</p>
                        <a href="/" className="px-6 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition">
                            Back to Home
                        </a>
                    </div>
                } />
            </Routes>
        </Router>
    );
}

export default App;