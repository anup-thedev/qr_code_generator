let qr;

function generateQRCode() {
  const container = document.getElementById("qr-code");
  const input = document.getElementById("qr-input").value.trim();

  if (!input) {
    alert("Please enter some text or URL.");
    return;
  }

  container.innerHTML = ""; // Clear previous QR

  qr = new QRCode(container, {
    text: input,
    width: 200,
    height: 200,
    correctLevel: QRCode.CorrectLevel.H,
  });
}

function downloadQRCode() {
  const canvas = document.querySelector("#qr-code canvas");
  if (!canvas) {
    alert("Generate a QR code first.");
    return;
  }

  const imgData = canvas.toDataURL("image/png");
  const link = document.createElement("a");
  link.href = imgData;
  link.download = "qr-code.png";
  link.click();
}
