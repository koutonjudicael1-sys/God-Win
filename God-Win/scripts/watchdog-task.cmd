@echo off
rem ==================================================================
rem  Lanceur de la tâche planifiée « Barometre Watchdog »
rem  - se place dans le dossier du projet (indépendant du cwd de la tâche)
rem  - journalise tout (stdout + stderr) dans .freebuff\task-run.log
rem ==================================================================
cd /d "%~dp0.."
echo [%date% %time%] watchdog-task demarre >> .freebuff\task-run.log
"C:\Program Files\nodejs\node.exe" "%~dp0watchdog.js" >> .freebuff\task-run.log 2>&1
set EXIT=%errorlevel%
echo [%date% %time%] watchdog-task termine (exit %EXIT%) >> .freebuff\task-run.log
exit /b %EXIT%
