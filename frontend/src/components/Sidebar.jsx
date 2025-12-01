import { useEffect } from 'react';

const Sidebar = ({fullName = "Guest", setCurrentView}) => {
    useEffect(() => {
        const tooltipElements = document.querySelectorAll('[data-toggle="tooltip"]');
        if (tooltipElements && window.$.fn.tooltip) {
            tooltipElements.forEach(el => {
                window.$(el).tooltip(); // If jQuery is still needed for initialization
            });
        }
    }, []);

    return (
        <div className="sidebar">
            <div className="scrollbar-inner sidebar-wrapper">
                <div className="user">
                    <div className="photo">
                        <img src="/assets/img/profile.jpg" alt="Profile"/>
                    </div>
                    <div className="info">
                        <a
                            className=""
                            data-toggle="collapse"
                            href="#collapseExample"
                            aria-expanded="true"
                        >
                            <span dangerouslySetInnerHTML={{__html: fullName}}></span>
                            <span className="user-level">Administrator</span>
                            <span className="caret"></span>
                        </a>
                        <div className="clearfix"></div>
                        <div
                            className="collapse in"
                            id="collapseExample"
                            aria-expanded="true"
                            style={{}} // Empty style object for strict HTML conversion
                        >
                            <ul className="nav">
                                <li>
                                    <a href="#profile">
                                        <span className="link-collapse">My Profile</span>
                                    </a>
                                </li>
                                <li>
                                    <a href="#edit">
                                        <span className="link-collapse">Edit Profile</span>
                                    </a>
                                </li>
                                <li>
                                    <a href="#settings">
                                        <span className="link-collapse">Settings</span>
                                    </a>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
                <ul className="nav">
                    <li className="nav-item">
                        <a href="#" onClick={(event) => {event.preventDefault(); setCurrentView("dashboard");}}>
                            <i className="la la-dashboard"></i>
                            <p>Dashboard</p>
                            <span className="badge badge-count">5</span>
                        </a>
                    </li>
                    <li className="nav-item">
                        <a href="#" onClick={(event) => {event.preventDefault(); setCurrentView("forms");}}>
                            <i className="la la-keyboard-o"></i>
                            <p>Forms</p>
                            <span className="badge badge-count">50</span>
                        </a>
                    </li>
                </ul>
            </div>
        </div>
    );
}
export default  Sidebar;