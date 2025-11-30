export function LoadingSkeleton() {
    return (
        <div className="auth-form skeleton-loading">
            <div className="skeleton-header">
                <div className="skeleton-title"></div>
            </div>

            {/* OAuth Buttons Skeleton */}
            <div className="skeleton-oauth-buttons">
                <div className="skeleton-button"></div>
                <div className="skeleton-button"></div>
                <div className="skeleton-button"></div>
            </div>

            {/* Divider Skeleton */}
            <div className="skeleton-divider"></div>

            {/* Form Fields Skeleton */}
            <div className="skeleton-form-group">
                <div className="skeleton-label"></div>
                <div className="skeleton-input"></div>
            </div>

            <div className="skeleton-form-group">
                <div className="skeleton-label"></div>
                <div className="skeleton-input"></div>
            </div>

            {/* Submit Button Skeleton */}
            <div className="skeleton-button primary"></div>
        </div>
    )
}
