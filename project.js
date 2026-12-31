// 1. OBJECT YA BEI ZA NGUO (Inalingana na 'value' za <select> kwenye contact.html)
const beiZaNguo = {
  tshirt: 20000,
  jeans: 35000,
  gauni: 45000,
  kitenge: 30000
};

// 2. KUSHIKA VIPENGELE VYA FOMU (DOM Selectors)
const fomuYaOda = document.querySelector('form');

if (fomuYaOda) {
  const chaguaBidhaa = document.getElementById('bidhaa');
  const idadiInput = document.getElementById('idadi');
  const jumlaText = document.getElementById('jumla-malipo');

  // 3. FUNCTION YA KUPIGA HESABU LIVE
  function pigaHesabuLive() {
    const ainaYaNguo = chaguaBidhaa.value;
    const idadi = Number(idadiInput.value) || 1;
    const beiMoja = beiZaNguo[ainaYaNguo] || 0;
    const jumla = beiMoja * idadi;

    jumlaText.textContent = "Jumla ya Malipo: TZS " + jumla.toLocaleString();
    return jumla;
  }

  // Sikiliza mabadiliko mteja akichagua nguo au akibadilisha idadi
  chaguaBidhaa.addEventListener('change', pigaHesabuLive);
  idadiInput.addEventListener('input', pigaHesabuLive);

  // 4. FUNCTION YA KUTUMA ODA KWENDA WHATSAPP YAKO
  fomuYaOda.addEventListener('submit', function(event) {
    event.preventDefault(); // Inazuia ukurasa usi-reload

    const jina = document.getElementById('jina').value;
    const simu = document.getElementById('simu').value;
    const jinaLaBidhaa = chaguaBidhaa.options[chaguaBidhaa.selectedIndex].text;
    const idadi = idadiInput.value;
    const tarehe = document.getElementById('tarehe').value;
    const muda = document.getElementById('muda').value;
    const maelezo = document.getElementById('maelezo').value || "Hakuna";
    const jumla = pigaHesabuLive();

    // Andaa ujumbe wa WhatsApp
    const ujumbe = `Habari Bongo Classic Wear!\n` +
                   `*Oda Mpya Kutoka Kwenye Website:*\n` +
                   `• *Jina:* ${jina}\n` +
                   `• *Simu:* ${simu}\n` +
                   `• *Bidhaa:* ${jinaLaBidhaa}\n` +
                   `• *Idadi:* ${idadi}\n` +
                   `• *Jumla ya Malipo:* TZS ${jumla.toLocaleString()}\n` +
                   `• *Tarehe na Muda:* ${tarehe} saa ${muda}\n` +
                   `• *Maelezo:* ${maelezo}`;

    // Fungua WhatsApp ikiwa na oda kamili kwenda namba yako dukani
    const nambaYaDuka = "255755510584";
       window.open(`https://wa.me/${nambaYaDuka}?text=${ujumbe}`, '_blank');
  });
}
