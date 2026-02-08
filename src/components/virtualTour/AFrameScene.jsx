import React, { useEffect, useRef, useState } from 'react';
import 'aframe';
import { useDayNightToggle } from '../../hooks/useDayNightToggle';
import './AFrameScene.css';

const rooms = [
    "1.jpg", "2.jpg", "3.jpg",
    "4a.jpg", "4b.jpg",
    "5_a.jpg", "5.jpg", "5b.jpg", "5c.jpg", "5d.jpg", "5e.jpg", "5f.jpg", "5g.jpg",
    "6.jpg", "6a.jpg",
    "7.jpg", "7a.jpg", "7b.jpg",
    "8.jpg", "9.jpg",
    "11.jpg", "11a.jpg", "11b.jpg",
    "12.jpg", "13.jpg", "14.jpg"
];

const AFrameScene = () => {
    const sceneRef = useRef(null);
    const [currentRoom, setCurrentRoom] = useState(0);
    const [currentSrc, setCurrentSrc] = useState(`/assets/foto360/${rooms[0]}`);
    const { isDay } = useDayNightToggle(2000);

    // Change room every 7 seconds
    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentRoom(prev => {
                const next = (prev + 1) % rooms.length;
                setCurrentSrc(`/assets/foto360/${rooms[next]}`);
                console.log(`✅ Menampilkan: ${rooms[next]}`);
                return next;
            });
        }, 7000);

        return () => clearInterval(interval);
    }, []);

    // Update lighting based on day/night
    useEffect(() => {
        const overlay = document.getElementById('overlay');
        if (overlay) {
            if (isDay) {
                overlay.setAttribute('opacity', '0');
                console.log('☀️ Mode: Siang (terang)');
            } else {
                overlay.setAttribute('opacity', '0.4');
                console.log('🌙 Mode: Malam (redup)');
            }
        }
    }, [isDay]);

    return (
        <a-scene ref={sceneRef} embedded>
            {/* 360° panorama skybox */}
            <a-sky
                id="skybox"
                src={currentSrc}
                rotation="0 -90 0"
            />

            {/* Main light */}
            <a-entity
                id="mainLight"
                light="type: directional; color: #fff; intensity: 1.2"
                position="0 3 2"
            />

            {/* Dark overlay for night effect */}
            <a-plane
                id="overlay"
                color="#000"
                opacity="0"
                position="0 0 -1"
                scale="50 50 1"
                material="side: double;"
            />

            {/* Camera with look controls */}
            <a-entity
                id="camera"
                camera
                look-controls
                position="0 1.6 0"
            />
        </a-scene>
    );
};

export default AFrameScene;
