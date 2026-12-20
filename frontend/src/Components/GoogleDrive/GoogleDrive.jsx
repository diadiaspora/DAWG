import { useEffect, useState } from "react";
import {
  connectGoogleDrive,
  getGoogleDriveStatus,
  getGoogleDriveFiles,
  uploadGoogleDriveFile,
  downloadGoogleDriveFile,
  deleteGoogleDriveFile,
} from "../../services/googleDriveService";
import "./GoogleDrive.css";

function formatFileSize(bytes) {
  if (!bytes) return "—";

  const units = ["Bytes", "KB", "MB", "GB"];
  const index = Math.min(
    Math.floor(Math.log(bytes) / Math.log(1024)),
    units.length - 1,
  );

  return `${(bytes / Math.pow(1024, index)).toFixed(1)} ${units[index]}`;
}

export default function GoogleDrive() {
  const [status, setStatus] = useState({
    connected: false,
    email: null,
    loading: true,
    error: "",
  });

  const [files, setFiles] = useState([]);
  const [loadingFiles, setLoadingFiles] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  async function loadFiles() {
    setLoadingFiles(true);
    setError("");

    try {
      const data = await getGoogleDriveFiles();
      setFiles(data.files || []);
    } catch (err) {
      setError(err.message || "Unable to load your files.");
    } finally {
      setLoadingFiles(false);
    }
  }

  useEffect(() => {
    async function initialize() {
      try {
        const data = await getGoogleDriveStatus();

        setStatus({
          connected: data.connected,
          email: data.email,
          loading: false,
          error: "",
        });

        if (data.connected) {
          await loadFiles();
        }
      } catch (err) {
        setStatus({
          connected: false,
          email: null,
          loading: false,
          error: err.message || "Unable to check Google Drive status.",
        });
      }
    }

    initialize();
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

  async function handleUpload(event) {
    const file = event.target.files?.[0];

    if (!file) return;

    setUploading(true);
    setError("");
    setSuccess("");

    try {
      await uploadGoogleDriveFile(file);
      setSuccess(`${file.name} uploaded successfully.`);
      await loadFiles();
    } catch (err) {
      setError(err.message || "Unable to upload file.");
    } finally {
      setUploading(false);
      event.target.value = "";
    }
  }

  async function handleDownload(file) {
    setError("");

    try {
      await downloadGoogleDriveFile(file.id, file.name);
    } catch (err) {
      setError(err.message || "Unable to download file.");
    }
  }

  async function handleDelete(file) {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${file.name}"?`,
    );

    if (!confirmed) return;

    setError("");
    setSuccess("");

    try {
      await deleteGoogleDriveFile(file.id);
      setSuccess(`${file.name} deleted successfully.`);
      await loadFiles();
    } catch (err) {
      setError(err.message || "Unable to delete file.");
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
          <h2>My DAWG Files</h2>
          <p>
            Store, manage, and conveniently access your private travel documents
            directly through your Google Drive account.
          </p>
        </div>
      </div>

      {status.connected ? (
        <>
          <div className="google-drive-connected">
            <p>Connected to Google Drive</p>
            <p>{status.email}</p>
          </div>

          <div className="google-drive-file-manager">
            <div className="google-drive-toolbar">
              <div>
                <h3>My Files</h3>
                <p>Files stored in your private DAWG folder.</p>
              </div>

              <label className="google-drive-upload">
                {uploading ? "Uploading..." : "Upload File"}
                <input
                  type="file"
                  onChange={handleUpload}
                  disabled={uploading}
                  hidden
                />
              </label>
            </div>

            {loadingFiles ? (
              <p>Loading your files...</p>
            ) : files.length === 0 ? (
              <p className="google-drive-empty">
                You haven't uploaded any files yet.
              </p>
            ) : (
              <div className="google-drive-file-list">
                {files.map((file) => (
                  <div className="google-drive-file" key={file.id}>
                    <div className="google-drive-file-info">
                      <span className="google-drive-file-name">
                        {file.name}
                      </span>
                      <span className="google-drive-file-meta">
                        {formatFileSize(Number(file.size))} ·{" "}
                        {file.modifiedTime
                          ? new Date(file.modifiedTime).toLocaleDateString()
                          : "Date unavailable"}
                      </span>
                    </div>

                    <div className="google-drive-file-actions">
                      <button
                        type="button"
                        onClick={() => handleDownload(file)}
                      >
                        Download
                      </button>

                      <button type="button" onClick={() => handleDelete(file)}>
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </>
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

      {error && <p className="google-drive-error">{error}</p>}
      {success && <p className="google-drive-success">{success}</p>}
    </section>
  );
}
