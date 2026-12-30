import { useState, useEffect } from "react"
import { Cookie } from 'lucide-react'
import { Link } from 'react-router-dom';
import './CookiePanel.css'

import { readConsent, saveConsent, loadAnalytics } from '@/utils/cookieConsent';

/**
 * Cookie banner. Shows itself only when the visitor has not decided yet.
 * Loads Google Analytics for every visitor who accepted the cookies.
 *
 * @returns {JSX.Element} The cookie dialog.
 */
function CookiePanel() {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const consent = readConsent();

        if (consent === null) {
            // Keep server and initial client markup identical until hydration completes.
            // eslint-disable-next-line react-hooks/set-state-in-effect
            setIsVisible(true);
        } else if (consent === 'accepted') {
            loadAnalytics();
        }
    }, []);

    /** Saves the decision, hides the banner and starts Google Analytics. */
    const handleAccept = () => {
        saveConsent('accepted');
        setIsVisible(false);
        loadAnalytics();
    };

    /** Saves the decision and hides the banner. Analytics stays off. */
    const handleReject = () => {
        saveConsent('rejected');
        setIsVisible(false);
    };

    return (
        <dialog className={`cookie-panel ${isVisible ? 'show' : ''}`} aria-labelledby="CookieTitle" open={isVisible}>
            <header>
                <Cookie className={"cookie-icon"} aria-hidden='true'/>
                <h2 id="CookieTitle">Cookie tájékoztató</h2>
            </header>

            <div className="data">
                <p>
                    Az oldal a jobb felhasználói élmény érdekében sütiket használ.
                    További tudnivalók:&nbsp;{' '}
                    <Link to="/privacypolicy">Adatkezelési tájékoztató</Link>
                </p>
            </div>

            <div className="cookie-btns">
                <button className="button" id="acceptBtn" onClick={handleAccept}>Elfogad</button>
                <button className="button" id="rejectBtn" onClick={handleReject}>Elutasít</button>
            </div>
        </dialog>
    )
}

export default CookiePanel