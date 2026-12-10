@echo off
chcp 65001 >nul
setlocal EnableExtensions EnableDelayedExpansion
cd /d "%~dp0"
title Katalog MYR

:menu
cls
echo ==============================================
echo    KATALOG MYR  -  Web (PWA) + APK Android
echo ==============================================
echo.
echo   1. Pasang kali pertama (hantar ke GitHub)
echo   2. Hantar update ke GitHub
echo   3. Tengok app dalam PC (preview)
echo   4. Buka link app, APK dan status build
echo   5. Keluar
echo.
set "c="
set /p "c=Pilih nombor: "
if "%c%"=="1" goto setup
if "%c%"=="2" goto update
if "%c%"=="3" goto preview
if "%c%"=="4" goto links
if "%c%"=="5" exit /b 0
goto menu

rem ---------------------------------------------------------------
:setup
call :checkgit || goto menu
if exist ".git" (
  echo.
  echo Folder ni dah disambung ke GitHub. Guna pilihan 2 untuk update.
  pause
  goto menu
)
echo.
set "user="
set /p "user=Nama akaun GitHub: "
if "%user%"=="" goto menu
set "repo=myr-katalog"
set /p "repo=Nama repo [myr-katalog]: "
if "%repo%"=="" set "repo=myr-katalog"

where gh >nul 2>nul
if !errorlevel!==0 (
  echo.
  echo Mencipta repo %user%/%repo% ...
  gh repo create %user%/%repo% --public >nul 2>nul
) else (
  echo.
  echo Langkah ni buat sekali je:
  echo   Browser akan buka GitHub. Buat repo nama %repo%, pilih PUBLIC,
  echo   JANGAN tick "Add a README". Tekan "Create repository".
  start "" "https://github.com/new?name=%repo%&visibility=public"
  echo.
  pause
)

git init >nul
git checkout -B main >nul 2>nul
git add -A
git commit -m "Katalog MYR" >nul
git remote remove origin >nul 2>nul
git remote add origin https://github.com/%user%/%repo%.git
echo.
echo Menghantar ke GitHub (mungkin minta log masuk GitHub kali pertama) ...
git push -u origin main
if errorlevel 1 (
  echo.
  echo Hantar GAGAL. Pastikan repo dah dibuat dan nama akaun betul, kemudian cuba pilihan 2.
  pause
  goto menu
)
echo.
echo ==============================================
echo  BERJAYA. Satu langkah lagi (sekali je):
echo    Settings - Pages - Source: pilih "GitHub Actions"
echo  Browser akan buka halaman tu sekarang.
echo  Lepas pilih, pergi tab Actions - "Terbit katalog" - Run workflow.
echo ==============================================
start "" "https://github.com/%user%/%repo%/settings/pages"
pause
start "" "https://github.com/%user%/%repo%/actions"
echo.
echo Link app  : https://%user%.github.io/%repo%/
echo Link APK  : https://github.com/%user%/%repo%/releases/download/apk/MYR-Katalog.apk
echo (APK siap dalam 3-5 minit selepas build hijau)
echo.
pause
goto menu

rem ---------------------------------------------------------------
:update
call :checkgit || goto menu
if not exist ".git" (
  echo.
  echo Belum disambung ke GitHub. Pilih 1 dulu.
  pause
  goto menu
)
echo.
set "msg="
set /p "msg=Nota update (tekan Enter untuk langkau): "
if "%msg%"=="" set "msg=Update %date% %time:~0,5%"
git add -A
git commit -m "%msg%" >nul 2>nul
if errorlevel 1 echo Tiada perubahan baru untuk disimpan. Cuba hantar juga...
git pull --rebase origin main
git push origin main
if errorlevel 1 (
  echo.
  echo Hantar GAGAL. Semak internet atau log masuk GitHub, kemudian cuba lagi.
) else (
  echo.
  echo BERJAYA. Web akan update sendiri dalam 1-2 minit.
  echo Kalau ada perubahan dalam folder android, APK baru dibina sekali.
)
pause
goto menu

rem ---------------------------------------------------------------
:preview
set "PY="
where python >nul 2>nul && set "PY=python"
if not defined PY (where py >nul 2>nul && set "PY=py")
if not defined PY (
  echo.
  echo Python tak dijumpai. Pasang dari https://www.python.org/downloads/
  echo ^(tick "Add python.exe to PATH" masa install^)
  start "" "https://www.python.org/downloads/"
  pause
  goto menu
)
echo.
echo Preview jalan di http://localhost:8080  ^(tutup tingkap ni untuk berhenti^)
start "" "http://localhost:8080/"
%PY% -m http.server 8080
goto menu

rem ---------------------------------------------------------------
:links
call :checkgit || goto menu
set "url="
for /f "delims=" %%u in ('git remote get-url origin 2^>nul') do set "url=%%u"
if not defined url (
  echo.
  echo Belum disambung ke GitHub. Pilih 1 dulu.
  pause
  goto menu
)
set "path2=%url:https://github.com/=%"
set "path2=%path2:.git=%"
for /f "tokens=1,2 delims=/" %%a in ("%path2%") do (
  set "user=%%a"
  set "repo=%%b"
)
echo.
echo Link app  : https://%user%.github.io/%repo%/
echo Link APK  : https://github.com/%user%/%repo%/releases/download/apk/MYR-Katalog.apk
echo Status    : https://github.com/%user%/%repo%/actions
echo.
start "" "https://%user%.github.io/%repo%/"
start "" "https://github.com/%user%/%repo%/actions"
pause
goto menu

rem ---------------------------------------------------------------
:checkgit
where git >nul 2>nul
if errorlevel 1 (
  echo.
  echo Git belum dipasang. Browser akan buka laman muat turun Git.
  echo Pasang ^(Next je sampai habis^), kemudian buka semula katalog.bat.
  start "" "https://git-scm.com/download/win"
  pause
  exit /b 1
)
for /f "delims=" %%e in ('git config --global user.email 2^>nul') do set "gmail=%%e"
if not defined gmail (
  echo.
  echo Kali pertama guna Git di PC ni. Isi nama dan email GitHub:
  set "gn="
  set /p "gn=Nama: "
  set "ge="
  set /p "ge=Email: "
  git config --global user.name "!gn!"
  git config --global user.email "!ge!"
)
exit /b 0
