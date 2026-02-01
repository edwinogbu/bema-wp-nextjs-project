// lib/api/exchangeRate.js

const API_KEY = "29dfdbc5c4a5895083f18ee9a4eac673";
const BASE_URL = "https://api.exchangerate.host";

/**
 * Fetches the NGN -> USD exchange rate (rate for 1 NGN)
 */
export async function fetchExchangeRate() {
  const url = `${BASE_URL}/convert?access_key=${API_KEY}&from=NGN&to=USD&amount=1`;

  try {
    const res = await fetch(url);
    const data = await res.json();

    if (data && typeof data.result === "number") {
      return data.result; // NGN -> USD rate
    } else {
      console.error("fetchExchangeRate error: Unexpected API response", data);
      return null;
    }
  } catch (err) {
    console.error("fetchExchangeRate error:", err);
    return null;
  }
}

/**
 * Converts any amount between two currencies
 * Default: USD -> NGN
 *
 * @param {number} amount
 * @param {string} from
 * @param {string} to
 */
export async function convertCurrency({
  amount,
  from = "USD",
  to = "NGN",
}) {
  const url = `${BASE_URL}/convert?access_key=${API_KEY}&from=${from}&to=${to}&amount=${amount}`;

  try {
    const res = await fetch(url);
    const data = await res.json();

    if (data && typeof data.result === "number") {
      return {
        from,
        to,
        amount,
        convertedAmount: data.result,
        rate: data.info?.rate ?? null,
      };
    } else {
      console.error("convertCurrency error: Unexpected API response", data);
      return null;
    }
  } catch (err) {
    console.error("convertCurrency error:", err);
    return null;
  }
}
