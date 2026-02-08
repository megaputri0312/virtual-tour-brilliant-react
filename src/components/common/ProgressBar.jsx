import React from 'react';
import './ProgressBar.css';

const ProgressBar = ({ progress = 0, color = '#04c462', height = 4 }) => {
    return (
        <div className="progress-bar-container" style={{ height: `${height}px` }}>
            <div
                className="progress-bar-fill"
                style={{
                    width: `${Math.min(100, Math.max(0, progress))}%`,
                    backgroundColor: color
                }}
            />
        </div>
    );
};

export default ProgressBar;
