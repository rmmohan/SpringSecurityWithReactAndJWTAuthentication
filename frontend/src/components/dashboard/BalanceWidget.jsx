export default function BalanceWidget() {
    return (
        <div className="col-md-4">
            <div className="card">
                <div className="card-body">
                    <p className="fw-bold mt-1">My Balance</p>
                    <h4><b>$ 3,018</b></h4>
                    <a href="#" className="btn btn-primary btn-full text-left mt-3 mb-3"><i
                        className="la la-plus"></i> Add Balance</a>
                </div>
                <div className="card-footer">
                    <ul className="nav">
                        <li className="nav-item"><a className="btn btn-default btn-link" href="#"><i
                            className="la la-history"></i> History</a></li>
                        <li className="nav-item ml-auto"><a className="btn btn-default btn-link" href="#"><i
                            className="la la-refresh"></i> Refresh</a></li>
                    </ul>
                </div>
            </div>
        </div>
    );
};