var destino = "";
var area = "";

function salvarTecnica() {

  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const origem = ss.getSheetByName("Criação de Técnicas");

  const tecnica = origem.getRange("B2").getValue();

  const slot = origem.getRange("B6").getValue();

  area = "A1:AD27";
  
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

    colarTecnica1();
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

    colarTecnica1();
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

    colarTecnica1();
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

    colarTecnica1();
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

    colarTecnica1();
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

    colarTecnica1();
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

    colarTecnica1();
  }
}
function colarTecnica1(){

  const ss = SpreadsheetApp.getActiveSpreadsheet();

  const origem = ss.getSheetByName("Criação de Técnicas");

  const areaOrigem = origem.getRange("A1:AD27");

  const areaDestino = destino.getRange(area);

  destino.getRange(area).clearContent();  
  
  areaOrigem.copyTo(areaDestino);
  return;
}
