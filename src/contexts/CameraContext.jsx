import React, { createContext, useContext, useState } from 'react';

const CameraContext = createContext();

export const useCamera = () => {
    const context = useContext(CameraContext);
    if (!context) {
        throw new Error('useCamera must be used within CameraProvider');
    }
    return context;
};

export const CameraProvider = ({ children }) => {
    const [hasPermission, setHasPermission] = useState(false);
    const [isRequesting, setIsRequesting] = useState(false);
    const [error, setError] = useState(null);

    const requestPermission = async () => {
        setIsRequesting(true);
        setError(null);

        try {
            const stream = await navigator.mediaDevices.getUserMedia({ video: true });

            // Stop the stream after permission granted
            stream.getTracks().forEach(track => track.stop());

            setHasPermission(true);
            setIsRequesting(false);
            return true;
        } catch (err) {
            console.error('Camera permission denied:', err);
            setError(err.message || 'Camera access denied');
            setHasPermission(false);
            setIsRequesting(false);
            return false;
        }
    };

    const resetPermission = () => {
        setHasPermission(false);
        setError(null);
    };

    const value = {
        hasPermission,
        isRequesting,
        error,
        requestPermission,
        resetPermission
    };

    return (
        <CameraContext.Provider value={value}>
            {children}
        </CameraContext.Provider>
    );
};
