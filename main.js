let name = prompt("Ismingizni kiriting:");
if (name) {
  let char = prompt("Endi biror harf kiriting:");

  if (char && char.length === 1) {
    // Kichik harflarda solishtiramiz
    name = name.toLowerCase();
    char = char.toLowerCase();

    if (name.includes(char)) {
      alert("Bu harf ismda bor.");
    } else {
      alert("Bu harf ismda yo'q.");
    }
  } else {
    alert("Faqat bitta harf kiriting!");
  }
} else {
  alert("Ism kiritilmadi.");
}