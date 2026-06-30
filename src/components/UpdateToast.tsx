import React from "react";
import { useRegisterSW } from "virtual:pwa-register/react";

export const UpdateToast: React.FC = () => {
  const {
    needRefresh: [needRefresh, setNeedRefresh],
    updateServiceWorker,
  } = useRegisterSW({
    onRegistered(r) {
      console.log("SW Registered:", r);
    },
    onRegisterError(error) {
      console.error("SW registration error:", error);
    },
  });

  if (!needRefresh) return null;

  return (
    <div className="update-toast" role="alert" aria-live="assertive">
      <span className="update-message">New version ready</span>
      <div className="update-actions">
        <button
          className="update-btn reload-btn"
          onClick={() => {
            // skips waiting and triggers reload
            updateServiceWorker(true);
          }}
        >
          Reload
        </button>
        <button
          className="update-btn later-btn"
          onClick={() => setNeedRefresh(false)}
        >
          Later
        </button>
      </div>
    </div>
  );
};
