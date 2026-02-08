import React, { createContext, useContext, useState } from 'react';

const FormContext = createContext();

export const useForm = () => {
    const context = useContext(FormContext);
    if (!context) {
        throw new Error('useForm must be used within FormProvider');
    }
    return context;
};

export const FormProvider = ({ children }) => {
    const [registrants, setRegistrants] = useState([]);

    const addRegistrant = (data) => {
        setRegistrants(prev => [...prev, {
            ...data,
            id: Date.now(),
            timestamp: new Date().toISOString()
        }]);
    };

    const clearRegistrants = () => {
        setRegistrants([]);
    };

    const value = {
        registrants,
        addRegistrant,
        clearRegistrants,
        totalRegistrants: registrants.length
    };

    return (
        <FormContext.Provider value={value}>
            {children}
        </FormContext.Provider>
    );
};
