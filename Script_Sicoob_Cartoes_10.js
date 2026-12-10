
// ======================================================
// FUNÇÕES DE CÓPIA
// ======================================================

function copyToClipboard(elementId) {
  const copyText = document.getElementById(elementId);

  if (copyText) {
    copyText.select();
    document.execCommand("copy");
    console.log(`Copiado: ${copyText.value}`);
  }
}

function copyOnFocus(elementId) {
  copyToClipboard(elementId);
}


// ======================================================
// FUNÇÃO AUXILIAR PARA CRIAR OPÇÕES
// ======================================================

function createOption(value, text) {
  const option = document.createElement('option');
  option.value = value;
  option.textContent = text;
  return option;
}


// ======================================================
// PREENCHER DROPDOWN DE NAVEGAÇÃO
// ======================================================

function populateNavigation() {
  const caminho = document.getElementById('Caminho').value.split(',');
  const select = document.getElementById('navegacaoURA');

  select.innerHTML = '';
  select.appendChild(
    createOption('', 'Navegação:')
  ).disabled = true;

  caminho.forEach(item => {
    const option = createOption(item.trim(), item.trim());
    option.disabled = true;
    select.appendChild(option);
  });
}


// ======================================================
// CONFIGURAÇÃO DE SKILLS - N2
// ======================================================

const skillConfig = {
  skills: {
    "29269551": "Card_Cresol_Retencao",
    "29269552": "Card_Parceria_Retencao",
    "29269553": "Card_Sicoob_Retencao",
    "29269556": "Card_Ailos_Atendente",
    "29269557": "Card_Ailos_Cartao",
    "29269558": "Card_Ailos_Erro_Validac_URA",
    "29269559": "Card_Cartao_Emergencia",
    "29269560": "Card_Cresol_App",
    "29269561": "Card_Cresol_Atendente",
    "29269562": "Card_Cresol_Cadastro",
    "29269563": "Card_Cresol_Cartao",
    "29269564": "Card_Cresol_Contestar",
    "29269565": "Card_Cresol_Emergencia",
    "29269566": "Card_Cresol_Fatura",
    "29269567": "Card_Cresol_Internet_Bankin",
    "29269568": "Card_Cresol_Pagamento_Digital",
    "29269569": "Card_Parceria_App",
    "29269570": "Card_Parceria_Atendente",
    "29269571": "Card_Parceria_Cadastro",
    "29269572": "Card_Parceria_Cartao",
    "29269573": "Card_Parceria_Contestar",
    "29269574": "Card_Parceria_Fatura",
    "29269575": "Card_Parceria_Limite",
    "29269576": "Card_Parceria_Pagamento_Digital",
    "29269577": "Card_Parceria_Pontos",
    "29269578": "Card_Parceria_VIP",
    "29269579": "Card_Parceria_VIP_Pagamento_Digital",
    "29269580": "Card_Sicoob_App",
    "29269581": "Card_Sicoob_Atendente",
    "29269582": "Card_Sicoob_BNDES",
    "29269583": "Card_Sicoob_Cadastro",
    "29269584": "Card_Sicoob_Cartao",
    "29269585": "Card_Sicoob_Contestar",
    "29269586": "Card_Sicoob_Erro_Valida_URA",
    "29269587": "Card_Sicoob_Fatura",
    "29269588": "Card_Sicoob_Pagamento_Digital",
    "29269589": "Card_Sicoob_VIP",
    "29269590": "Card_Sicoob_VIP_Pagamento_Digital",
    "29269591": "Card_VIP_Emergencial",
    "29269592": "Card_VIP_Erro_Validacao_URA",
    "29269593": "Cresol_Erro_Validacao_URA"
  },

  transferOptions: {
    default: [
      {value: "CARTOES", text: "URA CARTOES"},
      {value: "PUC", text: "URA PUC"}
    ],
//====Cartoes_1========================================================================
    "20907998": [
      {value: "CARTOES", text: "URA CARTOES"},
      {value: "PUC", text: "URA PUC"} 
    ],
    "29269552": [
      {value: "CARTOES", text: "URA CARTOES"},
      {value: "PUC", text: "URA PUC"} 
    ],
//====Cartoes_2========================================================================
    "29269556": [
//    {value: "CARTOES", text: "URA CARTOES"},
      {value: "CARTOES", text: "URA CARTOES"}
    ],
    "29269557": [
//    {value: "CARTOES", text: "URA CARTOES"},
      {value: "CARTOES", text: "URA CARTOES"}
    ],
    "29269558": [
//    {value: "CARTOES", text: "URA CARTOES"},
      {value: "CARTOES", text: "URA CARTOES"}
    ],
//====Cartoes_3========================================================================
    "29269560": [
      {value: "29269551", text: "Card_Cresol_Retencao"},
      {value: "CRESOL", text: "URA CRESOL"}
    ],

//====Cartoes_4========================================================================
    "29269559": [
      {value: "29269582", text: "Card_Sicoob_BNDES"},
      {value: "29269553", text: "Card_Sicoob_Retencao"},
//    {value: "29221348", text: "CRD"},
      {value: "CARTOES", text: "URA CARTOES"},
      {value: "PUC", text: "URA PUC"}
    ],

//====Cartoes_5========================================================================
    "29269551": [
      {value: "CRESOL", text: "URA CRESOL"},
      {value: "PUC", text: "URA PUC"}
    ],

//====Cartoes_6========================================================================
    "29269569": [
      {value: "29269553", text: "Card_Sicoob_Retencao"},
      {value: "CARTOES", text: "URA CARTOES"}
    ],

//====Cartoes_7========================================================================
    "29269591": [
      {value: "29269553", text: "Card_Sicoob_Retencao"},
//    {value: "29221348", text: "CRD"},
      {value: "CARTOES", text: "URA CARTOES"}
    ],
//====Cartoes_8========================================================================
    "29269589": [
      {value: "29269553", text: "Card_Sicoob_Retencao"},
//    {value: "29221348", text: "CRD"},
      {value: "PUC", text: "URA PUC"},
      {value: "CARTOES", text: "URA CARTOES"}
    ]
  }
};


// ======================================================
// CONFIGURAÇÃO DE SKILLS 2 - N3
// ======================================================

const skillConfig2 = {
  skills2: {
    "29269551": "Card_Cresol_Retencao",
    "29269552": "Card_Parceria_Retencao",
    "29269553": "Card_Sicoob_Retencao",
    "29269556": "Card_Ailos_Atendente",
    "29269557": "Card_Ailos_Cartao",
    "29269558": "Card_Ailos_Erro_Validac_URA",
    "29269559": "Card_Cartao_Emergencia",
    "29269560": "Card_Cresol_App",
    "29269561": "Card_Cresol_Atendente",
    "29269562": "Card_Cresol_Cadastro",
    "29269563": "Card_Cresol_Cartao",
    "29269564": "Card_Cresol_Contestar",
    "29269565": "Card_Cresol_Emergencia",
    "29269566": "Card_Cresol_Fatura",
    "29269567": "Card_Cresol_Internet_Bankin",
    "29269568": "Card_Cresol_Pagamento_Digital",
    "29269569": "Card_Parceria_App",
    "29269570": "Card_Parceria_Atendente",
    "29269571": "Card_Parceria_Cadastro",
    "29269572": "Card_Parceria_Cartao",
    "29269573": "Card_Parceria_Contestar",
    "29269574": "Card_Parceria_Fatura",
    "29269575": "Card_Parceria_Limite",
    "29269576": "Card_Parceria_Pagamento_Digital",
    "29269577": "Card_Parceria_Pontos",
    "29269578": "Card_Parceria_VIP",
    "29269579": "Card_Parceria_VIP_Pagamento_Digital",
    "29269580": "Card_Sicoob_App",
    "29269581": "Card_Sicoob_Atendente",
    "29269582": "Card_Sicoob_BNDES",
    "29269583": "Card_Sicoob_Cadastro",
    "29269584": "Card_Sicoob_Cartao",
    "29269585": "Card_Sicoob_Contestar",
    "29269586": "Card_Sicoob_Erro_Valida_URA",
    "29269587": "Card_Sicoob_Fatura",
    "29269588": "Card_Sicoob_Pagamento_Digital",
    "29269589": "Card_Sicoob_VIP",
    "29269590": "Card_Sicoob_VIP_Pagamento_Digital",
    "29269591": "Card_VIP_Emergencial",
    "29269592": "Card_VIP_Erro_Validacao_URA",
    "29269593": "Cresol_Erro_Validacao_URA"
  },

  transferOptions: {
    default: [
      { value: "PUC", text: "URA PUC"}
    ],
    
    "3351": [
      {value: "36326760", text: "CRC-3351-PA_99"},
      {value: "36326485", text: "CRC-3351-PA_97"},
      {value: "36326486", text: "CRC-3351-PA_2"},
      {value: "36326487", text: "CRC-3351-PA_5"},
      {value: "36326488", text: "CRC-3351-PA_11"},
      {value: "36326489", text: "CRC-3351-PA_8"},
      {value: "36326490", text: "CRC-3351-PA_6"},
      {value: "36326491", text: "CRC-3351-PA_9"},
      {value: "36326492", text: "CRC-3351-PA_10"},
      {value: "36326493", text: "CRC-3351-PA_0"}
    ],

    "3155": [
      {value: "36327012", text: "CRC-3155-PA_0"},
      {value: "36327013", text: "CRC-3155-PA_19"},
      {value: "36327014", text: "CRC-3155-PA_6"},
      {value: "36327015", text: "CRC-3155-PA_97"},
      {value: "36327016", text: "CRC-3155-PA_20"}
    ],
    
    "1234": [
      {value: "20868534", text: "Consórcio Transferência"},
      {value: "20868532", text: "Consórcio Funchal"},
      {value: "PUC", text: "URA PUC"}
    ]
  }
};


// ======================================================
// GERENCIAR TRANSFERÊNCIAS N2
// ======================================================

function setupTransfers() {
  const skillValue = document.getElementById("SkillT").value;
  const select = document.getElementById("ListaTransf");

  const options =
    skillConfig.transferOptions[skillValue] ||
    skillConfig.transferOptions.default;

  select.innerHTML = '';

  select.appendChild(
    createOption('', 'Lista de Transferência:')
  ).disabled = true;

  options.forEach(opt => {
    if (opt.value !== skillValue) {
      select.appendChild(
        createOption(opt.value, opt.text)
      );
    }
  });
}

// ======================================================
// GERENCIAR TRANSFERÊNCIAS N3
// Consulta a variável global ResponseCooperativa
// ======================================================

function setupTransfersN3() {

  const cooperativaValue = document.getElementById("Cooperativa").value.trim();

  const select = document.getElementById("ListaTransfN3");

  const options =
    skillConfig2.transferOptions[cooperativaValue] ||
    skillConfig2.transferOptions.default;

  select.innerHTML = '';

  select.appendChild(
    createOption('', 'Lista de Transferência N3:')
  ).disabled = true;

  options.forEach(opt => {

    if (opt.value !== cooperativaValue) {
      select.appendChild(
        createOption(opt.value, opt.text)
      );
    }

  });

  console.log("Cooperativa identificada para N3:", cooperativaValue);
}

// ======================================================
// EXIBIR SKILL DE ORIGEM
// ======================================================

function showOriginSkill() {
  const skillOrigem = document.getElementById('SkillOrigem').value;
  const origemElement = document.getElementById('Origem');

  if (origemElement) {
    const skillText = skillConfig.skills[skillOrigem] || '';

    origemElement.value = skillText
      ? `${skillOrigem} - ${skillText}`
      : '';
  }
}


// ======================================================
// CONTROLE DE TRANSFERÊNCIA N2
// ======================================================

function handleTransfer() {
  const select = document.getElementById('ListaTransf');
  const button = document.getElementById('openConfirmation');

  button.disabled = !select.value;
  button.style.cursor = select.value
    ? "pointer"
    : "not-allowed";

  select.addEventListener('change', () => {
    button.disabled = !select.value;
    button.style.cursor = select.value
      ? "pointer"
      : "not-allowed";
  });
}


// ======================================================
// CONTROLE DE TRANSFERÊNCIA N3
// ======================================================

function handleTransferN3() {
  const select = document.getElementById('ListaTransfN3');
  const button = document.getElementById('openConfirmationN3');

  button.disabled = !select.value;
  button.style.cursor = select.value
    ? "pointer"
    : "not-allowed";

  select.addEventListener('change', () => {
    button.disabled = !select.value;
    button.style.cursor = select.value
      ? "pointer"
      : "not-allowed";
  });
}


// ======================================================
// CONFIRMAR TRANSFERÊNCIA N2
// ======================================================

function confirmTransfer() {
  const opTransf = document.getElementById('ListaTransf').value;

  if (!opTransf) {
    return alert("Nenhuma opção selecionada.");
  }

  const skillName =
    skillConfig.skills[opTransf] ||
    (opTransf === 'PUC' ? 'URA PUC' : 'URA COOPERA');

  if (confirm("Realmente deseja transferir?")) {
    document.getElementById('openConfirmation').value = "transf";

    console.log(
      'Transferência N2 confirmada para:',
      skillName
    );
  }
}


// ======================================================
// CONFIRMAR TRANSFERÊNCIA N3
// ======================================================

function confirmTransferN3() {
  const opTransf = document.getElementById('ListaTransfN3').value;

  if (!opTransf) {
    return alert("Nenhuma opção selecionada na N3.");
  }

  if (confirm("Realmente deseja transferir para N3?")) {
    document.getElementById('openConfirmationN3').value = "transf";

    console.log(
      'Transferência N3 confirmada para:',
      opTransf
    );
  }
}


// ======================================================
// CONFIRMAR GRAVAÇÃO DE TELA
// ======================================================

function confirmRecording() {
  document.getElementById("recordingModal").style.display = "none";
  document.getElementById("overlay").style.display = "none";
}


// ======================================================
// INICIALIZAÇÃO
// ======================================================

window.onload = function() {

  // Navegação da URA
  populateNavigation();

  // Transferência N2
  setupTransfers();
  handleTransfer();

  // Transferência N3
  setupTransfersN3();
  handleTransferN3();

  // Skill de origem
  showOriginSkill();

  // Modal de gravação
  document.getElementById("recordingModal").style.display = "block";
  document.getElementById("overlay").style.display = "block";

  // Evento do botão N2
  document.getElementById('openConfirmation')
    .addEventListener('click', confirmTransfer);

  // Evento do botão N3
  document.getElementById('openConfirmationN3')
    .addEventListener('click', confirmTransferN3);

  // Botão de pesquisa
  document.getElementById("btnPesquisa")
    .addEventListener("click", function() {

      this.value = "pesquisa";

      console.log('Botão pesquisa acionado');

    });

};
