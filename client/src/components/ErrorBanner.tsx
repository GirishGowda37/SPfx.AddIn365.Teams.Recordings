import React from "react";

type ErrorBannerProps = {
  message: string;
  details?: string[];
};

export function ErrorBanner({ message, details }: ErrorBannerProps) {
  return (
    <div className="error-banner">
      <strong>{message}</strong>
      {details && details.length > 0 && (
        <ul>
          {details.map((detail) => (
            <li key={detail}>{detail}</li>
          ))}
        </ul>
      )}
    </div>
  );
}
