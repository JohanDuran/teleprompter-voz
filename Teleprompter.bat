@echo off
rem Serves the teleprompter on this PC only and opens it in Chrome. Close this window to stop it.
cd /d "%~dp0"
rem Open Chrome two seconds later, once the server below is up.
start "" /b cmd /c "ping -n 3 127.0.0.1 >nul & start chrome http://localhost:8777"
python -m http.server 8777 --bind 127.0.0.1
