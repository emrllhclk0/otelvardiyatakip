const { app, BrowserWindow } = require('electron')
const path = require('path')

const isDev = process.env.NODE_ENV === 'development'

function createWindow() {
  const mainWindow = new BrowserWindow({
    width: 1280,
    height: 800,
    minWidth: 1024,
    minHeight: 768,
    show: false, // Don't show until ready-to-show
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false
    }
  })

  // Remove the default menu bar for a cleaner app look
  mainWindow.setMenuBarVisibility(false)

  if (isDev) {
    // In development, load the Vite dev server
    mainWindow.loadURL('http://localhost:5173')
    // Open DevTools automatically in dev
    // mainWindow.webContents.openDevTools()
  } else {
    // In production, load the built static HTML file
    mainWindow.loadFile(path.join(__dirname, '../dist/index.html'))
  }

  // Show window gracefully when it's ready to avoid white flashing
  mainWindow.once('ready-to-show', () => {
    mainWindow.show()
  })
}

app.whenReady().then(() => {
  createWindow()

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow()
    }
  })
})

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit()
  }
})
