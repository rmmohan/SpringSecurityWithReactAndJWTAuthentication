import CircleWidget from "../../components/dashboard/CircleWidget.jsx";
import WorldMapWidget from "../../components/dashboard/WorldMapWidget.jsx";
import BalanceWidget from "../../components/dashboard/BalanceWidget.jsx";
import ProgressCardWidget from "../../components/dashboard/ProgressCardWidget.jsx";
import StatisticWidget from "../../components/dashboard/StatisticWidget.jsx";
import MonthlyChartWidget from "../../components/dashboard/MonthlyChartWidget.jsx";

const DashboardContent = () => (
    <div className="container-fluid">
        <h4 className="page-title">Dashboard</h4>
        <div className="row">
            <div className="col-md-3">
                <div className="card card-stats card-warning">
                    <div className="card-body ">
                        <div className="row">
                            <div className="col-5">
                                <div className="icon-big text-center">
                                    <i className="la la-users"></i>
                                </div>
                            </div>
                            <div className="col-7 d-flex align-items-center">
                                <div className="numbers">
                                    <p className="card-category">Visitors</p>
                                    <h4 className="card-title">1,294</h4>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="col-md-3">
                <div className="card card-stats card-success">
                    <div className="card-body ">
                        <div className="row">
                            <div className="col-5">
                                <div className="icon-big text-center">
                                    <i className="la la-bar-chart"></i>
                                </div>
                            </div>
                            <div className="col-7 d-flex align-items-center">
                                <div className="numbers">
                                    <p className="card-category">Sales</p>
                                    <h4 className="card-title">$ 1,345</h4>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="col-md-3">
                <div className="card card-stats card-danger">
                    <div className="card-body">
                        <div className="row">
                            <div className="col-5">
                                <div className="icon-big text-center">
                                    <i className="la la-newspaper-o"></i>
                                </div>
                            </div>
                            <div className="col-7 d-flex align-items-center">
                                <div className="numbers">
                                    <p className="card-category">Subscribers</p>
                                    <h4 className="card-title">1303</h4>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="col-md-3">
                <div className="card card-stats card-primary">
                    <div className="card-body ">
                        <div className="row">
                            <div className="col-5">
                                <div className="icon-big text-center">
                                    <i className="la la-check-circle"></i>
                                </div>
                            </div>
                            <div className="col-7 d-flex align-items-center">
                                <div className="numbers">
                                    <p className="card-category">Order</p>
                                    <h4 className="card-title">576</h4>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <div className="row">
            <div className="col-md-3">
                <div className="card">
                    <div className="card-header">
                        <h4 className="card-title">Task</h4>
                        <p className="card-category">Complete</p>
                    </div>
                    <div className="card-body">
                        <CircleWidget />
                    </div>
                    <div className="card-footer">
                        <div className="legend"><i className="la la-circle text-primary"></i> Completed</div>
                    </div>
                </div>
            </div>
            <WorldMapWidget />
        </div>
        <div className="row row-card-no-pd">
            <BalanceWidget />
            <ProgressCardWidget />
            <StatisticWidget />
        </div>
        {/*<div className="row">*/}
        {/*    <MonthlyChartWidget />*/}
        {/*</div>*/}
    </div>
);

export default DashboardContent;