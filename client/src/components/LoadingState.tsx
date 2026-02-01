import React from "react";

type LoadingStateProps = {
  label?: string;
};

export function LoadingState({ label = "Loading..." }: LoadingStateProps) {
  return <div className="loading-state">{label}</div>;
}
