import React, { useState, useEffect } from 'react';
import { tokenStore, userStore } from "../../services/api.js";
import { useNavigate } from "react-router-dom";
import { useDynamicStyle } from "../../utils/useDynamicStyle";

import Sidebar from "../../components/Sidebar.jsx";
import Footer from "../../components/Footer.jsx";
import Header from "../../components/Header.jsx";

import FormsContent from "./FormsContent.jsx";
import DashboardContent from "./DashboardContent.jsx";

const viewsMap = {
    dashboard: {component: DashboardContent },
    forms: {component: FormsContent },
    // tables: { name: 'Tables', component: TablesContent },
    // typography: { name: 'Typography', component: TypographyContent },
    // icons: { name: 'Icons', component: IconsContent },
    // notifications: { name: 'Notifications', component: NotificationsContent },
};

/**
 * Main Application component that handles routing and layout.
 */
const Main = () => {
    const navigate = useNavigate();
    const [currentView, setCurrentView] = useState('dashboard');
    useDynamicStyle("/assets/css/demo.css");
    useDynamicStyle("/assets/css/ready.css");

    // Authentication Check on Mount
    const [isTokenSet, setToken] = useState(tokenStore.getAccessToken() !== null ? true : false);

    useEffect(() => {
        const checkAuthStatus = () => {
            if (!isTokenSet) {
                // redirect to Login page
                navigate('/login', {replace: true});
            }
        };
        checkAuthStatus();

        // const scrollbarInner = window.$('.scrollbar-inner');
        // if (scrollbarInner && window.$.fn.scrollbar) {
        //     window.$(scrollbarInner).scrollbar();
        // }
    }, [isTokenSet]);

    const handleLogout = () => {
        if (window.confirm("Are you sure you want to log out?")) {
            tokenStore.clearAccessToken();
            setToken(false);
        }
    };

    const CurrentContentComponent = viewsMap[currentView].component;

    return (
        <div className="wrapper">
            <Header fullName={userStore.getFullName()} email={userStore.getEmail()} handleLogout={handleLogout} />
            <Sidebar fullName={userStore.getFullName()} setCurrentView={(view) => {
                setCurrentView(view);
            }}/>
            <div className="main-panel">
                <div className="content">
                    <CurrentContentComponent />
                </div>
                <Footer/>
            </div>
        </div>
    );
}

export default Main;