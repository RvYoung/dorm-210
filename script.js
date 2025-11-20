// 更新时钟
function updateClock() {
    const now = new Date();
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');
    document.getElementById('clock').innerText = `${hours}:${minutes}:${seconds}`;
    
    // 根据时间修改问候语（这是一个扩展示例）
    // 如果你想更高级，可以动态修改 header 的 subtitle
}

setInterval(updateClock, 1000);
updateClock(); // 初始化调用

// 简单的控制台彩蛋
console.log("%c 302 宿舍系统启动成功 ", "background: #222; color: #bada55; font-size: 20px");