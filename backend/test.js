const axios = require("axios");

async function testHoldings() {
  try {
    const res = await axios.get("http://localhost:3002/holdings/myHoldings", {
      withCredentials: true,
      headers: {
        Cookie: "token=<तुम्हारा JWT token>"
      }
    });
    console.log("API Response:", res.data);
  } catch (err) {
    console.error("Error:", err.message);
  }
}

testHoldings();
