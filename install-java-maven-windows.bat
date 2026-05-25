@echo off
echo 🔧 Installing Java 17 and Maven for Windows
echo.

echo 📥 Step 1: Downloading Java 17...
echo Please download Java 17 from: https://adoptium.net/
echo Choose "Windows x64 Installer" and run it
echo.
pause

echo 📥 Step 2: Downloading Apache Maven...
echo Please download Maven from: https://maven.apache.org/download.cgi
echo Choose "Binary zip archive" and extract to C:\Program Files\Apache Maven
echo.
pause

echo 🔧 Step 3: Setting Environment Variables...
echo Adding Java and Maven to PATH...

setx JAVA_HOME "C:\Program Files\Eclipse Adoptium\jdk-17.0.12.7-hotspot" /M
setx MAVEN_HOME "C:\Program Files\Apache Maven\apache-maven-3.9.6" /M
setx PATH "%PATH%;%JAVA_HOME%\bin;%MAVEN_HOME%\bin" /M

echo ✅ Environment variables set!
echo Please restart Command Prompt to use new PATH
echo.

echo 🧪 Step 4: Verification...
echo After restarting Command Prompt, run:
echo java --version
echo mvn --version
echo.

echo 🚀 Step 5: Start Backend...
echo cd backend
echo mvn spring-boot:run
echo.

pause
