import React, { useEffect } from 'react';
import './Modal.css';

const Modal = ({
    isOpen,
    onClose,
    children,
    showOverlay = true,
    closeOnOverlayClick = true
}) => {
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }

        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [isOpen]);

    if (!isOpen) return null;

    const handleOverlayClick = (e) => {
        if (closeOnOverlayClick && e.target === e.currentTarget) {
            onClose?.();
        }
    };

    return (
        <>
            {showOverlay && (
                <div
                    className="modal-overlay"
                    onClick={handleOverlayClick}
                />
            )}
            <div
                className="modal-container"
                onClick={handleOverlayClick}
            >
                <div className="modal-content">
                    {children}
                </div>
            </div>
        </>
    );
};

export default Modal;
