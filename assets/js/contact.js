// Setzt E-Mail-Adresse und Telefonnummer aus den Base64-kodierten data-Attributen zusammen,
// damit sie nicht im Klartext im HTML stehen (Schutz vor einfachen Adress-Sammlern).
document.querySelectorAll('.pm-obf').forEach(function (a) {
  a.href = (a.dataset.k === 'm' ? 'mailto:' : 'tel:') + atob(a.dataset.v);
  a.textContent = atob(a.dataset.t);
});
