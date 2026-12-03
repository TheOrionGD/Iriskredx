Write-Host "Starting Iriskredx Risk Engine..." -ForegroundColor Green

Write-Host "Starting Backend API Server in a new window..." -ForegroundColor Cyan
Start-Process powershell -ArgumentList "-NoExit -Command `"cd backend; npm run dev`""

Write-Host "Starting Frontend Application in a new window..." -ForegroundColor Magenta
Start-Process powershell -ArgumentList "-NoExit -Command `"npx vite --port=3000 --host=0.0.0.0`""
