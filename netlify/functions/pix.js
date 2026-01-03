export async function handler() {
  const r = await fetch("https://api.mercadopago.com/v1/payments", {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${process.env.MP_TOKEN}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      transaction_amount: 4.50,
      description: "Adicionar saldo",
      payment_method_id: "pix",
      payer: {
        email: "cliente@site.com"
      }
    })
  });

  const d = await r.json();

  if (!d.point_of_interaction) {
    return { statusCode: 500, body: JSON.stringify(d) };
  }

  return {
    statusCode: 200,
    body: JSON.stringify({
      copia: d.point_of_interaction.transaction_data.qr_code,
      qr: d.point_of_interaction.transaction_data.qr_code_base64,
      id: d.id
    })
  };
}
