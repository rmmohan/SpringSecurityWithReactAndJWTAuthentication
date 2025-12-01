export default function StatisticWidget() {

    return (
        <div className="col-md-3">
            <div className="card card-stats">
                <div className="card-body">
                    <p className="fw-bold mt-1">Statistic</p>
                    <div className="row">
                        <div className="col-5">
                            <div className="icon-big text-center icon-warning">
                                <i className="la la-pie-chart text-warning"></i>
                            </div>
                        </div>
                        <div className="col-7 d-flex align-items-center">
                            <div className="numbers">
                                <p className="card-category">Number</p>
                                <h4 className="card-title">150GB</h4>
                            </div>
                        </div>
                    </div>
                    <hr/>
                    <div className="row">
                        <div className="col-5">
                            <div className="icon-big text-center">
                                <i className="la la-heart-o text-primary"></i>
                            </div>
                        </div>
                        <div className="col-7 d-flex align-items-center">
                            <div className="numbers">
                                <p className="card-category">Followers</p>
                                <h4 className="card-title">+45K</h4>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}