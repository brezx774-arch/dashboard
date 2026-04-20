export async function buyPro() {
  const res = await fetch("/api/create-paypal-order", {
    method: "POST",
  });

  const data = await res.json();

  window.location.href =
    "https://www.sandbox.paypal.com/checkoutnow?token=" + data.id;
}
