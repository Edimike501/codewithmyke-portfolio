const INDEXNOW_KEY = "947976cc9b451ae024e6422d97d172bf";
const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  "https://osinachi-michael.techclimesolutions.com"
).replace(/\/+$/, "");

const { host } = new URL(SITE_URL);
const keyLocation = `${SITE_URL}/${INDEXNOW_KEY}.txt`;
const extraUrls = process.argv.slice(2);
const urlList = extraUrls.length > 0 ? extraUrls : [`${SITE_URL}/`];

async function main() {
  // 1. Verify the key file is live on the deployed site before pinging IndexNow
  const keyCheck = await fetch(keyLocation);
  const keyBody = (await keyCheck.text()).trim();

  if (!keyCheck.ok || keyBody !== INDEXNOW_KEY) {
    console.error(
      `IndexNow key verification failed at ${keyLocation} (HTTP ${keyCheck.status}).\n` +
        `Make sure you have pushed and deployed public/${INDEXNOW_KEY}.txt first.`
    );
    process.exit(1);
  }

  // 2. Submit URLs to IndexNow (shared across Bing, Yandex, Seznam, Naver, etc.)
  const payload = {
    host,
    key: INDEXNOW_KEY,
    keyLocation,
    urlList
  };

  const response = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify(payload)
  });

  if (response.status === 200 || response.status === 202) {
    console.log(
      `IndexNow submission succeeded (HTTP ${response.status}) for:\n` +
        urlList.map((u) => `  - ${u}`).join("\n")
    );
    return;
  }

  const errorText = await response.text().catch(() => "");
  console.error(
    `IndexNow submission failed (HTTP ${response.status}): ${errorText}`
  );
  process.exit(1);
}

main().catch((err) => {
  console.error("IndexNow submission error:", err);
  process.exit(1);
});
