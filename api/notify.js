// api/notify.js — Free Vercel Serverless Function for FCM Web Push
// Deploy this inside a folder named `api/notify.js` on Vercel (no credit card required).

import admin from "firebase-admin";

// Initialize Firebase Admin once using an environment variable in Vercel:
// FIREBASE_SERVICE_ACCOUNT = paste the full JSON from Firebase Console -> Project Settings -> Service accounts -> Generate new private key
if (!admin.apps.length) {
  const serviceAccount = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT);
  admin.initializeApp({
    credential: admin.credential.cert(serviceAccount),
  });
}

const APP_BASE_URL = "https://pranaykaveti29-blip.github.io/canteen-order-app";
const NOTIFICATION_ICON = `${APP_BASE_URL}/logo.png`;

export default async function handler(req, res) {
  // Allow CORS from your GitHub Pages site
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const { token, title, body } = req.body || {};
    if (!token) {
      return res.status(400).json({ error: "Missing FCM token" });
    }

    await admin.messaging().send({
      token,
      notification: {
        title: title || "Campus Cafeteria",
        body: body || "Your order status has been updated!",
      },
      webpush: {
        notification: {
          icon: NOTIFICATION_ICON,
          badge: NOTIFICATION_ICON,
          vibrate: [200, 100, 200],
          tag: "canteen-order-status",
          renotify: true,
        },
        fcmOptions: {
          link: `${APP_BASE_URL}/`,
        },
      },
    });

    return res.status(200).json({ success: true });
  } catch (err) {
    console.error("FCM send error:", err);
    return res.status(500).json({ error: err.message });
  }
}