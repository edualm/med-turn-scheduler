import { h } from 'preact';
import { useMemo } from 'preact/hooks';

const FLAKE_COUNT = 30;

const Snow = () => {
    const flakes = useMemo(() => Array.from({ length: FLAKE_COUNT }, () => {
        const duration = 9 + Math.random() * 9;
        return {
            left: `${Math.random() * 100}%`,
            fontSize: `${0.6 + Math.random() * 0.9}rem`,
            opacity: 0.4 + Math.random() * 0.5,
            animationDuration: `${duration}s`,
            // Negative delay so flakes are already spread across the screen on load.
            animationDelay: `-${Math.random() * duration}s`,
            '--snow-drift': `${Math.round(Math.random() * 80 - 40)}px`,
        };
    }), []);

    return (
        <div className="snow" aria-hidden="true">
            {flakes.map((style, index) => (
                <span key={index} className="snowflake" style={style}>❄</span>
            ))}
        </div>
    );
};

export default Snow;
