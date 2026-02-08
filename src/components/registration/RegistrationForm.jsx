import React, { useState } from 'react';
import Button from '../common/Button';
import { validateForm } from '../../utils/formValidation';
import { useForm } from '../../contexts/FormContext';
import './RegistrationForm.css';

const RegistrationForm = ({ onSubmitSuccess }) => {
    const { addRegistrant, totalRegistrants } = useForm();
    const [formData, setFormData] = useState({
        nama: '',
        email: '',
        wa: '',
        program: 'Speaking',
        level: 'Basic',
        file: null
    });
    const [errors, setErrors] = useState({});
    const [fileName, setFileName] = useState('');

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        // Clear error when user types
        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: '' }));
        }
    };

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        setFormData(prev => ({ ...prev, file }));
        setFileName(file ? file.name : '');
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const validation = validateForm(formData);

        if (!validation.isValid) {
            setErrors(validation.errors);
            return;
        }

        // Add to context
        const submittedData = {
            ...formData,
            fileName: fileName || 'Tidak ada'
        };

        addRegistrant(submittedData);

        // Call success callback
        onSubmitSuccess?.(submittedData);

        // Reset form
        setFormData({
            nama: '',
            email: '',
            wa: '',
            program: 'Speaking',
            level: 'Basic',
            file: null
        });
        setFileName('');
        setErrors({});
    };

    return (
        <div className="registration-form-container">
            <h3>Daftar Brilliant English Course</h3>

            <form onSubmit={handleSubmit}>
                <div className="input-box">
                    <i className="fa fa-user"></i>
                    <input
                        name="nama"
                        value={formData.nama}
                        onChange={handleChange}
                        placeholder="Nama Anda"
                        className={errors.nama ? 'error' : ''}
                    />
                    {errors.nama && <span className="error-message">{errors.nama}</span>}
                </div>

                <div className="input-box">
                    <i className="fa fa-envelope"></i>
                    <input
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="Email"
                        className={errors.email ? 'error' : ''}
                    />
                    {errors.email && <span className="error-message">{errors.email}</span>}
                </div>

                <div className="input-box">
                    <i className="fa-brands fa-whatsapp"></i>
                    <input
                        name="wa"
                        value={formData.wa}
                        onChange={handleChange}
                        placeholder="WhatsApp"
                        className={errors.wa ? 'error' : ''}
                    />
                    {errors.wa && <span className="error-message">{errors.wa}</span>}
                </div>

                <select
                    name="program"
                    value={formData.program}
                    onChange={handleChange}
                >
                    <option>Speaking</option>
                    <option>Grammar</option>
                    <option>Vocabulary</option>
                </select>

                <select
                    name="level"
                    value={formData.level}
                    onChange={handleChange}
                >
                    <option>Basic</option>
                    <option>Intermediate</option>
                    <option>Advanced</option>
                </select>

                <div className="input-box">
                    <i className="fa fa-file"></i>
                    <input
                        type="file"
                        onChange={handleFileChange}
                    />
                </div>

                <Button type="submit" variant="success" size="large">
                    Kirim Pendaftaran
                </Button>

                <p className="total-registrants">
                    Total pendaftar: <span>{totalRegistrants}</span>
                </p>
            </form>
        </div>
    );
};

export default RegistrationForm;
