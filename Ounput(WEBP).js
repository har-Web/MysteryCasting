document.getElementById("printWEBP").addEventListener("click", function () {
    html2canvas(document.getElementsByClassName("menu")[0],
    {scale: 1}
    ).then((canvas) => {const now = new Date();

        const NowYear = now.getFullYear();
        const NowMonth = String(now.getMonth() + 1).padStart(2, '0');
        const NowDay = String(now.getDate()).padStart(2, '0');
        const NowHour = String(now.getHours()).padStart(2, '0');
        const NowMinute = String(now.getMinutes()).padStart(2, '0');
        const NowSecond = String(now.getSeconds()).padStart(2, '0');

        const FileName =`Menu_${NowYear}${NowMonth}${NowDay}_${NowHour}${NowMinute}${NowSecond}.webp`;

        const link = document.createElement('a')
        link.href = canvas.toDataURL("image/webp", 0.9);
        link.download = FileName;
        link.click()
    });
});