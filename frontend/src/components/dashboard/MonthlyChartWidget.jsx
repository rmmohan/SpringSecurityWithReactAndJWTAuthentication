import React, { useEffect, useRef } from 'react';

const MonthlyChartWidget = () => {
    const containerRef = useRef(null);

    useEffect(() => {
        let mounted = true;
        (async () => {
            try {
                const mod = await import('chartist');
                const Chartist = mod.default || mod.Chartist || window.Chartist;                const $mod = await import('jquery');

                if (!mounted || !containerRef.current) return;

                Chartist.Pie(containerRef.current,
                    {
                        labels: ['50%', '20%', '30%'],
                        series: [50, 20, 30]
                    }, {
                        plugins: [
                            Chartist.plugins.tooltip()
                        ]
                    }
                );
            } catch (err) {
                console.error('Chartist init failed:', err);
            }
        })();

        return () => {
            mounted = false;
        };
    }, []);

    return (
        <div className="col-md-4">
            <div className="card">
                <div className="card-header">
                    <h4 className="card-title">Users Statistics</h4>
                    <p className="card-category">
                        Users statistics this month
                    </p>
                </div>
                <div className="card-body">
                    <div id="monthlyChart" ref={containerRef} className="chart chart-pie"></div>
                </div>
            </div>
        </div>
    );
};

export default MonthlyChartWidget;
