
async function submit(ev: React.FormEvent) {
  ev.preventDefault();

  const e = validate(f);
  setErr(e);

  if (Object.keys(e).length) return;

  setState("sending");

  try {
    const r = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json"
      },
      body: JSON.stringify({
        access_key: "af70b610-21fa-40d7-80e0-dbe0a4efed10",
        subject: "New Website Enquiry - S. K. Neharkar Co.",
        from_name: "S. K. Neharkar Website",
        name: f.name,
        email: f.email,
        phone: f.phone,
        service: f.service,
        message: f.message,
        botcheck: Boolean(f.website)
      })
    });

    const payload = await r.json().catch(() => null);

    if (!r.ok || !payload?.success) {
      throw new Error(
        payload?.body?.message ||
        payload?.message ||
        "Unable to send enquiry."
      );
    }

    setState("done");
    setF(empty);

  } catch (error) {
    setFailureMessage(
      error instanceof Error
        ? error.message
        : "We could not send your enquiry. Please call or use WhatsApp instead."
    );
    setState("fail");
  }
}


