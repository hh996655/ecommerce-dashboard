@echo off
echo ==============================================
echo    电商运营实时数据中心 - 启动脚本
echo ==============================================
echo.
echo 启动 HTTP 服务器...
echo.
echo 请在浏览器中访问: http://localhost:8000
echo.
echo 按 Ctrl+C 停止服务器
echo.
python -m http.server 8000
echo.
echo 服务器已停止
pause