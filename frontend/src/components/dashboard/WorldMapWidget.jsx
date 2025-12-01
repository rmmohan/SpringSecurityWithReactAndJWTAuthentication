import React, { useEffect, useRef } from 'react';

const WorldMapWidget = () => {
    const containerRef = useRef(null);

    useEffect(() => {
        let mounted = true;
        (async () => {
            try {
                const $mod = await import('jquery');
                const $ = $mod.default || window.$;
                // ensure global $ if other libs expect it
                if (!window.$) window.$ = $;

                // load Raphaël first, then Mapael plugin
                await import('raphael');
                await import('jquery-mapael');
                await import('jquery-mapael/js/maps/world_countries.js');

                if (!mounted || !containerRef.current) return;

                // initialize on the specific container to avoid relying on global selectors
                $(containerRef.current).mapael({
                    map: {
                        name: 'world_countries',
                        zoom: { enabled: true, maxLevel: 10 },
                        defaultPlot: { attrs: { fill: '#004a9b', opacity: 0.6 } },
                        defaultArea: {
                            attrs: { fill: '#e4e4e4', stroke: '#fafafa' },
                            attrsHover: { fill: '#59d05d' },
                            text: {
                                attrs: { fill: '#505444' },
                                attrsHover: { fill: '#000' }
                            }
                        }
                    },
                    areas: {
                        ID: {
                            tooltip: { content: '<b>Indonesia</b> <br /> Tempat Lahir Beta' },
                            attrs: { fill: '#59d05d' },
                            attrsHover: { fill: '#59d05d' }
                        },
                        RU: { tooltip: { content: '<b>Russia</b>' }, attrs: { fill: '#59d05d' }, attrsHover: { fill: '#59d05d' } },
                        US: { tooltip: { content: '<b>United State</b>' }, attrs: { fill: '#59d05d' }, attrsHover: { fill: '#59d05d' } },
                        AU: { tooltip: { content: '<b>Australia</b>' }, attrs: { fill: '#59d05d' }, attrsHover: { fill: '#59d05d' } }
                    }
                });
            } catch (err) {
                console.error('Mapael initialization failed:', err);
            }
        })();

        return () => {
            mounted = false;
            if (containerRef.current) {
                // remove generated SVG / content
                const el = containerRef.current;
                if (window.$) window.$(el).empty();
                else el.innerHTML = '';
            }
        };
    }, []);

    return (
        <div className="col-md-9">
            <div className="card">
                <div className="card-header">
                    <h4 className="card-title">World Map</h4>
                    <p className="card-category">Map of the distribution of users around the world</p>
                </div>
                <div className="card-body">
                    <div className="mapcontainer" ref={containerRef}>
                        <div className="map">
                            <span>Alternative content for the map</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default WorldMapWidget;
