import { useEffect } from 'react';

const Header = ({fullName = "Guest", email= "guest@email.com", handleLogout}) => {
    const handleSubmit = (e) => {
        e.preventDefault();
        handleLogout();
    }

    useEffect(() => {
        const tooltipElements = document.querySelectorAll('[data-bs-toggle="tooltip"]');
        if (tooltipElements && window.$.fn.tooltip) {
            tooltipElements.forEach(el => {
                window.$(el).tooltip(); // If jQuery is still needed for initialization
            });
        }

        const scrollbarContainer = window.$('.scrollbar-inner');
        if (scrollbarContainer && window.$.fn.scrollbar) {
            window.$(scrollbarContainer).scrollbar();
        }
    }, []);

    return (
        <div className="main-header">
            <div className="logo-header">
                <a href="/" className="logo">
                    Ready Dashboard
                </a>
                <button
                    className="navbar-toggler sidenav-toggler ml-auto"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="collapse"
                    aria-controls="sidebar"
                    aria-expanded="false"
                    aria-label="Toggle navigation"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>
                <button className="topbar-toggler more">
                    <i className="la la-ellipsis-v"></i>
                </button>
            </div>
            <nav className="navbar navbar-header navbar-expand-lg">
                <div className="container-fluid">
                    <form className="navbar-left navbar-form nav-search mr-md-3" action="">
                        <div className="input-group">
                            <input type="text" placeholder="Search ..." className="form-control"/>
                            <div className="input-group-append">
                <span className="input-group-text">
                  <i className="la la-search search-icon"></i>
                </span>
                            </div>
                        </div>
                    </form>
                    <ul className="navbar-nav topbar-nav ml-md-auto align-items-center">
                        <li className="nav-item dropdown hidden-caret">
                            <a
                                className="nav-link dropdown-toggle"
                                href="#"
                                id="navbarDropdown"
                                role="button"
                                data-bs-toggle="dropdown"
                                aria-haspopup="true"
                                aria-expanded="false"
                            >
                                <i className="la la-envelope"></i>
                            </a>
                            <div className="dropdown-menu" aria-labelledby="navbarDropdown">
                                <a className="dropdown-item" href="#">
                                    Action
                                </a>
                                <a className="dropdown-item" href="#">
                                    Another action
                                </a>
                                <div className="dropdown-divider"></div>
                                <a className="dropdown-item" href="#">
                                    Something else here
                                </a>
                            </div>
                        </li>
                        <li className="nav-item dropdown hidden-caret">
                            <a
                                className="nav-link dropdown-toggle"
                                href="#"
                                id="navbarDropdown"
                                role="button"
                                data-bs-toggle="dropdown"
                                aria-haspopup="true"
                                aria-expanded="false"
                            >
                                <i className="la la-bell"></i>
                                <span className="notification">3</span>
                            </a>
                            <ul className="dropdown-menu notif-box" aria-labelledby="navbarDropdown">
                                <li>
                                    <div className="dropdown-title">You have 4 new notification</div>
                                </li>
                                <li>
                                    <div className="notif-center">
                                        <a href="#">
                                            <div className="notif-icon notif-primary">
                                                <i className="la la-user-plus"></i>
                                            </div>
                                            <div className="notif-content">
                                                <span className="block">New user registered</span>
                                                <span className="time">5 minutes ago</span>
                                            </div>
                                        </a>
                                        <a href="#">
                                            <div className="notif-icon notif-success">
                                                <i className="la la-comment"></i>
                                            </div>
                                            <div className="notif-content">
                                                <span className="block">Rahmad commented on Admin</span>
                                                <span className="time">12 minutes ago</span>
                                            </div>
                                        </a>
                                        <a href="#">
                                            <div className="notif-img">
                                                <img src="/assets/img/profile2.jpg" alt="Img Profile"/>
                                            </div>
                                            <div className="notif-content">
                                                <span className="block">Reza send messages to you</span>
                                                <span className="time">12 minutes ago</span>
                                            </div>
                                        </a>
                                        <a href="#">
                                            <div className="notif-icon notif-danger">
                                                <i className="la la-heart"></i>
                                            </div>
                                            <div className="notif-content">
                                                <span className="block">Farrah liked Admin</span>
                                                <span className="time">17 minutes ago</span>
                                            </div>
                                        </a>
                                    </div>
                                </li>
                                <li>
                                    <a className="see-all" href="javascript:void(0);">
                                        <strong>See all notifications</strong>
                                        <i className="la la-angle-right"></i>
                                    </a>
                                </li>
                            </ul>
                        </li>
                        <li className="nav-item dropdown">
                            <a
                                className="dropdown-toggle profile-pic"
                                data-bs-toggle="dropdown"
                                href="#"
                                aria-expanded="false"
                            >
                                <img
                                    src="/assets/img/profile.jpg"
                                    alt="user-img"
                                    width="36"
                                    className="img-circle"
                                />
                                <span className="text-white">{fullName}</span>
                            </a>
                            <ul className="dropdown-menu dropdown-user">
                                <li>
                                    <div className="user-box">
                                        <div className="u-img">
                                            <img src="/assets/img/profile.jpg" alt="user"/>
                                        </div>
                                        <div className="u-text">
                                            <h4>{fullName}</h4>
                                            <p className="text-muted">
                                                <a href="mailto:{email}">{email}</a>
                                            </p>
                                            <a
                                                href="#"
                                                className="btn btn-rounded btn-danger btn-sm"
                                            >
                                                View Profile
                                            </a>
                                        </div>
                                    </div>
                                </li>
                                <div className="dropdown-divider"></div>
                                <a className="dropdown-item" href="#">
                                    <i className="ti-user"></i> My Profile
                                </a>
                                <a className="dropdown-item" href="#">
                                    <i className="ti-wallet"></i> My Balance
                                </a>
                                <a className="dropdown-item" href="#">
                                    <i className="ti-email"></i> Inbox
                                </a>
                                <div className="dropdown-divider"></div>
                                <a className="dropdown-item" href="#">
                                    <i className="ti-settings"></i> Account Setting
                                </a>
                                <div className="dropdown-divider"></div>
                                <form onSubmit={handleSubmit} action="#" method="post" style={{display: 'inline'}}>
                                    <button type="submit" className="dropdown-item">
                                        <a href="#"></a>
                                        <i className="fa fa-power-off"></i> Logout
                                    </button>
                                </form>
                            </ul>
                            {/* /.dropdown-user */}
                        </li>
                    </ul>
                </div>
            </nav>
        </div>
    );
}

export default Header;