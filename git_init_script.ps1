$gitPath = "C:\Program Files\Git\cmd\git.exe"

Write-Host "Initializing Git Repository..."
& $gitPath init

Write-Host "Configuring User (Local)..."
& $gitPath config user.name "Status Code 418"
& $gitPath config user.email "admin@statuscode418.com"

Write-Host "Adding files..."
& $gitPath add .

Write-Host "Committing..."
& $gitPath commit -m "Status Code 418: Initial Refactor Complete (Firebase Strict + Base64 Avatars)"

Write-Host "Renaming branch to main..."
& $gitPath branch -M main

Write-Host "Done!"
