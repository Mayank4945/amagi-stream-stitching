import React, { useEffect, useRef } from 'react';
import Hls from 'hls.js';

const StreamGrid = () => {
  const videoRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    const videoSrc = 'http://localhost:3000/output/playlist.m3u8';

    if (Hls.isSupported()) {
      const hls = new Hls({
        enableWorker: true,
        lowLatencyMode: true,
        backBufferLength: 90,
      });

      hls.loadSource(videoSrc);
      hls.attachMedia(video);

      hls.on(Hls.Events.MANIFEST_PARSED, () => {
        console.log('HLS manifest loaded');
      });

      hls.on(Hls.Events.ERROR, (event, data) => {
        console.error('HLS error:', data);
        if (data.fatal) {
          switch (data.type) {
            case Hls.ErrorTypes.NETWORK_ERROR:
              console.log('Network error, trying to recover...');
              hls.startLoad();
              break;
            case Hls.ErrorTypes.MEDIA_ERROR:
              console.log('Media error, trying to recover...');
              hls.recoverMediaError();
              break;
            default:
              console.log('Fatal error, destroying HLS...');
              hls.destroy();
              break;
          }
        }
      });

      return () => {
        hls.destroy();
      };
    } else if (video.canPlayType('application/vnd.apple.mpegurl')) {
      // Native HLS support (Safari)
      video.src = videoSrc;
    }
  }, []);

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Live Stream Monitor</h2>
      
      <div style={styles.videoContainer}>
        <video
          ref={videoRef}
          controls
          autoPlay
          muted
          style={styles.video}
        />
        
        <div style={styles.info}>
          <div style={styles.infoItem}>
            <span style={styles.infoLabel}>Stream URL:</span>
            <span style={styles.infoValue}>
              <a 
                href="http://localhost:3000/output/playlist.m3u8"
                target="_blank"
                rel="noopener noreferrer"
                style={styles.link}
              >
                http://localhost:3000/output/playlist.m3u8
              </a>
            </span>
          </div>
          <div style={styles.infoItem}>
            <span style={styles.infoLabel}>Format:</span>
            <span style={styles.infoValue}>HLS (HTTP Live Streaming)</span>
          </div>
          <div style={styles.infoItem}>
            <span style={styles.infoLabel}>Protocol:</span>
            <span style={styles.infoValue}>Adaptive Bitrate Streaming</span>
          </div>
        </div>
      </div>

      <div style={styles.hints}>
        <h3 style={styles.hintsTitle}>💡 Quick Tips</h3>
        <ul style={styles.hintsList}>
          <li>Start stitching from the Control Panel to see the output</li>
          <li>The stream will appear here once stitching is active</li>
          <li>You can open the stream in VLC or any HLS-compatible player</li>
          <li>For best quality, ensure all input streams are stable</li>
        </ul>
      </div>
    </div>
  );
};

const styles = {
  container: {
    maxWidth: '1400px',
    margin: '0 auto',
  },
  title: {
    fontSize: '28px',
    fontWeight: '700',
    marginBottom: '30px',
    color: 'white',
  },
  videoContainer: {
    background: '#374151',
    borderRadius: '12px',
    overflow: 'hidden',
    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.3)',
    marginBottom: '30px',
  },
  video: {
    width: '100%',
    maxHeight: '70vh',
    display: 'block',
    background: '#000',
  },
  info: {
    padding: '20px',
    borderTop: '1px solid #4b5563',
  },
  infoItem: {
    display: 'flex',
    justifyContent: 'space-between',
    padding: '8px 0',
    borderBottom: '1px solid #4b5563',
  },
  infoLabel: {
    fontSize: '14px',
    fontWeight: '600',
    color: '#9ca3af',
  },
  infoValue: {
    fontSize: '14px',
    color: '#d1d5db',
  },
  link: {
    color: '#60a5fa',
    textDecoration: 'none',
  },
  hints: {
    background: '#374151',
    borderRadius: '12px',
    padding: '24px',
    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.3)',
  },
  hintsTitle: {
    fontSize: '18px',
    fontWeight: '600',
    marginBottom: '16px',
    color: 'white',
  },
  hintsList: {
    listStyle: 'none',
    padding: 0,
    margin: 0,
  },
  hints: {
    background: '#374151',
    borderRadius: '12px',
    padding: '24px',
  },
  hintsTitle: {
    fontSize: '18px',
    fontWeight: '600',
    marginBottom: '16px',
    color: 'white',
  },
  hintsList: {
    margin: 0,
    paddingLeft: '20px',
    color: '#d1d5db',
  },
};

export default StreamGrid;
