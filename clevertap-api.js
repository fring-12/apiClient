var request = require("request");

var headers = {
  "X-CleverTap-Account-Id": "445-WWZ-596Z", // 🔑 Replace with your actual Account ID
  "X-CleverTap-Passcode": "AAO-QKD-UXUL", // 🔑 Replace with your actual Passcode
  "Content-Type": "application/json; charset=utf-8",
};

var dataString = '{"identities":["82da4a6ea4b34a7f90bda0bd9477ff65", "kamrul@wearenext.io"]}';

var options = {
  url: "https://in1.api.clevertap.com/1/demerge/profiles.json",
  method: "POST",
  headers: headers,
  body: dataString,
};

console.log("🚀 Making CleverTap API call...");
console.log("URL:", options.url);
console.log("Headers:", headers);
console.log("Data:", dataString);
console.log("---");

function callback(error, response, body) {
  console.log("📊 Response received:");

  if (error) {
    console.error("❌ Error occurred:", error);
    return;
  }

  console.log("Status Code:", response.statusCode);
  console.log("Status Message:", response.statusMessage);
  console.log("Response Body:", body);

  if (response.statusCode === 200) {
    console.log("✅ Success! API call completed successfully.");
  } else {
    console.log("⚠️  API call returned non-200 status code.");

    // Common CleverTap error codes
    if (response.statusCode === 401) {
      console.log("💡 401 Unauthorized - Check your Account ID and Passcode");
    } else if (response.statusCode === 400) {
      console.log("💡 400 Bad Request - Check your request data format");
    } else if (response.statusCode === 429) {
      console.log(
        "💡 429 Rate Limited - Too many requests, wait before retrying"
      );
    }
  }
}

// Check if credentials are still placeholders
if (
  headers["X-CleverTap-Account-Id"] === "ACCOUNT_ID" ||
  headers["X-CleverTap-Passcode"] === "PASSCODE"
) {
  console.log("⚠️  WARNING: You need to replace the placeholder credentials!");
  console.log("   Update the ACCOUNT_ID and PASSCODE in the headers section.");
  console.log("   Current values are still placeholders.");
  console.log("");
}

request(options, callback);
