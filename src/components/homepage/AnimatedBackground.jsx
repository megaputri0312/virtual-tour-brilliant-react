import React, { useEffect, useRef, useState } from 'react';
import './AnimatedBackground.css';

const AnimatedBackground = ({ dayImage, nightImage, transitionInterval = 7000 }) => {
    const [isNight, setIsNight] = useState(false);
    const [moveX, setMoveX] = useState(0);

    // Day/Night transition
    useEffect(() => {
        const interval = setInterval(() => {
            setIsNight(prev => !prev);
        }, transitionInterval);

        return () => clearInterval(interval);
    }, [transitionInterval]);

    // 360° rotation
    useEffect(() => {
        let animationId;

        const rotate = () => {
            setMoveX(prev => prev - 0.2);
            animationId = requestAnimationFrame(rotate);
        };

        animationId = requestAnimationFrame(rotate);

        return () => cancelAnimationFrame(animationId);
    }, []);

    return (
        <div className="animated-background">
            <img
                className={`bg-image ${!isNight ? 'active' : ''}`}
                src={dayImage}
                alt="Day"
                style={{ transform: `translateX(${moveX}px)` }}
            />
            <img
                className={`bg-image ${isNight ? 'active' : ''}`}
                src={nightImage}
                alt="Night"
                style={{ transform: `translateX(${moveX}px)` }}
            />
        </div>
    );
};

export default AnimatedBackground;
