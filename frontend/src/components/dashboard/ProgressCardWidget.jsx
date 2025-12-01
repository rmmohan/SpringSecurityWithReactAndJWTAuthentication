export default function ProgressCardWidget() {
    const progressStyles = {
        height: '7px'
    };

    const progressBar1Style = {width: '78%'};
    const progressBar2Style = {width: '65%'};
    const progressBar3Style = {width: '70%'};
    const progressBar4Style = {width: '60%'};

    return (
        <div className="col-md-5">
            <div className="card">
                <div className="card-body">
                    <div className="progress-card">
                        <div className="d-flex justify-content-between mb-1">
                            <span className="text-muted">Profit</span>
                            <span className="text-muted fw-bold"> $3K</span>
                        </div>
                        <div className="progress mb-2" style={progressStyles}>
                            <div className="progress-bar bg-success" role="progressbar" style={progressBar1Style}
                                 aria-valuenow="78" aria-valuemin="0" aria-valuemax="100" data-toggle="tooltip"
                                 data-placement="top" title="78%">
                            </div>
                        </div>
                    </div>
                    <div className="progress-card">
                        <div className="d-flex justify-content-between mb-1">
                            <span className="text-muted">Orders</span>
                            <span className="text-muted fw-bold"> 576</span>
                        </div>
                        <div className="progress mb-2" style={progressStyles}>
                            <div className="progress-bar bg-info" role="progressbar" style={progressBar2Style}
                                 aria-valuenow="60" aria-valuemin="0" aria-valuemax="100" data-toggle="tooltip"
                                 data-placement="top" title="65%"></div>
                        </div>
                    </div>
                    <div className="progress-card">
                        <div className="d-flex justify-content-between mb-1">
                            <span className="text-muted">Tasks Complete</span>
                            <span className="text-muted fw-bold"> 70%</span>
                        </div>
                        <div className="progress mb-2" style={progressStyles}>
                            <div className="progress-bar bg-primary" role="progressbar" style={progressBar3Style}
                                 aria-valuenow="70" aria-valuemin="0" aria-valuemax="100" data-toggle="tooltip"
                                 data-placement="top" title="70%"></div>
                        </div>
                    </div>
                    <div className="progress-card">
                        <div className="d-flex justify-content-between mb-1">
                            <span className="text-muted">Open Rate</span>
                            <span className="text-muted fw-bold"> 60%</span>
                        </div>
                        <div className="progress mb-2" style={progressStyles}>
                            <div className="progress-bar bg-warning" role="progressbar" style={progressBar4Style}
                                 aria-valuenow="60" aria-valuemin="0" aria-valuemax="100" data-toggle="tooltip"
                                 data-placement="top" title="60%"></div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}