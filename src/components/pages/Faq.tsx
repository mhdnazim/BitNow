'use client'; 

import React, { useState, useEffect } from 'react';
import styles from '../FaqSection.module.css';

const AccordionIcon = ({ isOpen } : { isOpen: boolean }) => (
    <div className={styles.icon}>
        <div className={`${styles.iconLine} ${isOpen ? styles.hidden : ''}`}></div>
        <div className={styles.iconLine}></div>
    </div>
);

export default function FaqSection() {
    const [faqs, setFaqs] = useState([]);
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    useEffect(() => {
        const fetchFaqs = async () => {
            try {
                const response = await fetch('https://mocki.io/v1/94cb45d3-da0b-4d55-b874-0afbf87f3fd3');
                const data = await response.json();
                if (data && Array.isArray(data.faq)) {
                    setFaqs(data.faq);
                }
            } catch (error) {
                console.error("Failed to fetch FAQs:", error);
            }
        };

        fetchFaqs();
    }, []);

    const handleToggle = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <section className={styles.faqSection}>
            <h2>Most Trusted Cryptocurrency Platform</h2>
            <p className={styles.subtitle}>
                Nec faucibus ut mauris iaculis tristique dolor aliquam. Euismod arcu aliquet laoreet blandit. Nam velit euismod egestas in. Sed purus.
            </p>
            
            <div className={styles.accordionContainer}>
                {faqs.map((faq: { question: string; answer: string }, index: number) => {
                    const isOpen = openIndex === index;
                    return (
                        <div key={index} className={styles.accordionItem}>
                            <button className={styles.questionButton} onClick={() => handleToggle(index)}>
                                <AccordionIcon isOpen={isOpen} />
                                <span>{faq.question}</span>
                            </button>
                            <div className={`${styles.answer} ${isOpen ? styles.open : ''}`}>
                                <p>{faq.answer}</p>
                            </div>
                        </div>
                    );
                })}
            </div>
        </section>
    );
}