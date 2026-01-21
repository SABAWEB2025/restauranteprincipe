function orderWhatsApp(dish, price) {
    let phone = "602197859"; // 📌 Reemplaza con el número del restaurante
    let message = `Hola, quiero ordenar ${dish} por $${price}.`;
    let url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
    
    window.open(url, '_blank'); // Abre WhatsApp en una nueva pestaña
}
