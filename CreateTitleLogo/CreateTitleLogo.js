const save = document.getElementById('save');
const erase = document.getElementById('erase');
let TitleLogo = "";
const previewITitleLogo = document.getElementById('previewITitleLogo');

//新規作成画面の処理(タイトルロゴ)
ImagePreview('TitleLogoid', previewITitleLogo, TitleLogo, (data) => {
    TitleLogo = data;
});


//編集画面の処理(タイトルロゴ)
async function loadTitleLogoData() {
    //保存しているタイトルロゴデータを取得
    TitleLogo = await localforage.getItem("TitleLogoData");

    //画像がある場合、プレビューを表示
    if (TitleLogo != null) {
        previewITitleLogo.src = TitleLogo;
    }
}

//入力内容保存の処理
save.addEventListener('click', async (e) => {
    e.preventDefault();

    //ローカルストレージにデータを保存
    await localforage.setItem("TitleLogoData", TitleLogo);

    console.log("格納されたタイトルロゴ：" + TitleLogo);

    location.href = '../index.html';
    
}
);

loadTitleLogoData();

//削除処理
erase.addEventListener("click", async () => {
    //ローカルストレージからタイトルロゴデータを削除
    await localforage.removeItem("TitleLogoData");

    location.href = '../index.html';

});