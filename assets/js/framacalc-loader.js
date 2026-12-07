// = "https://lite.framacalc.org/2cjimar6ts-aegk.csv";
const FRAMACALC_BASE_URL = "https://lite.framacalc.org/";

document.addEventListener("DOMContentLoaded", function() {

const urlParams = new URL(window.location.href).searchParams;
const framacalcCodeParam = urlParams.get('framacalc-code');
const framacalcCodeCookie = getCookie('framacalc-code');

document.querySelector('.cards').innerHTML = '';

  // Auto Load
  if(framacalcCodeParam){
    document.querySelector('#framacalc-code').value = framacalcCodeParam;
    loadCards(framacalcCodeParam)
  } else if(framacalcCodeCookie){
    document.querySelector('#framacalc-code').value = framacalcCodeCookie;
    loadCards(framacalcCodeCookie)
  }

  // Load on button press
  document.querySelector('#load-cards').addEventListener('click',()=>{
     document.querySelector('.cards').innerHTML='Chargement...'
    let framacalcCode = document.querySelector('#framacalc-code').value.trim();
    if(document.querySelector('#remember').checked){
      setCookie('framacalc-code', framacalcCode, 365);
    }
    loadCards(framacalcCode)
  });
});

function displayError(msg) {
  document.querySelector('.cards').innerHTML = msg;
};

function setCookie(cname, cvalue, exdays) {
  const d = new Date();
  d.setTime(d.getTime() + (exdays*24*60*60*1000));
  let expires = "expires="+ d.toUTCString();
  document.cookie = cname + "=" + cvalue + ";" + expires + ";path=/";
}

function getCookie(cname) {
  let name = cname + "=";
  let decodedCookie = decodeURIComponent(document.cookie);
  let ca = decodedCookie.split(';');
  for(let i = 0; i <ca.length; i++) {
    let c = ca[i];
    while (c.charAt(0) == ' ') {
      c = c.substring(1);
    }
    if (c.indexOf(name) == 0) {
      return c.substring(name.length, c.length);
    }
  }
  return "";
}

function loadCards(framacalcCode){

  if(framacalcCode.length=0){
      displayError('Merci de renseigner un code');
      return;
  }
  let framacalcUrl = FRAMACALC_BASE_URL + framacalcCode + '.csv'
  let cardsElements = document.querySelector('.cards');
  Papa.parse(framacalcUrl, {
    download:true,
    header:true,
    complete: function(results) {
      console.log("Loaded:", results, results.data);
      createCards(results.data, cardsElements);
    },
    error: function(err, file, inputElem, reason) {
      displayError('impossible de charger ' + framacalcUrl);
      console.log("Error:", err, reason);
    }
  });
}


function createCards(data, container){
  container.innerHTML = '';

  data = data.filter((cardData)=>cardData['ID']?.trim().length)
  data.forEach((cardData, i)=>{
    createCard(cardData, container);
  })
}




function createCard(data, container){
  let cardTemplate = document.querySelector("#card-template");
  let clone = document.importNode(cardTemplate.content, true);

  let edition = EDITION;
  let version = VERSION;
  let treatment = TREATMENT;
  let number = data['ID'].trim().padStart(2, '0');
  let title = data['TITLE'].trim();
  let type = data['TYPE'].trim();
  let illuSrc = ILLU_DIR + number + ILLU_EXT;
  let stepsClasses =  data['STEPS'].trim();
  let stepsLayout =  data['LAYOUT'].trim().split(' ');


  clone.querySelector(".title").innerHTML = title;
  clone.querySelector(".type").innerHTML = type;
  clone.querySelector(".illu img").src = illuSrc;
  clone.querySelector(".edition").innerHTML = edition;
  clone.querySelector(".number").innerHTML = number;
  clone.querySelector(".treatment").innerHTML = treatment;
  clone.querySelector(".version").innerHTML = version;

  clone.querySelector(".card").dataset.title = title;
  clone.querySelector(".card").dataset.type = type;
  clone.querySelector(".card").dataset.edition = edition;
  clone.querySelector(".card").dataset.number = number;
  clone.querySelector(".card").dataset.version = version;
  clone.querySelector(".card").dataset.treatment = treatment;

  for(let i=0; i<stepsClasses.length; i++){
      let stepClass = stepsClasses[i];
      let stepGrow = stepsLayout[i] || 1;
      let stepText = data['STEP'+(i+1)].trim();

      createStep(stepText, stepClass, stepGrow, clone.querySelector(".steps"));
  }

  container.appendChild(clone);
}



function createStep(stepText, stepClass, stepGrow, container){
  let stepTemplate = document.querySelector("#step-template");
  const CLASSES = {'C':'condition','E':'effet','I':'intervention','P':'permanente'};
  let clone = document.importNode(stepTemplate.content, true);
  clone.querySelector('.step').classList.add(CLASSES[stepClass]);
  clone.querySelector('.step').dataset.grow = stepGrow;
  stepText = stepText.replace('Attaque', '<span class="inline-type attaque">Attaque</span>');
  stepText = stepText.replace('Défense', '<span class="inline-type defense">Défense</span>');
  stepText = stepText.replace('Déplacement', '<span class="inline-type deplacement">Déplacement</span>');
  stepText = stepText.replace('Concentration', '<span class="inline-type concentration">Concentration</span>');
  stepText = stepText.replace('Rhétorique', '<span class="inline-type rhetorique">Rhétorique</span>');

  clone.querySelector('.step-text').innerHTML = stepText;
  container.appendChild(clone);
}

