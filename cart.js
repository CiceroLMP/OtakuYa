const amountValue = document.querySelector(".amountValue");
    const decreaseBtn = document.getElementById("decrease");
    const increaseBtn = document.getElementById("increase");
    const priceElement = document.querySelector(".price");
    const summaryTotal = document.querySelector("#summary .summaryLine span");

    let quantity = parseInt(amountValue.textContent);
    const unitPrice = 35.99;

    function updatePrice() {
        const total = unitPrice * quantity;
        const formatted = total.toFixed(2).replace('.', ',');
        
        // Atualiza preço do produto
        priceElement.innerHTML = `Preço: <br> R$${formatted}`;
        
        // Atualiza valor total no resumo
        summaryTotal.textContent = `R$${formatted}`;
    }

    decreaseBtn.addEventListener("click", () => {
        if (quantity > 1) {
            quantity--;
            amountValue.textContent = quantity;
            updatePrice();
        }
    });

    increaseBtn.addEventListener("click", () => {
        quantity++;
        amountValue.textContent = quantity;
        updatePrice();
    });

    // Teclas < e >
    document.addEventListener("keydown", (event) => {
        if (event.key === "<" || event.key === ",") {
            if (quantity > 1) {
                quantity--;
                amountValue.textContent = quantity;
                updatePrice();
            }
        }
        if (event.key === ">" || event.key === ".") {
            quantity++;
            amountValue.textContent = quantity;
            updatePrice();
        }
    });

    // Inicializa com o valor correto
    updatePrice();