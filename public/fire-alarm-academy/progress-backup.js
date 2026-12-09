(function () {
  "use strict";

  const status = document.getElementById("backupStatus");
  const connect = document.getElementById("backupConnect");
  const reconnect = document.getElementById("backupReconnect");
  const disconnect = document.getElementById("backupDisconnect");
  const readWrite = { mode: "readwrite" };
  const settingKey = "destination";
  const lockName = "fire-alarm-academy-progress-backup";

  if (typeof window.showDirectoryPicker !== "function" || !window.indexedDB) {
    status.textContent = "Folder backups require a supported desktop browser such as Chrome or Edge. You can still export and restore progress here.";
    return;
  }

  let destination;
  let actionInProgress = false;
  let backupQueued = false;
  let pendingWork = Promise.resolve();

  const database = new Promise((resolve, reject) => {
    const request = window.indexedDB.open("academy-progress-backup", 1);
    request.onupgradeneeded = () => request.result.createObjectStore("settings");
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
    request.onblocked = () => reject(new Error("Folder settings are blocked by another tab."));
  });

  async function changeSettings(mode, change) {
    const db = await database;
    return new Promise((resolve, reject) => {
      const transaction = db.transaction("settings", mode);
      const request = change(transaction.objectStore("settings"));
      transaction.oncomplete = () => resolve(request.result);
      transaction.onabort = () => reject(transaction.error || request.error);
    });
  }

  function queueWork(work) {
    const next = pendingWork.then(() => navigator.locks?.request
      ? navigator.locks.request(lockName, work)
      : work());
    pendingWork = next.catch(() => {});
    return next;
  }

  function updateControls(needsPermission = false) {
    connect.hidden = false;
    connect.textContent = destination ? "Change folder" : "Choose folder";
    reconnect.hidden = !destination || !needsPermission;
    disconnect.hidden = !destination;
  }

  function showStatus(message) {
    if (status.textContent !== message) status.textContent = message;
  }

  function loadBrowserProgress() {
    try {
      const saved = JSON.parse(localStorage.getItem(KEY));
      if (saved?.stats && Array.isArray(saved.history)) return saved;
    } catch {
      // The current tab can still back up progress when browser storage fails.
    }
    return null;
  }

  async function writeBackup({ onlyIfSaved = false } = {}) {
    destination = await changeSettings("readonly", store => store.get(settingKey));
    if (!destination) {
      updateControls();
      showStatus("Choose a folder to turn on automatic backups. Browser progress is saved as you study.");
      return;
    }
    const { file, folderName } = destination;
    if (await file.queryPermission(readWrite) !== "granted") {
      updateControls(true);
      showStatus("Backups paused. Restore access to " + folderName + " to continue.");
      return;
    }
    updateControls();
    const saved = loadBrowserProgress();
    if (onlyIfSaved && !saved) {
      showStatus("Folder connected. To restore earlier progress, select " + file.name + " below. New study progress will be backed up as you save it.");
      return;
    }

    const json = JSON.stringify(saved || state, null, 2) + "\n";
    const previous = await file.getFile();
    let lastSaved = previous.lastModified;
    if (await previous.text() !== json) {
      const writable = await file.createWritable();
      try {
        await writable.write(json);
        await writable.close();
      } catch (error) {
        await writable.abort().catch(() => {});
        throw error;
      }
      lastSaved = Date.now();
    }
    showStatus("Auto-save on · " + folderName + " / " + file.name +
      " · Last saved " + new Date(lastSaved).toLocaleString() + ".");
  }

  function showError() {
    updateControls(!!destination);
    showStatus("The folder backup could not be saved. Reconnect or choose a folder again. Export progress JSON for a manual copy.");
  }

  function queueBackup() {
    if (backupQueued) return;
    backupQueued = true;
    queueWork(async () => {
      backupQueued = false;
      await writeBackup();
    }).catch(showError);
  }

  function runFolderAction(action) {
    if (actionInProgress) return;
    actionInProgress = true;
    for (const button of [connect, reconnect, disconnect]) button.disabled = true;
    action().catch(error => {
      if (error?.name !== "AbortError") showError();
    }).finally(() => {
      actionInProgress = false;
      for (const button of [connect, reconnect, disconnect]) button.disabled = false;
    });
  }

  connect.onclick = () => runFolderAction(async () => {
    const folder = await window.showDirectoryPicker({
      id: "academy-progress",
      startIn: "documents",
      mode: "readwrite"
    });
    const date = new Date().toISOString().slice(0, 10);
    const name = "nicet-progress-" + date + "-" + crypto.randomUUID() + ".json";
    await queueWork(async () => {
      const file = await folder.getFileHandle(name, { create: true });
      await changeSettings("readwrite", store => store.put({ file, folderName: folder.name }, settingKey));
      await writeBackup();
    });
  });

  reconnect.onclick = () => runFolderAction(async () => {
    if (!destination) return;
    if (await destination.file.requestPermission(readWrite) !== "granted") {
      showStatus("Folder access is paused. Grant write access to resume automatic backups.");
      return;
    }
    await queueWork(() => writeBackup({ onlyIfSaved: true }));
  });

  disconnect.onclick = () => runFolderAction(async () => {
    await queueWork(async () => {
      await changeSettings("readwrite", store => store.delete(settingKey));
      destination = undefined;
      updateControls();
      showStatus("Folder backup stopped. Your backup file remains in the folder.");
    });
  });

  document.addEventListener("academy:progress-saved", queueBackup);
  window.addEventListener("storage", event => {
    if (event.key === KEY && event.newValue) queueBackup();
  });
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) queueWork(() => writeBackup({ onlyIfSaved: true })).catch(showError);
  });
  queueWork(() => writeBackup({ onlyIfSaved: true })).catch(showError);
}());
