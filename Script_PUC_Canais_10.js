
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
    "25166174": "25166174 - TER Coopera",
  },

  transferOptions: {
    default: [
      { value: "PUC", text: "URA PUC" },
      { value: "SIPAG", text: "URA SIPAG" },
      { value: "CONSORCIOS", text: "URA CONSORCIOS" }
    ],
//============================================================================
    "20907998": [
        {value: "35629618", text: "35629618 - HOME_BROKER_CONTINGENCIA"},
        {value: "29220975", text: "Credito Funchal"},
        {value: "29221351", text: "Previ Retencao"},
        {value: "29221352", text: "Seguro Vida Retencao"},
        {value: "PUC", text: "URA PUC"},
        {value: "SIPAG", text: "URA SIPAG"},
        { value: "CARTOES", text: "URA CARTOES" },
        { value: "CONSORCIOS", text: "URA CONSORCIOS" }  
    ],
//============================================================================
    "25166176": [
        {value: "35629618", text: "35629618 - HOME_BROKER_CONTINGENCIA"},
        {value: "PUC", text: "URA PUC"},
        {value: "SIPAG", text: "URA SIPAG"},
        { value: "CARTOES", text: "URA CARTOES" },
        { value: "CONSORCIOS", text: "URA CONSORCIOS" }  
    ],

    "29221347": [
        {value: "35629618", text: "35629618 - HOME_BROKER_CONTINGENCIA"},
        {value: "PUC", text: "URA PUC"},
        {value: "SIPAG", text: "URA SIPAG"},
        { value: "CARTOES", text: "URA CARTOES" },
        { value: "CONSORCIOS", text: "URA CONSORCIOS" }  
    ],

    "25166181": [
        {value: "35629618", text: "35629618 - HOME_BROKER_CONTINGENCIA"},
        {value: "PUC", text: "URA PUC"},
        {value: "SIPAG", text: "URA SIPAG"},
        { value: "CARTOES", text: "URA CARTOES" },
        { value: "CONSORCIOS", text: "URA CONSORCIOS" }  
    ],

    "25166182": [
        {value: "35629618", text: "35629618 - HOME_BROKER_CONTINGENCIA"},
        {value: "PUC", text: "URA PUC"},
        {value: "SIPAG", text: "URA SIPAG"},
        { value: "CARTOES", text: "URA CARTOES" },
        { value: "CONSORCIOS", text: "URA CONSORCIOS" }  
    ],
//============================================================================
    "25166177": [
        {value: "PUC", text: "URA PUC"},
        {value: "SIPAG", text: "URA SIPAG"},
        {value: "CARTOES", text: "URA CARTOES"},
        {value: "CONSORCIOS", text: "URA CONSORCIOS"}
    ],

    "25166179": [
        {value: "PUC", text: "URA PUC"},
        {value: "SIPAG", text: "URA SIPAG"},
        {value: "CARTOES", text: "URA CARTOES"},
        {value: "CONSORCIOS", text: "URA CONSORCIOS"}
    ],
    "25166180": [
        {value: "PUC", text: "URA PUC"},
        {value: "SIPAG", text: "URA SIPAG"},
        {value: "CARTOES", text: "URA CARTOES"},
        {value: "CONSORCIOS", text: "URA CONSORCIOS"}
    ],
    "29221349": [
        {value: "PUC", text: "URA PUC"},
        {value: "SIPAG", text: "URA SIPAG"},
        {value: "CARTOES", text: "URA CARTOES"},
        {value: "CONSORCIOS", text: "URA CONSORCIOS"}
    ],
    "25166184": [
        {value: "PUC", text: "URA PUC"},
        {value: "SIPAG", text: "URA SIPAG"},
        {value: "CARTOES", text: "URA CARTOES"},
        {value: "CONSORCIOS", text: "URA CONSORCIOS"}
    ],
//============================================================================
    "29221348": [
        {value: "PUC", text: "URA PUC"}
    ],
    "25166185": [
        {value: "PUC", text: "URA PUC"}
    ],
    "29221353": [
        {value: "PUC", text: "URA PUC"}
    ],
    "29221351": [
        {value: "PUC", text: "URA PUC"}
    ],
    "29221355": [
        {value: "PUC", text: "URA PUC"}
    ],
    "29221352": [
        {value: "PUC", text: "URA PUC"}
    ],
    "29221365": [
        {value: "PUC", text: "URA PUC"}
    ],

//============================================================================
    "29221350": [
        {value: "29220975", text: "Credito Funchal"},
        {value: "PUC", text: "URA PUC"}
    ],
    "29221360": [
        {value: "29220975", text: "Credito Funchal"},
        {value: "PUC", text: "URA PUC"}
    ],
    "29221361": [
        {value: "29220975", text: "Credito Funchal"},
        {value: "PUC", text: "URA PUC"}
    ],
    "29221362": [
        {value: "29220975", text: "Credito Funchal"},
        {value: "PUC", text: "URA PUC"}
    ],
    "29221363": [
        {value: "29220975", text: "Credito Funchal"},
        {value: "PUC", text: "URA PUC"}
    ],
    "29221364": [
        {value: "29220975", text: "Credito Funchal"},
        {value: "PUC", text: "URA PUC"}
    ],

//============================================================================
    "29221354": [
        {value: "29221351", text: "Previ Retencao"},
        {value: "PUC", text: "URA PUC"}
    ],

//============================================================================
    "29221356": [
        {value: "29221352", text: "Seguro Vida Retencao"},
        {value: "PUC", text: "URA PUC"}
    ],
    "29221357": [
        {value: "29221352", text: "Seguro Vida Retencao"},
        {value: "PUC", text: "URA PUC"}
    ],
    "29221358": [
        {value: "29221352", text: "Seguro Vida Retencao"},
        {value: "PUC", text: "URA PUC"}
    ],
    "29221359": [
        {value: "29221352", text: "Seguro Vida Retencao"},
        {value: "PUC", text: "URA PUC"}
    ],

//============================================================================
    "35629619": [
      {value: "PUC", text: "URA PUC"},
      {value: "COOPERA", text: "URA COOPERA"}
    ],
//============================================================================
    "20868530": [
      { value: "20868534", text: "Consórcio Transferência" },
      { value: "PUC", text: "URA PUC" }
    ]
  }
};


// ======================================================
// CONFIGURAÇÃO DE SKILLS 2 - N3
// ======================================================

const skillConfig2 = {
  skills2: {
    "25166174": "25166174 - TER Coopera",
  },

  transferOptions: {
    default: [
      { value: "PUC", text: "URA PUC" }
    ],
    
    "3351": [
      { value: "36326760", text: "CRC-3351-PA99" },
      { value: "36326485", text: "CRC-3351-PA97" },
      { value: "36326486", text: "CRC-3351-PA29" },
      { value: "36326487", text: "CRC-3351-PA59" },
      { value: "36326488", text: "CRC-3351-PA11" },
      { value: "36326489", text: "CRC-3351-PA89" },
      { value: "36326490", text: "CRC-3351-PA69" },
      { value: "36326491", text: "CRC-3351-PA99" },
      { value: "36326492", text: "CRC-3351-PA10" },
      { value: "36326493", text: "CRC-3351-PA09" },
      { value: "PUC", text: "URA PUC" }
    ],

    "3155": [
      { value: "36327012", text: "CRC-3155-PA_09" },
      { value: "36327013", text: "CRC-3155-PA_19" },
      { value: "36327014", text: "CRC-3155-PA_69" },
      { value: "36327015", text: "CRC-3155-PA_97" },
      { value: "36327016", text: "CRC-3155-PA_20" },
      { value: "PUC", text: "URA PUC" }
    ],
    
    "1234": [
      { value: "20868534", text: "Consórcio Transferência" },
      { value: "20868532", text: "Consórcio Funchal" },
      { value: "PUC", text: "URA PUC" }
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
