const BASE_URL = "http://wp-headless-test.local/wp-json/custom/v1";

export async function submitName(name) {
  const res = await fetch(`${BASE_URL}/submit-name`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name }),
  });

  if (!res.ok) {
    throw new Error("Failed to submit name");
  }

  return res.json();
}

export async function getReversedName() {
  const res = await fetch(`${BASE_URL}/get-name`);

  if (!res.ok) {
    throw new Error("Failed to fetch reversed name");
  }

  return res.json();
}

