var destino = "";
var area = "A1:AD27";


function carregarTecnica() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const criador = ss.getSheetByName("Criação de Técnicas");

  const tecnica = criador.getRange("B2").getValue();

  const slot = criador.getRange("B6").getValue();
  
  if (tecnica == "Técnica #1") {

    if (slot == "SLOT #1"){
    destino = ss.getSheetByName("Slot1_tec1");
    }

    if (slot == "SLOT #2"){
    destino = ss.getSheetByName("Slot2_tec1");
    }

    if (slot == "SLOT #3"){
    destino = ss.getSheetByName("Slot3_tec1");
    }

    if (slot == "SLOT #4"){
    destino = ss.getSheetByName("Slot4_tec1");
    }

    colarTecnica();
  }

  if (tecnica == "Técnica #2") {
    
    if (slot == "SLOT #1"){
    destino = ss.getSheetByName("Slot1_tec2");
    }

    if (slot == "SLOT #2"){
    destino = ss.getSheetByName("Slot2_tec2");
    }

    if (slot == "SLOT #3"){
    destino = ss.getSheetByName("Slot3_tec2");
    }

    if (slot == "SLOT #4"){
    destino = ss.getSheetByName("Slot4_tec2");
    }

    colarTecnica();
  }

  if (tecnica == "Técnica #3") {

    if (slot == "SLOT #1"){
    destino = ss.getSheetByName("Slot1_tec3");
    }

    if (slot == "SLOT #2"){
    destino = ss.getSheetByName("Slot2_tec3");
    }

    if (slot == "SLOT #3"){
    destino = ss.getSheetByName("Slot3_tec3");
    }

    if (slot == "SLOT #4"){
    destino = ss.getSheetByName("Slot4_tec3");
    }

    colarTecnica();
  }

  if (tecnica == "Técnica #4") {
        
    if (slot == "SLOT #1"){
    destino = ss.getSheetByName("Slot1_tec4");
    }

    if (slot == "SLOT #2"){
    destino = ss.getSheetByName("Slot2_tec4");
    }

    if (slot == "SLOT #3"){
    destino = ss.getSheetByName("Slot3_tec4");
    }

    if (slot == "SLOT #4"){
    destino = ss.getSheetByName("Slot4_tec4");
    }

    colarTecnica();
  }
  
  if (tecnica == "Técnica #5") {

    if (slot == "SLOT #1"){
    destino = ss.getSheetByName("Slot1_tec5");
    }

    if (slot == "SLOT #2"){
    destino = ss.getSheetByName("Slot2_tec5");
    }

    if (slot == "SLOT #3"){
    destino = ss.getSheetByName("Slot3_tec5");
    }

    if (slot == "SLOT #4"){
    destino = ss.getSheetByName("Slot4_tec5");
    }

    colarTecnica();
  }
  

  if (tecnica == "Técnica #6") {

    if (slot == "SLOT #1"){
    destino = ss.getSheetByName("Slot1_tec6");
    }

    if (slot == "SLOT #2"){
    destino = ss.getSheetByName("Slot2_tec6");
    }

    if (slot == "SLOT #3"){
    destino = ss.getSheetByName("Slot3_tec6");
    }

    if (slot == "SLOT #4"){
    destino = ss.getSheetByName("Slot4_tec6");
    }

    colarTecnica();
  }
  
  if (tecnica == "Técnica #7") {

    if (slot == "SLOT #1"){
    destino = ss.getSheetByName("Slot1_tec7");
    }

    if (slot == "SLOT #2"){
    destino = ss.getSheetByName("Slot2_tec7");
    }

    if (slot == "SLOT #3"){
    destino = ss.getSheetByName("Slot3_tec7");
    }

    if (slot == "SLOT #4"){
    destino = ss.getSheetByName("Slot4_tec7");
    }

    colarTecnica();
  }
}

function colarTecnica(){
  const ss = SpreadsheetApp.getActiveSpreadsheet();

  const criador = ss.getSheetByName("Criação de Técnicas");

  const areaDestino = criador.getRange(area);

  const areaCriador = destino.getRange(area);

  criador.getRange(area).clearContent();  
  
  areaCriador.copyTo(areaDestino);
  return;
}
