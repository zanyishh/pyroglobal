"use client";

import { createContext, useContext, useState, ReactNode } from "react";

interface ContactFormContextType {
    isOpen: boolean;
    openContactForm: () => void;
    closeContactForm: () => void;
}

const ContactFormContext = createContext<ContactFormContextType>({
    isOpen: false,
    openContactForm: () => { },
    closeContactForm: () => { },
});

export function ContactFormProvider({ children }: { children: ReactNode }) {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <ContactFormContext.Provider
            value={{
                isOpen,
                openContactForm: () => setIsOpen(true),
                closeContactForm: () => setIsOpen(false),
            }}
        >
            {children}
        </ContactFormContext.Provider>
    );
}

export function useContactForm() {
    return useContext(ContactFormContext);
}
