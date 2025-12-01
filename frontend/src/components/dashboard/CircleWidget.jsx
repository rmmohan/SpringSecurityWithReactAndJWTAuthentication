import { useRef, useEffect } from "react";

export default function CircleWidget() {
    const taskRef = useRef(null);

    useEffect(() => {
        import('circles/circles.js').then((module) => {
            const Circles = module.default.Circles;

            Circles.create({
                id: taskRef.current.id,
                radius: 75,
                value: 80,
                maxValue: 100,
                width: 8,
                text: function (value) {
                    return value + '%';
                },
                colors: ['#eee', '#1D62F0'],
                duration: 400,
                wrpClass: 'circles-wrp',
                textClass: 'circles-text',
                styleWrapper: true,
                styleText: true
            });
        });
    }, []);

    return (
        <div id="task-complete"  ref={taskRef} className="chart-circle mt-4 mb-3"></div>
    );
}