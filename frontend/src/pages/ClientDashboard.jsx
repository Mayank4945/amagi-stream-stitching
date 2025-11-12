import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import toast from 'react-hot-toast';
import { io } from 'socket.io-client';
import GridCustomizer from '../components/client/GridCustomizer';
import VideoGridLive from '../components/client/VideoGridLive';
import ClientHeader from '../components/client/ClientHeader';

const ClientDashboard = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [socket, setSocket] = useState(null);
  const [streams, setStreams] = useState([]);
  const [gridConfig, setGridConfig] = useState({
    layout: '2x2',
    resolution: '1280x720',
    framerate: 30,
    bitrate: '2000k',
  });
  const [selectedAudioPosition, setSelectedAudioPosition] = useState(0);
  const [isStitching, setIsStitching] = useState(false);
  const [outputUrl, setOutputUrl] = useState(null);

  useEffect(() => {
    // Check authentication
    const token = localStorage.getItem('token');
    const storedUser = JSON.parse(localStorage.getItem('user') || '{}');
    
    if (!token || storedUser.role !== 'client') {
      toast.error('Please login as client');
      navigate('/login');
      return;
    }

    setUser(storedUser);
    axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;

    // Initialize Socket.IO
    const newSocket = io('http://localhost:3000');
    setSocket(newSocket);

    // Fetch available streams
    fetchStreams();

    // Fetch stitch status
    fetchStitchStatus();

    return () => {
      newSocket?.disconnect();
    };
  }, [navigate]);

  useEffect(() => {
    if (!socket) return;

    socket.on('stitch:started', () => {
      setIsStitching(true);
      toast.success('Streaming started!');
    });

    socket.on('stitch:stopped', () => {
      setIsStitching(false);
      setOutputUrl(null);
      toast.success('Streaming stopped');
    });

    socket.on('audio:changed', (data) => {
      toast.success(`Audio switched to position ${data.position}`);
    });

    return () => {
      socket.off('stitch:started');
      socket.off('stitch:stopped');
      socket.off('audio:changed');
    };
  }, [socket]);

  const fetchStreams = async () => {
    try {
      const response = await axios.get('http://localhost:3000/api/streams');
      setStreams(response.data.data);
    } catch (error) {
      console.error('Failed to fetch streams:', error);
    }
  };

  const fetchStitchStatus = async () => {
    try {
      const response = await axios.get('http://localhost:3000/api/stitch/status');
      const status = response.data.data;
      setIsStitching(status.isRunning);
      if (status.isRunning) {
        setOutputUrl(status.outputUrl);
        setGridConfig(status.config);
      }
    } catch (error) {
      console.error('Failed to fetch stitch status:', error);
    }
  };

  const handleStartStreaming = async () => {
    try {
      const response = await axios.post('http://localhost:3000/api/stitch/start', gridConfig);
      setOutputUrl(response.data.data.outputUrl);
      toast.success('Streaming started successfully!');
    } catch (error) {
      toast.error(error.response?.data?.error || 'Failed to start streaming');
    }
  };

  const handleStopStreaming = async () => {
    try {
      await axios.post('http://localhost:3000/api/stitch/stop');
      toast.success('Streaming stopped');
    } catch (error) {
      toast.error('Failed to stop streaming');
    }
  };

  const handleVideoClick = async (position) => {
    if (!isStitching) {
      toast.error('Please start streaming first');
      return;
    }

    try {
      setSelectedAudioPosition(position);
      await axios.post('http://localhost:3000/api/stitch/audio-source', { position });
    } catch (error) {
      toast.error('Failed to change audio source');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
    toast.success('Logged out successfully');
  };

  return (
    <div style={styles.container}>
      <ClientHeader user={user} onLogout={handleLogout} />
      
      <div style={styles.content}>
        {/* Left Sidebar - Grid Customizer */}
        <div style={styles.sidebar}>
          <GridCustomizer
            gridConfig={gridConfig}
            setGridConfig={setGridConfig}
            streams={streams}
            isStitching={isStitching}
            onStartStreaming={handleStartStreaming}
            onStopStreaming={handleStopStreaming}
          />
        </div>

        {/* Main Content - Video Grid */}
        <div style={styles.main}>
          <VideoGridLive
            gridConfig={gridConfig}
            streams={streams}
            selectedAudioPosition={selectedAudioPosition}
            onVideoClick={handleVideoClick}
            outputUrl={outputUrl}
            isStitching={isStitching}
          />
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: {
    minHeight: '100vh',
    background: '#0f172a',
    display: 'flex',
    flexDirection: 'column',
  },
  content: {
    display: 'flex',
    flex: 1,
    overflow: 'hidden',
  },
  sidebar: {
    width: '360px',
    background: '#1e293b',
    borderRight: '1px solid #334155',
    overflowY: 'auto',
  },
  main: {
    flex: 1,
    overflowY: 'auto',
    padding: '24px',
  },
};

export default ClientDashboard;
