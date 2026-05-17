//画像のプレビューを表示させる関数
function ImagePreview(Imageid,PreviewId,ImageData,callback){
    const preview = document.getElementById(Imageid);
        const reader = new FileReader();   
        preview.addEventListener('change', (BaseImage) => {
            const file = preview.files[0];

            reader.addEventListener(
            "load",
            () => {
                // 画像ファイルを base64 文字列に変換します
                ImageData = reader.result;
                //base64に変換した画像データを、HTMLのimg(id="previewIcon")に格納             
                PreviewId.src = ImageData;

                //base64に変換した画像ファイルを、コールバック
                callback(ImageData);
                 },
                 false,
                );
                if (file) {
                    reader.readAsDataURL(file);
                }});
}