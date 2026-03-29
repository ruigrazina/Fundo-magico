document.addEventListener("DOMContentLoaded", function () {
  

  function setLoading(isLoading) {
    const buttonSpan = document.querySelector(".btn-magic span");

    if (isLoading) {
      buttonSpan.innerHTML = "Gerando Background ...";
    } else {
      buttonSpan.innerHTML = "Gerar Background Mágico";
    }
  }

  function applyGeneratedPreview(html, css) {
    const preview = document.getElementById("preview-section");

    // Exibir o card de preview
    preview.style.display = "block";
    // Interpreta a string como markup e renderiza o fundo dentro do card.
    preview.innerHTML = html;

    // Estilos da geração anterior ficam em um <style id="dynamic-style">; removemos para não empilhar CSS.
    const previousStyle = document.getElementById("dynamic-style");
    if (previousStyle) previousStyle.remove();

    if (css) {
      // Novo bloco de estilo no <head>: aplica o CSS na página inteira (incluindo o preview).
      const styleElement = document.createElement("style");
      styleElement.id = "dynamic-style"; // mesmo id para localizar e remover na próxima vez
      styleElement.textContent = css;
      document.head.appendChild(styleElement);
    }
  }

  //  No JavaScript, usar o evento de submit do formulário para evitar o recarregamento da página.
  const form = document.querySelector(".form-group");
  const textarea = document.getElementById("description");

  form.addEventListener("submit", async function (event) {
    event.preventDefault();

    // Obter o valor inserido pelo usuário no campo de texto.
    const description = textarea.value.trim();

    if (!description) {
      return;
    }

    // Exibir a informação de carregamento enquanto a requisição está a ser processada.
    setLoading(true);

    // Fazer uma requisição HTTP (POST) para a API do n8n, enviando o texto do formulário no corpo da requisição em formato JSON.
    const htmlCode = document.getElementById("html-code");
    const cssCode = document.getElementById("css-code");
    const preview = document.getElementById("preview-section");
    try {
      const response = await fetch(
        "https://ruigr.app.n8n.cloud/webhook/d2de2aef-77ab-4c3b-ad94-83811d9c846c",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ description }),
        },
      );

      // 5. Receber a resposta da API do n8n (esperando um JSON com o código HTML/CSS do background).
      const data = await response.json();

      console.log(data);

      const htmlCode = document.getElementById("html-code");
      const cssCode = document.getElementById("css-code");

      htmlCode.textContent = data.html || "";
      cssCode.textContent = data.css || "";

      applyGeneratedPreview(data.html, data.css);
    } catch (error) {
  console.log("Erro ao gerar o fundo:", error);

  htmlCode.textContent = "Não consegui gerar o HTML. Tente novamente.";
  cssCode.textContent = "Não consegui gerar o CSS. Tente novamente.";
  preview.innerHTML = "";
}finally {
      setLoading(false);
    }
  });
});
