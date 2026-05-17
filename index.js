//キャラクター追加・編集処理
const SetCharacter = async () => {

  let Characterlist = await localforage.getItem('CharacterDataslist');
  let Character = "";
  Characterlist = JSON.parse(Characterlist);

  for (let i = 0; i < Characterlist.length; i++) {
    Character += `<div class="CharacterItem"><a href='../CreateCharacter/CreateCharacter.html?id=${Characterlist[i].id}'>
    
    <div class="CharacterImage">
    <div> <img src="${Characterlist[i].Icon}"></div>
    </div>
    </a>

      <div class="CharacterText">
      <div class="CharacterName">${Characterlist[i].CharacterName.replace(/\n/g, '<br>')}</div>
      <div class="CharacterDescription">${Characterlist[i].CharacterDescription.replace(/\n/g, '<br>')}</div>
      <div class="CharacterPrice">￥${Characterlist[i].CharacterPrice}</div>
      </div><br>
      </div>`;
  }
  const sw_list = document.getElementById("Characterlist");
  sw_list.innerHTML = Character;
}

window.addEventListener('DOMContentLoaded', SetCharacter);
