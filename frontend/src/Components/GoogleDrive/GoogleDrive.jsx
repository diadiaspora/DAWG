import { useEffect, useState } from "react";
import {
  connectGoogleDrive,
  getGoogleDriveStatus,
} from "../../services/googleDriveService";
import "./GoogleDrive.css";

export default function GoogleDrive() {
  const [status, setStatus] = useState({
    connected: false,
    email: null,
    loading: true,
    error: "",
  });

  useEffect(() => {
    async function loadStatus() {
      try {
        const data = await getGoogleDriveStatus();

        setStatus({
          connected: data.connected,
          email: data.email,
          loading: false,
          error: "",
        });
      } catch (err) {
        setStatus((current) => ({
          ...current,
          loading: false,
          error: err.message || "Unable to check Google Drive status.",
        }));
      }
    }

    loadStatus();
  }, []);

  async function handleConnect() {
    try {
      setStatus((current) => ({
        ...current,
        error: "",
      }));

      await connectGoogleDrive();
    } catch (err) {
      setStatus((current) => ({
        ...current,
        error: err.message || "Unable to connect Google Drive.",
      }));
    }
  }

  if (status.loading) {
    return (
      <section className="google-drive">
        Checking Google Drive connection...
      </section>
    );
  }

  return (
    <section className="google-drive">
      <div className="google-drive-header">
        <div>
          <h2>Google Drive</h2>
          <p>
            Connect your Google account to give DAWG a place to store your
            files.
          </p>
        </div>
      </div>

      {status.connected ? (
        <div className="google-drive-connected">
          <p>Connected to Google Drive</p>
          <p>{status.email}</p>
        </div>
      ) : (
        <button
          type="button"
          className="google-drive-connect"
          onClick={handleConnect}
        >
          Connect Google Drive
        </button>
      )}

      {status.error && <p className="google-drive-error">{status.error}</p>}
    </section>
  );
}
