@echo off
echo ============================================
echo   KampusMarket - Clean Install
echo ============================================
echo.

echo [1/5] Hapus node_modules lama...
if exist node_modules rmdir /s /q node_modules
if exist package-lock.json del /f package-lock.json
echo      Selesai.

echo.
echo [2/5] Install expo dulu...
call npm install
if %errorlevel% neq 0 (
    echo ERROR: npm install gagal!
    pause
    exit /b 1
)

echo.
echo [3/5] Install react + react-native versi yang TEPAT untuk SDK 54...
call npx expo install react react-native react-native-screens react-native-safe-area-context
if %errorlevel% neq 0 (
    echo ERROR: expo install gagal!
    pause
    exit /b 1
)

echo.
echo [4/5] Fix versi lainnya...
call npx expo install --fix

echo.
echo [5/5] Menjalankan Expo...
echo      Scan QR code dengan Expo Go di HP.
echo.
call npx expo start

pause
