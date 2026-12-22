@echo off
rem Jalan dari salinan dalam TEMP: git boleh ubah katalog.bat semasa hantar (pull/rebase),
rem dan cmd baca fail .bat baris demi baris dari cakera. Salinan elak arahan jadi rosak.
if /i not "%~1"=="--run" (
  copy /y "%~f0" "%TEMP%\katalog-myr-run.bat" >nul
  call "%TEMP%\katalog-myr-run.bat" --run "%~dp0."
  exit /b
)
chcp 65001 >nul
setlocal EnableExtensions EnableDelayedExpansion
cd /d "%~2"
title Katalog MYR - Hantar update

echo ==============================================
echo    KATALOG MYR  -  Hantar update ke GitHub
echo ==============================================
echo Folder: %CD%
echo.

rem ---- Git dah dipasang? ----
where git >nul 2>nul
if errorlevel 1 (
  echo Git belum dipasang. Browser akan buka laman muat turun Git.
  echo Pasang ^(Next je sampai habis^), kemudian double-click katalog.bat semula.
  start "" "https://git-scm.com/download/win"
  pause
  exit /b 1
)

rem ---- Kali pertama guna Git di PC ni ----
set "gmail="
for /f "delims=" %%e in ('git config --global user.email 2^>nul') do set "gmail=%%e"
if not defined gmail (
  echo Kali pertama guna Git di PC ni. Isi nama dan email akaun GitHub:
  set "gn="
  set /p "gn=Nama: "
  set "ge="
  set /p "ge=Email: "
  git config --global user.name "!gn!"
  git config --global user.email "!ge!"
  echo.
)

rem ---- Sambung folder ni ke repo GitHub (sekali je) ----
if not exist ".git" (
  git init >nul
)
git checkout -B main >nul 2>nul
set "url="
for /f "delims=" %%u in ('git remote get-url origin 2^>nul') do set "url=%%u"
if not defined url (
  echo Sambung folder ni ke repo GitHub ^(sekali je^).
  set "user="
  set /p "user=Nama akaun GitHub: "
  if "!user!"=="" exit /b 1
  set "repo=myr-katalog"
  set /p "repo=Nama repo [myr-katalog]: "
  if "!repo!"=="" set "repo=myr-katalog"
  git remote add origin https://github.com/!user!/!repo!.git
  set "url=https://github.com/!user!/!repo!.git"
  echo.
)
set "path2=!url:https://github.com/=!"
set "path2=!path2:.git=!"
for /f "tokens=1,2 delims=/" %%a in ("!path2!") do (
  set "user=%%a"
  set "repo=%%b"
)

rem ---- Ambil keadaan terkini dari GitHub ----
git rebase --abort >nul 2>nul
git merge --abort >nul 2>nul
echo Menyemak GitHub ^(mungkin minta log masuk kali pertama^) ...
git fetch origin main >nul 2>nul
if errorlevel 1 (
  echo.
  echo Tak dapat sambung ke https://github.com/!user!/!repo!
  echo Semak internet, nama akaun dan nama repo.
  echo Nak tukar repo? Padam folder .git ^(hidden^) dalam folder ni, kemudian cuba lagi.
  pause
  exit /b 1
)
git merge-base HEAD origin/main >nul 2>nul
if errorlevel 1 git reset --soft origin/main >nul 2>nul

rem ---- Simpan dan hantar ----
rem ---- Nota update: diambil terus dari versi app (APPV dalam app.js), tak perlu taip ----
set "msg="
for /f "tokens=2 delims='" %%v in ('findstr /c:"const APPV=" app.js') do if not defined msg set "msg=%%v"
if "!msg!"=="" set "msg=Update %date% %time:~0,5%"
echo Nota update: !msg!
rem hujung baris tetap LF (ikut .gitattributes), senyapkan amaran LF/CRLF
git config core.autocrlf false >nul 2>nul
git add --renormalize . >nul 2>nul
git add -A >nul 2>nul
git commit -m "!msg!" >nul 2>nul
if errorlevel 1 (
  rem tiada perubahan baru, tapi mungkin ada commit lama yang belum dihantar
  set "ahead=0"
  for /f %%n in ('git rev-list --count origin/main..HEAD 2^>nul') do set "ahead=%%n"
  if "!ahead!"=="0" (
    echo.
    echo Tiada perubahan baru dalam folder ni. Tak ada apa nak dihantar.
    echo Tetingkap ni tutup sendiri dalam 8 saat.
    timeout /t 8 >nul
    exit /b 0
  )
)
git pull --rebase origin main >nul 2>nul
if errorlevel 1 (
  rem GitHub ada perubahan lain: folder ni versi terkini, letak di atas GitHub.
  rem Tiada force push, sejarah lama di GitHub kekal.
  git rebase --abort >nul 2>nul
  git fetch origin main >nul 2>nul
  git reset --soft origin/main >nul 2>nul
  git add --renormalize . >nul 2>nul
  git add -A >nul 2>nul
  git commit -m "!msg!" >nul 2>nul
)
echo.
echo Menghantar ke https://github.com/!user!/!repo! ...
git push -u origin main
if errorlevel 1 (
  echo.
  echo Hantar GAGAL. Semak internet atau log masuk GitHub, kemudian cuba lagi.
  pause
  exit /b 1
)

rem ---- pastikan GitHub betul-betul dapat commit ni ----
set "lokal="
set "gh="
for /f "delims=" %%h in ('git rev-parse --short HEAD 2^>nul') do set "lokal=%%h"
for /f "tokens=1" %%h in ('git ls-remote origin refs/heads/main 2^>nul') do set "gh=%%h"
if defined gh set "gh=!gh:~0,7!"
echo.
echo Folder ni : !lokal!   ^|   GitHub : !gh!
if not "!lokal!"=="!gh!" (
  echo.
  echo GitHub BELUM dapat versi folder ni. Screenshot tetingkap ni dan hantar pada Claude.
  pause
  exit /b 1
)

echo.
echo ==============================================
echo  BERJAYA. Web update sendiri dalam 1-2 minit.
echo  App di telefon dan TV pun dapat versi baru.
echo ==============================================
echo  Web    : https://!user!.github.io/!repo!/
echo  Status : https://github.com/!user!/!repo!/actions
echo.
echo  Tetingkap ni tutup sendiri dalam 8 saat.
timeout /t 8 >nul
exit /b 0
