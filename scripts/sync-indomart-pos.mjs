import fs from "node:fs";
import path from "node:path";

const API_BASE =
  process.env.NEXT_PUBLIC_API_URL || "https://terastech-api.vercel.app";
const TARGET_SLUG = "indomart-point-pos";

function resolveHtmlPath() {
  const cliArg = process.argv[2];
  if (cliArg && fs.existsSync(cliArg)) {
    return path.resolve(cliArg);
  }
  const home = process.env.USERPROFILE || process.env.HOME || "";
  const candidates = [
    path.join(home, "Downloads", "indomart_point_pos_final_2.html"),
    path.join(home, "Downloads", "indomart_point_pos_final.html"),
  ];
  for (const candidate of candidates) {
    if (fs.existsSync(candidate)) {
      return candidate;
    }
  }
  throw new Error(
    `File HTML sumber tidak ditemukan. Dicari di: ${candidates.join(", ")}`
  );
}

async function main() {
  const htmlPath = resolveHtmlPath();
  const exactHtml = fs.readFileSync(htmlPath, "utf8");
  console.log("Source file:", htmlPath);
  console.log("Source chars:", exactHtml.length);

  const getRes = await fetch(`${API_BASE}/api/sites/${TARGET_SLUG}`);
  if (!getRes.ok) {
    throw new Error(`GET /api/sites/${TARGET_SLUG} gagal (HTTP ${getRes.status})`);
  }
  const row = await getRes.json();
  if (!row?.data?.landingPage) {
    throw new Error(`Record ${TARGET_SLUG} tidak memiliki data.landingPage`);
  }

  const nowIso = new Date().toISOString();
  const nextData = {
    ...row.data,
    updatedAt: nowIso,
    landingPage: {
      ...row.data.landingPage,
      customHtml: exactHtml,
      customAppUpdatedAt: nowIso,
    },
  };

  const postRes = await fetch(`${API_BASE}/api/sites`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      slug: row.slug,
      brandName: row.brand_name,
      businessFlowType: row.business_flow_type || "catalog_cart",
      data: nextData,
      status: row.status || "draft",
    }),
  });
  if (!postRes.ok) {
    const errText = await postRes.text();
    throw new Error(`POST /api/sites gagal (HTTP ${postRes.status}): ${errText}`);
  }

  const verifyRes = await fetch(`${API_BASE}/api/sites/${TARGET_SLUG}`);
  const verified = await verifyRes.json();
  const savedHtml = verified?.data?.landingPage?.customHtml || "";

  console.log("Saved DB chars:", savedHtml.length);
  console.log("Exact byte-for-byte match:", savedHtml === exactHtml);
  console.log("DB updated_at:", verified.updated_at);

  if (savedHtml !== exactHtml) {
    throw new Error("Verifikasi gagal: customHtml di DB tidak identik dengan file sumber.");
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
