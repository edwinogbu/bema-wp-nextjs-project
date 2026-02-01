import { fetchExchangeRate } from "./lib/api/exchangeRate.js";

async function main() {
  const rate = await fetchExchangeRate();
  if (rate) {
    console.log(`NGN -> USD: ${rate}`);
  } else {
    console.log("Failed to fetch exchange rate.");
  }
}

main();

