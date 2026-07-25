const d1 = document.querySelector(".d1");
const d2 = document.querySelector(".d2");
const d3 = document.querySelector(".d3");
const d4 = document.querySelector(".d4");
const form = document.getElementById("pym");



 

    form.addEventListener("submit", function(e){
        e.preventDefault();


    if(d1.value.length < 16) {
         alert("Card Number muss 16 Zahlen sein! ");
         return;
     }
    if(d1.value.length > 16) {
         alert("Card Number muss nicht mehr als 16 Zahlen sein! ");
         return;
     }
     if(isNaN(d1.value)) {
         alert("Card Number muss (Number) sein! ");
         return;
     }



     if(d2.value.length < 2) {
         alert("Bitte Schreiben Sie ihre Name! ");
         return;
     }
     if(d2.value.length > 40) {
         alert("Bitte Schreiben Sie rechtig ihre Name! ");
         return;
     }

     if(d4.value.length < 3) {
         alert("CVV muss (3 Number) sein! ");
         return;
     }
     if(d4.value.length > 3) {
         alert("Cvv muss nicht mehr als (3 Number) sein! ");
         return;
     }
     if(isNaN(d4.value)) {
         alert("Cvv muss (Number) sein! ");
         return;
     }




     alert(
"Vielen Dank für Ihren Besuch auf meiner Webseite – Sharif Rafiee\n" +
"Da dieses Projekt ohne Serveranbindung erstellt wurde, ist die Funktionalität bewusst auf den Frontend‑Bereich begrenzt.\n" +
"Meine Backend‑Kenntnisse habe ich in diesem Projekt nicht integriert, obwohl ich über entsprechende Fähigkeiten verfüge.\n" +
"Beste Grüße\n" +
"Sharif Rafiee"
);

});




