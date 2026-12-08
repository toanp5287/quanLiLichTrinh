interface BtnWeekProps {
    onPrev: () => void;
    onToday: () => void;
    onNext: () => void;
    onHoverPrev?: () => void;
    onHoverNext?: () => void;
}

export default function BtnWeek({
    onPrev,
    onToday,
    onNext,
    onHoverPrev,
    onHoverNext,
}: BtnWeekProps) {
    return (
        <div className="topbar-actions">
            <div className="date-switcher">
                <button
                    type="button"
                    className="icon-btn"
                    data-tooltip="Tuần trước"
                    aria-label="Tuần trước"
                    onClick={onPrev}
                    onMouseEnter={onHoverPrev}
                >
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
                        <polyline points="15 18 9 12 15 6" />
                    </svg>
                </button>

                <button type="button" className="btn-outline" onClick={onToday}>
                    Tuần này
                </button>

                <button
                    type="button"
                    className="icon-btn"
                    data-tooltip="Tuần sau"
                    aria-label="Tuần sau"
                    onClick={onNext}
                    onMouseEnter={onHoverNext}
                >
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
                        <polyline points="9 18 15 12 9 6" />
                    </svg>
                </button>
            </div>
        </div>
    );
}