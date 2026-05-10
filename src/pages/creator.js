import './creator.css';
import React, { useState } from 'react';
import Menubar from '../app/Components/Menubar';
import CallbackForm from '../app/Components/CallbackForm';

const CreatorPage = () => {
    const [showCallbackForm, setShowCallbackForm] = useState(false);
    return (
        <div className="creator-container">
            <Menubar showLogo={true} darkModeDisabled={true} setShowCallbackForm={setShowCallbackForm}/>

            {/* Main Section */}
            <div className="creator-content">
                <span className="coming-soon">• Coming Soon</span>
                <h1 className="creator-title">Wottl For Creators</h1>
                <p className="creator-subtext">
                    Transforming clicks into loyal customers with smart strategies, 
                    bold creativity and measurable results.
                </p>
            </div>
            {showCallbackForm && <CallbackForm setCallbackForm={setShowCallbackForm} />}
        </div>
    );
};

export default CreatorPage;
