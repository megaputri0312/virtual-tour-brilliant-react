import React, { useState } from 'react';
import RegistrationForm from '../components/registration/RegistrationForm';
import TutorialBox from '../components/registration/TutorialBox';
import ConfirmationPopup from '../components/registration/ConfirmationPopup';
import Button from '../components/common/Button';
import { useForm } from '../contexts/FormContext';
import { exportToCSV } from '../utils/csvExport';
import './RegistrationPage.css';

const RegistrationPage = () => {
    const { registrants } = useForm();
    const [showConfirmation, setShowConfirmation] = useState(false);
    const [confirmationData, setConfirmationData] = useState(null);

    const handleSubmitSuccess = (data) => {
        setConfirmationData(data);
        setShowConfirmation(true);
    };

    const handleExportCSV = () => {
        const csvData = registrants.map(r => ({
            Nama: r.nama,
            Email: r.email,
            WA: r.wa,
            Program: r.program,
            Level: r.level,
            File: r.fileName,
            Timestamp: r.timestamp
        }));

        exportToCSV(csvData, 'pendaftar_brilliant.csv');
    };

    return (
        <div className="registration-page">
            {/* Background */}
            <div className="registration-background" />

            {/* Form */}
            <RegistrationForm onSubmitSuccess={handleSubmitSuccess} />

            {/* Export Button */}
            {registrants.length > 0 && (
                <div className="export-btn-container">
                    <Button
                        variant="success"
                        size="small"
                        onClick={handleExportCSV}
                    >
                        💾 Export ke Excel
                    </Button>
                </div>
            )}

            {/* Tutorial Box */}
            <TutorialBox />

            {/* Confirmation Popup */}
            <ConfirmationPopup
                isOpen={showConfirmation}
                onClose={() => setShowConfirmation(false)}
                data={confirmationData}
            />
        </div>
    );
};

export default RegistrationPage;
