//入力内容保存の処理
AllReset.addEventListener('click', async (e) => {
    e.preventDefault();

    var result = window.confirm("全データを削除しますか？");

    if (result == true) {
        await localforage.clear();
        alert("全データ削除されました。");

        window.location.reload()
    } else {
    }


});