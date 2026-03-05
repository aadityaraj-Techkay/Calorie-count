import { PartyPopper } from 'lucide-react';

const ProgressCircle = ({ current, total, size = 200, strokeWidth = 12 }) => {
    const radius = (size - strokeWidth) / 2;
    const circumference = radius * 2 * Math.PI;
    const percentage = Math.min((current / total) * 100, 100);
    const offset = circumference - (percentage / 100) * circumference;
    const isOver = current > total;
    const isGoalReached = current >= total * 0.9 && current <= total * 1.1;

    return (
        <div style={{
            position: 'relative',
            width: size,
            height: size,
            margin: '0 auto',
            filter: isGoalReached ? 'drop-shadow(0 0 8px var(--primary-glow))' : 'none'
        }}>
            <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
                <circle
                    cx={size / 2}
                    cy={size / 2}
                    r={radius}
                    stroke="var(--border)"
                    strokeWidth={strokeWidth}
                    fill="transparent"
                />
                <circle
                    cx={size / 2}
                    cy={size / 2}
                    r={radius}
                    stroke={isOver ? 'var(--danger)' : 'var(--primary)'}
                    strokeWidth={strokeWidth}
                    fill="transparent"
                    strokeDasharray={circumference}
                    style={{
                        strokeDashoffset: offset,
                        transition: 'stroke-dashoffset 0.5s ease-out, stroke 0.3s'
                    }}
                    strokeLinecap="round"
                />
            </svg>
            <div style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                textAlign: 'center'
            }}>
                {isGoalReached && <PartyPopper size={24} color="var(--warning)" style={{ marginBottom: '0.2rem' }} />}
                <div style={{ fontSize: '2rem', fontWeight: '700' }}>{Math.round(current)}</div>
                <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>/ {total} kcal</div>
            </div>
        </div>
    );
};

export default ProgressCircle;
