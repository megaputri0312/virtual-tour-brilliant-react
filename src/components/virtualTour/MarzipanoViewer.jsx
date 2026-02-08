import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Marzipano from 'marzipano';
import { roomsData, getRoomById } from '../../data/roomsData';
import { useDayNightToggle } from '../../hooks/useDayNightToggle';
import './MarzipanoViewer.css';

const MarzipanoViewer = () => {
    const viewerRef = useRef(null);
    const containerRef = useRef(null);
    const [viewer, setViewer] = useState(null);
    const [currentRoomId, setCurrentRoomId] = useState('room-1');
    const [scenes, setScenes] = useState({});
    const [showRoomList, setShowRoomList] = useState(false);
    const { isDay } = useDayNightToggle(2000);

    // Initialize Marzipano viewer
    useEffect(() => {
        if (!containerRef.current || viewer) return;

        const newViewer = new Marzipano.Viewer(containerRef.current, {
            controls: {
                mouseViewMode: 'drag'
            }
        });

        setViewer(newViewer);
        viewerRef.current = newViewer;

        return () => {
            if (viewerRef.current) {
                viewerRef.current.destroy();
            }
        };
    }, []);

    // Create scenes for all rooms
    useEffect(() => {
        if (!viewer) return;

        const newScenes = {};

        roomsData.forEach(room => {
            // Create source for equirectangular image
            const source = Marzipano.ImageUrlSource.fromString(room.image);

            // Create geometry
            const geometry = new Marzipano.EquirectGeometry([{ width: 4000 }]);

            // Create view with limits
            const limiter = Marzipano.RectilinearView.limit.traditional(
                4096,
                100 * Math.PI / 180,
                120 * Math.PI / 180
            );
            const view = new Marzipano.RectilinearView(
                { yaw: 0, pitch: 0, fov: Math.PI / 2 },
                limiter
            );

            // Create scene
            const scene = viewer.createScene({
                source: source,
                geometry: geometry,
                view: view,
                pinFirstLevel: true
            });

            newScenes[room.id] = scene;
        });

        setScenes(newScenes);
    }, [viewer]);

    // Add hotspots to current scene
    useEffect(() => {
        if (!viewer || !scenes[currentRoomId]) return;

        const currentRoom = getRoomById(currentRoomId);
        const scene = scenes[currentRoomId];

        // Clear existing hotspots
        scene.hotspotContainer().destroyHotspot = function (hotspot) {
            this.domElement().removeChild(hotspot.domElement());
        };
        scene.hotspotContainer().listHotspots().forEach(hotspot => {
            scene.hotspotContainer().destroyHotspot(hotspot);
        });

        // Add hotspots for current room
        if (currentRoom && currentRoom.hotspots) {
            currentRoom.hotspots.forEach(hotspotData => {
                // Create hotspot element
                const hotspotElement = document.createElement('div');
                hotspotElement.className = 'marzipano-hotspot';
                hotspotElement.innerHTML = `
          <div class="hotspot-circle">
            <div class="hotspot-pulse"></div>
            <div class="hotspot-icon">➜</div>
          </div>
          <div class="hotspot-label">${hotspotData.label}</div>
        `;

                // Add click handler
                hotspotElement.addEventListener('click', () => {
                    switchRoom(hotspotData.targetRoom);
                });

                // Create hotspot
                scene.hotspotContainer().createHotspot(
                    hotspotElement,
                    { yaw: hotspotData.yaw, pitch: hotspotData.pitch }
                );
            });
        }

        // Switch to scene
        scene.switchTo({
            transitionDuration: 1000
        });

        console.log(`📍 Viewing: ${currentRoom?.name || currentRoomId}`);
    }, [currentRoomId, scenes, viewer]);

    // Day/Night effect
    useEffect(() => {
        if (!containerRef.current) return;

        const overlay = containerRef.current.querySelector('.day-night-overlay');
        if (overlay) {
            if (isDay) {
                overlay.style.opacity = '0';
                console.log('☀️ Mode: Siang (terang)');
            } else {
                overlay.style.opacity = '0.3';
                console.log('🌙 Mode: Malam (redup)');
            }
        }
    }, [isDay]);

    const switchRoom = (roomId) => {
        setCurrentRoomId(roomId);
    };

    return (
        <div className="marzipano-container">
            <div ref={containerRef} className="marzipano-viewer" />
            <div className="day-night-overlay" />

            {/* Home button */}
            <Link to="/" className="home-button" title="Kembali ke Homepage">
                <i className="fa fa-home"></i>
            </Link>

            {/* Toggle room list button */}
            <button
                className="toggle-room-list-btn"
                onClick={() => setShowRoomList(!showRoomList)}
                title={showRoomList ? 'Sembunyikan Daftar' : 'Tampilkan Daftar Ruangan'}
            >
                <i className={`fa ${showRoomList ? 'fa-times' : 'fa-list'}`}></i>
            </button>

            {/* Room info overlay */}
            <div className="room-info">
                <h3>{getRoomById(currentRoomId)?.name || 'Loading...'}</h3>
                <p className="room-hint">Klik hotspot (➜) untuk berpindah ruangan</p>
            </div>

            {/* Room list sidebar - conditional rendering */}
            {showRoomList && (
                <div className="room-list">
                    <h4>Daftar Ruangan</h4>
                    <div className="room-list-scroll">
                        {roomsData.map(room => (
                            <button
                                key={room.id}
                                className={`room-item ${currentRoomId === room.id ? 'active' : ''}`}
                                onClick={() => switchRoom(room.id)}
                            >
                                {room.name}
                            </button>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};

export default MarzipanoViewer;
