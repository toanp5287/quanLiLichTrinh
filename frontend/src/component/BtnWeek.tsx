import { useTranslation } from "react-i18next";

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
    const { t } = useTranslation();

    return (
        <div className="topbar-actions">
            <div className="date-switcher">
                <button
                    type="button"
                    className="icon-btn"
                    data-tooltip={t("week.prevWeek")}
                    aria-label={t("week.prevWeek")}
                    onClick={onPrev}
                    onMouseEnter={onHoverPrev}
                >
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
                        <polyline points="15 18 9 12 15 6" />
                    </svg>
                </button>

                <button type="button" className="btn-outline" onClick={onToday}>
                    {t("common.thisWeek")}
                </button>

                <button
                    type="button"
                    className="icon-btn"
                    data-tooltip={t("week.nextWeek")}
                    aria-label={t("week.nextWeek")}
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
