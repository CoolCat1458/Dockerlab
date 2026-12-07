document.addEventListener("DOMContentLoaded", () => {
    const list = document.getElementById("items-list");

    fetch("/api/items")
        .then(response => {
            if (!response.ok) throw new Error("Ошибка сети");
            return response.json();
        })
        .then(items => {
            list.innerHTML = ""; // Очищаем текст "Загрузка..."
            if (items.length === 0) {
                list.innerHTML = "<li>Список пуст</li>";
                return;
            }
            items.forEach(item => {
                const li = document.createElement("li");
                li.textContent = `ID: ${item.id} — ${item.name}`;
                list.appendChild(li);
            });
        })
        .catch(err => {
            list.innerHTML = `<li style="color:red;">Ошибка: ${err.message}</li>`;
        });
});