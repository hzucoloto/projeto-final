// ============================================================
// script.js — Projeto final (site da empresa de bananas)
// Padrão de toda funcionalidade: evento → lógica → mudança no DOM
// ============================================================

// Pega o formulário. Na index.html ele não existe, então vem null.
const form = document.querySelector("#form-orcamento");

// Só roda nas páginas que têm o formulário (evita erro no Console da index)
if (form) {
  // --- Elementos que vamos usar ---
  const campoNome = document.querySelector("#nome");
  const campoEmail = document.querySelector("#email");
  const campoMensagem = document.querySelector("#mensagem");
  const msgSucesso = document.querySelector("#msg-sucesso");

  // ==========================================================
  // FUNCIONALIDADE 3: contador de caracteres no <textarea>
  // ==========================================================
  const LIMITE = 500;
  campoMensagem.maxLength = LIMITE; // o campo não aceita mais que 500

  // Cria o texto do contador e coloca logo depois da mensagem de erro
  const contador = document.createElement("small");
  contador.className = "form-text d-block";
  campoMensagem.parentElement.appendChild(contador);

  // Atualiza o texto do contador
  function atualizarContador() {
    const usados = campoMensagem.value.length;
    contador.textContent = `${usados}/${LIMITE} caracteres`;
  }

  atualizarContador(); // mostra "0/500" assim que a página abre
  campoMensagem.addEventListener("input", atualizarContador); // a cada tecla

  // ==========================================================
  // FUNCIONALIDADE 1: validação
  // ==========================================================

  // Marca ou desmarca o campo como inválido (visual pronto do Bootstrap)
  function marcarCampo(campo, valido) {
    if (valido) {
      campo.classList.remove("is-invalid");
    } else {
      campo.classList.add("is-invalid");
    }
  }

  // Confere os 3 campos obrigatórios e devolve true se estiver tudo certo
  function validarFormulario() {
    // trim() tira os espaços: "   " vira "" e conta como vazio
    const nomeOk = campoNome.value.trim() !== "";
    const mensagemOk = campoMensagem.value.trim() !== "";
    // checkValidity() usa a regra do type="email" (ex.: recusa texto sem @)
    const emailOk = campoEmail.value.trim() !== "" && campoEmail.checkValidity();

    marcarCampo(campoNome, nomeOk);
    marcarCampo(campoEmail, emailOk);
    marcarCampo(campoMensagem, mensagemOk);

    return nomeOk && emailOk && mensagemOk;
  }

  // Quando o usuário corrige um campo, o erro some na hora
  [campoNome, campoEmail, campoMensagem].forEach((campo) => {
    campo.addEventListener("input", () => {
      if (campo.classList.contains("is-invalid")) {
        validarFormulario();
      }
    });
  });

  // ==========================================================
  // FUNCIONALIDADE 2: envio com agradecimento pelo nome
  // ==========================================================
  form.addEventListener("submit", (e) => {
    e.preventDefault(); // o site não tem servidor: quem cuida do envio é o JS

    msgSucesso.textContent = ""; // apaga um agradecimento antigo
    msgSucesso.className = "";

    // 1) confere os campos; se houver erro, para aqui
    if (!validarFormulario()) {
      form.querySelector(".is-invalid").focus(); // leva o cursor ao 1º erro
      return;
    }

    // 2) tudo certo: agradece pelo nome
    const nome = campoNome.value.trim();
    msgSucesso.className = "alert alert-success";
    // textContent (e não innerHTML): o que a pessoa digitou vira só texto
    msgSucesso.textContent = `Obrigado, ${nome}! Seu pedido de orçamento foi enviado. Retornaremos em breve.`;

    // 3) limpa o formulário e zera o contador
    form.reset();
    atualizarContador();
  });
}