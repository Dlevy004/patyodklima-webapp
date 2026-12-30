import { useId, useRef, useEffect } from 'react';

import PropTypes from 'prop-types';
import { CirclePlus } from 'lucide-react';

import './FAQItem.css';


function FAQItem({ question, answer, isOpen, onToggle }) {
    const panelId = useId();
    const contentRef = useRef(null);
    const answerRef = useRef(null);
    useEffect(() => {
        const content = contentRef.current;
        const answer = answerRef.current;
        if (!content || !answer) return undefined;

        if (!isOpen) {
            content.style.maxHeight = '0px';
            return undefined;
        }

        content.style.maxHeight = `${content.scrollHeight}px`;

        const observer = new ResizeObserver(() => {
            content.style.maxHeight = `${content.scrollHeight}px`;
        });

        observer.observe(answer);

        return () => observer.disconnect();
    }, [isOpen]);

    const handleToggle = () => {
        onToggle();
    };

    return (
        <div className={`faq-item ${isOpen ? 'is-open' : ''}`}>
            <button
                type='button'
                className='faq-question'
                onClick={handleToggle}
                aria-expanded={isOpen}
                aria-controls={panelId}
            >
                <span>{question}</span>
                <CirclePlus className='faq-icon' aria-hidden='true' />
            </button>

            <div
                id={panelId}
                ref={contentRef}
                className='faq-answer-wrapper'
                aria-hidden={!isOpen}
                style={{ maxHeight: '0px' }}
            >
                <p ref={answerRef} className='faq-answer'>{answer}</p>
            </div>
        </div>
    );
}

FAQItem.propTypes = {
    question: PropTypes.string.isRequired,
    answer: PropTypes.string.isRequired,
    isOpen: PropTypes.bool.isRequired,
    onToggle: PropTypes.func.isRequired,
};

export default FAQItem;