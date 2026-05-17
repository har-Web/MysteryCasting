//URLパラメータ部分格納
const params = new URLSearchParams(window.location.search);
//idが既にあるか(新規項目or編集)の結果を格納
const editId = params.get('id');
const save = document.getElementById('save');
const erase = document.getElementById('erase');
let Icon = "";
const previewIcon = document.getElementById('previewIcon');

//新規作成画面の処理(アイコン)
ImagePreview('Iconid',previewIcon,Icon,(data)=>{
    Icon = data;
});




//編集画面の処理(アイコン)
async function loadEditData() 
{
if(editId != null){
    //保存しているJSONの中身を全部取って
    let Characterlist = JSON.parse(await localforage.getItem("CharacterDataslist")) || [];
    //上記からid検索
    let data = Characterlist.find(item => item.id == editId);

    //console.log("ログ内容：" + Characterlist);
 
    //選択データ連携のため、data.Iconを格納
    let Icon = data.Icon || "";   
    //画像がある場合、プレビューを表示
    if (Icon != null) {
    previewIcon.src = Icon;
    }
 


    //そのidの値をそれぞれ項目欄にセット
        const previewIc = document.getElementById('Iconid');
        const readerIc = new FileReader();      
        previewIc.addEventListener('change', (BaseIcon) => {
            const file = previewIc.files[0];
            readerIc.addEventListener(
            "load",
            () => {
                // 画像ファイルを base64 文字列に変換します
                 Icon = readerIc.result;
                 },
                 false,
                );
                if (file) {
                    readerIc.readAsDataURL(file);
                }
        });

    document.getElementById('CharacterName').value = data.CharacterName;
    document.getElementById('CharacterDescription').value = data.CharacterDescription;
    document.getElementById('CharacterPrice').value = data.CharacterPrice;
 

}}

//上記の関数呼び出し
loadEditData();

//入力内容保存の処理
save.addEventListener('click', async (e) => {
    e.preventDefault();

    const CharacterName = document.getElementById('CharacterName').value;
    const CharacterDescription = document.getElementById('CharacterDescription').value;
    const CharacterPrice = document.getElementById('CharacterPrice').value;
 

//ローカルストレージにデータを保存
//初回の場合は右、2回目以降は左(ローカルストレージから既存データを参照し、JSONから戻す)

    let Characterlist = JSON.parse(await localforage.getItem("CharacterDataslist")) || [];

    //編集画面の保存処理
if(editId != null){
    Characterlist = Characterlist.map(item => {
    if(editId == item.id){
        return { 
        ...item,
        //Icon(新規データ)がある場合はIcon、そうじゃないなら既存のitem.Icon
        Icon: Icon || item.Icon,
        CharacterName,
        CharacterDescription,
        CharacterPrice
    };
}
return item;
});
}else{ //新規作成画面の保存処理
    Characterlist.push({
    id: Date.now(), 
    Icon : Icon,
    CharacterName : CharacterName,
    CharacterDescription : CharacterDescription,
    CharacterPrice : CharacterPrice,
    undated : new Date()
    });
}

    //jsonにする
    Characterlist = JSON.stringify(Characterlist);

    //ローカルストレージにjsonデータ格納
    await localforage.setItem("CharacterDataslist",Characterlist);

    console.log("リストに格納された値：" + Characterlist);

    location.href = '../index.html';

}
);


//削除処理
erase.addEventListener("click", async () => {
    let listData = await localforage.getItem("CharacterDataslist") || "[]";
    let Characterlist = JSON.parse(listData);

    //editId以外のJSONを抽出し、Characterlistに格納
    Characterlist = Characterlist.filter(item => item.id !== Number(editId));

    await localforage.setItem("CharacterDataslist", JSON.stringify(Characterlist));

    location.href = '../index.html';

});