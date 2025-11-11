import React, { useState, useEffect } from 'react';
import { Toaster } from 'react-hot-toast';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import StreamGrid from './components/StreamGrid';
import ControlPanel from './components/ControlPanel';
import StreamManager from './components/StreamManager';
import { io } from 'socket.io-client';

const socket = io('http://localhost:3000');

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [streams, setStreams] = useState([]);
  const [stitchStatus, setStitchStatus] = useState(null);

  useEffect(() => {
    // Socket.IO event listeners
    socket.on('connect', () => {
      console.log('Connected to server');
      socket.emit('subscribe:streams');
      socket.emit('subscribe:stitch');
    });

    socket.on('stream:added', (stream) => {
      setStreams(prev => [...prev, stream]);
    });

    socket.on('stream:updated', (updatedStream) => {
      setStreams(prev => prev.map(s => s.id === updatedStream.id ? updatedStream : s));
    });

    socket.on('stream:deleted', ({ id }) => {
      setStreams(prev => prev.filter(s => s.id !== id));
    });

    socket.on('stitch:started', (data) => {
      setStitchStatus({ ...data, isRunning: true });
    });

    socket.on('stitch:stopped', (data) => {
      setStitchStatus(prev => ({ ...prev, isRunning: false }));
    });

    return () => {
      socket.off('connect');
      socket.off('stream:added');
      socket.off('stream:updated');
      socket.off('stream:deleted');
      socket.off('stitch:started');
      socket.off('stitch:stopped');
    };
  }, []);

  return (
    <div className="app">
      <Toaster position="top-right" />
      <Header activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main style={{ padding: '20px' }}>
        {activeTab === 'dashboard' && <Dashboard streams={streams} stitchStatus={stitchStatus} />}
        {activeTab === 'streams' && <StreamManager streams={streams} setStreams={setStreams} />}
        {activeTab === 'monitor' && <StreamGrid />}
        {activeTab === 'control' && <ControlPanel streams={streams} stitchStatus={stitchStatus} setStitchStatus={setStitchStatus} />}
      </main>
    </div>
  );
}

export default App;
