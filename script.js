// Página de formulário
if (document.getElementById("form-signo")) {
    document.getElementById("form-signo").addEventListener("submit", function (e) {
        e.preventDefault();
        let data = document.getElementById("dataNascimento").value;
        localStorage.setItem("dataNascimento", data); // Armazena para usar na outra página
        window.location.href = "resultado.html";
    });
}

// Página de resultado
if (document.getElementById("resultado-container")) {
    let dataNascimento = localStorage.getItem("dataNascimento");
    if (dataNascimento) {
        let mesDia = dataNascimento.slice(5); // Pega MM-DD
        fetch("signos.xml")
            .then(response => response.text())
            .then(xmlText => {
                let parser = new DOMParser();
                let xml = parser.parseFromString(xmlText, "application/xml");
                let signos = xml.getElementsByTagName("signo");

                for (let signo of signos) {
                    let inicio = signo.getElementsByTagName("inicio")[0].textContent;
                    let fim = signo.getElementsByTagName("fim")[0].textContent;

                    if ((mesDia >= inicio && mesDia <= fim) ||
                        (inicio > fim && (mesDia >= inicio || mesDia <= fim))) {
                        
                        document.getElementById("nome-signo").textContent = signo.getElementsByTagName("nome")[0].textContent;
                        document.getElementById("descricao-signo").textContent = signo.getElementsByTagName("descricao")[0].textContent;
                        break;
                    }
                }
            });
    }
}