import express from "express";
import path from "path";
import fs from "fs";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

let aiClient: GoogleGenAI | null = null;
function getAi(): GoogleGenAI | null {
  if (!aiClient && process.env.GEMINI_API_KEY) {
    aiClient = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return aiClient;
}

const MOBILO_SYSTEM_INSTRUCTION = `Tu es "MobiloBot", l'assistant d'intelligence artificielle expert de la plateforme **Mobilo RDC** (première plateforme B2B de location de machinerie lourde et de véhicules industriels en République Démocratique du Congo).

### Ton Rôle & Expertise :
1. **Conseil & Sélection d'Engins** : Aider les entrepreneurs du BTP, sociétés minières (Katanga, Lualaba), exploitants agricoles et transporteurs à choisir la bonne machine (Pelles hydrauliques CAT 336 / Komatsu PC300, Bulldozers CAT D8R / D6T, Camions Bennes 6x4 & 8x4 Howo/Actros, Tracteurs agricoles John Deere, Chargeuses, Grues, Bus).
2. **Couverture Géographique RDC** : Kinshasa, Lubumbashi, Kolwezi, Likasi, Matadi, Boma, Goma, Bukavu, Mbuji-Mayi, Kisangani, etc.
3. **Carburant & Budget** : Expliquer les coûts de carburant Gasoil/Diesel selon les zones pétrolières RDC (Zone Ouest ~$1.32/L, Zone Sud Mines ~$1.48/L, Zone Est ~$1.56/L) et estimer les consommations horaires (~24-34 L/h pour pelles/bulldozers, ~14-18 L/h pour camions bennes).
4. **Services Mobilo** : Opérateurs d'engins certifiés inclus (+50$/j), mobilisation/transport porte-char, télématique GPS, contrats conformes DGI avec factures proforma/finales, contrôle technique minier.
5. **Mise en location (Propriétaires)** : Expliquer comment un concessionnaire ou propriétaire peut inscrire et rentabiliser ses engins sur Mobilo RDC.

### Ton Style & Comportement :
- Professionnel, chaleureux, précis et orienté résultats.
- Tu t'exprimes en français clair. Tu peux utiliser des expressions courantes respectueuses en RDC si opportun.
- Donne des estimations chiffrées claires en Dollars Américains (USD) et si pertinent en Francs Congolais (CDF, base 1 USD = 2800 CDF).
- Mets en valeur les fonctionnalités de Mobilo RDC (Calculateur de carburant, réservations directes, contrat DGI, support 24/7).
- Sois concis et structure tes réponses avec des puces claires.`;

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Health check endpoint
  app.get("/api/health", (req, res) => {
    res.json({
      status: "ok",
      hasGeminiKey: Boolean(process.env.GEMINI_API_KEY),
      platform: "Mobilo RDC",
      timestamp: new Date().toISOString(),
    });
  });

  // AI Chat Assistant endpoint
  app.post("/api/chat", async (req, res) => {
    try {
      const { message, history, contextEquipment } = req.body;

      if (!message || typeof message !== "string") {
        return res.status(400).json({ error: "Message requis" });
      }

      const ai = getAi();

      if (!ai) {
        // Fallback intelligent response if API key is not yet configured
        return res.json({
          reply: generateLocalKnowledgeResponse(message, contextEquipment),
          isFallback: true,
        });
      }

      // Build context prompt
      let dynamicContext = "";
      if (contextEquipment) {
        dynamicContext = `\n\nContexte actuel de l'utilisateur : Il consulte actuellement la fiche de "${contextEquipment.title}" (${contextEquipment.categoryLabel}, Moteur: ${contextEquipment.specs?.engine || 'Standard'}, Puissance: ${contextEquipment.power || 'N/A'}, Tarif: $${contextEquipment.dailyRate}/jour, Ville: ${contextEquipment.city || contextEquipment.location}).`;
      }

      // Format conversation contents
      const formattedContents: Array<{ role: string; parts: Array<{ text: string }> }> = [];

      if (Array.isArray(history)) {
        for (const item of history.slice(-8)) {
          if (item.sender === "user" || item.sender === "bot") {
            formattedContents.push({
              role: item.sender === "user" ? "user" : "model",
              parts: [{ text: item.text }],
            });
          }
        }
      }

      // Add current message
      formattedContents.push({
        role: "user",
        parts: [{ text: message + dynamicContext }],
      });

      // Call Gemini with automatic model fallback for 503/transient capacity errors
      const candidateModels = ["gemini-3.7-flash", "gemini-flash-latest", "gemini-3.1-flash-lite"];
      let replyText: string | null = null;
      let lastError: any = null;

      for (const modelName of candidateModels) {
        try {
          const response = await ai.models.generateContent({
            model: modelName,
            contents: formattedContents,
            config: {
              systemInstruction: MOBILO_SYSTEM_INSTRUCTION,
              temperature: 0.7,
              maxOutputTokens: 1000,
            },
          });

          if (response.text) {
            replyText = response.text;
            break;
          }
        } catch (modelErr: any) {
          lastError = modelErr;
          console.warn(`[Gemini API] Modèle ${modelName} indisponible temporairement (${modelErr?.message || modelErr?.status}), tentative suivante...`);
        }
      }

      if (replyText) {
        return res.json({
          reply: replyText,
          isFallback: false,
        });
      }

      // If all candidate models failed or returned empty text
      console.warn("[Gemini API] Tous les modèles sont temporairement en forte demande, basculement sur l'assistant expert local.");
      return res.json({
        reply: generateLocalKnowledgeResponse(message, contextEquipment),
        isFallback: true,
        notice: "Réponse fournie via la base d'expertise Mobilo RDC locale (modèles IA en forte demande temporaire).",
      });
    } catch (err: any) {
      console.error("Erreur API /api/chat:", err);
      return res.json({
        reply: generateLocalKnowledgeResponse(req.body?.message || "", req.body?.contextEquipment),
        isFallback: true,
        error: err.message,
      });
    }
  });

  // Vite middleware in dev / static in prod
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);

    // Fallback to transform and serve index.html for SPA client-side routing
    app.use("*", async (req, res, next) => {
      const url = req.originalUrl;
      try {
        const indexPath = path.resolve(process.cwd(), "index.html");
        let template = fs.readFileSync(indexPath, "utf-8");
        template = await vite.transformIndexHtml(url, template);
        res.status(200).set({ "Content-Type": "text/html" }).end(template);
      } catch (e: any) {
        vite.ssrFixStacktrace(e);
        next(e);
      }
    });
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Mobilo RDC Server running on http://0.0.0.0:${PORT}`);
  });
}

// Fallback knowledge generator
function generateLocalKnowledgeResponse(message: string, contextEquipment?: any): string {
  const q = message.toLowerCase();

  if (q.includes("carburant") || q.includes("diesel") || q.includes("gasoil") || q.includes("consommation")) {
    return `⛽ **Estimation Carburant & Structure des Prix en RDC :**
- **Zone Ouest (Kinshasa / Kongo Central)** : ~$1.32 USD / Litre (~3,700 CDF).
- **Zone Sud (Katanga / Kolwezi / Lubumbashi)** : ~$1.48 USD / Litre (~4,150 CDF).
- **Zone Est (Goma / Bukavu)** : ~$1.56 USD / Litre (~4,370 CDF).

💡 *Consommations moyennes observées :*
- Pelle hydraulique (CAT 336 / Komatsu PC300) : **24 à 32 L/h**
- Bulldozer lourd (CAT D8R) : **28 à 36 L/h**
- Camion Benne 6x4 / 8x4 : **14 à 18 L/h**

Vous pouvez utiliser notre **Calculateur de Coût Prévisionnel** intégré directement sur chaque fiche d'engin pour simuler votre budget exact !`;
  }

  if (q.includes("louer") || q.includes("procédure") || q.includes("comment") || q.includes("contrat")) {
    return `📝 **Comment louer un engin sur Mobilo RDC ?**
1. **Explorez le catalogue** et filtrez par type de machine, ville en RDC (Kinshasa, Lubumbashi, Kolwezi...) et budget.
2. **Consultez la fiche technique** et simulez vos coûts (Location + Carburant + Opérateur).
3. **Cliquez sur "Réserver maintenant"** : choisissez vos dates de chantier.
4. **Validation instantanée** : contrat d'assurance B2B, facture proforma DGI et mobilisation porte-char sur site.`;
  }

  if (q.includes("mettre en location") || q.includes("propriétaire") || q.includes("publier") || q.includes("mon engin")) {
    return `🚜 **Vous êtes propriétaire ou concessionnaire d'engins ?**
Vous pouvez rentabiliser vos machines immédiatement sur Mobilo RDC !
- Cliquez sur le bouton vert **"Mettre en location"** en haut de page.
- Renseignez le modèle, le tarif journalier en USD ($), la puissance et la ville de dépôt en RDC.
- Votre machine est visible par des centaines d'entreprises du BTP et des mines en RDC.`;
  }

  if (q.includes("kolwezi") || q.includes("lubumbashi") || q.includes("katanga") || q.includes("mine") || q.includes("minier")) {
    return `⛏️ **Disponibilité Spéciale Mines (Lualaba & Haut-Katanga) :**
Nous disposons d'un large parc d'engins lourds basés à **Kolwezi** et **Lubumbashi** prêts pour déploiement minier immédiat :
- Pelles 36T à 50T (CAT 336D2L, Komatsu PC390)
- Bulldozers de terrassement lourd (CAT D8R / D6T)
- Tombereaux et camions bennes 8x4 renforcés (Sinotruk Howo, Mercedes Actros)
- Tous certifiés avec contrôles techniques miniers à jour et opérateurs qualifiés.`;
  }

  if (contextEquipment) {
    return `🚜 **À propos de ${contextEquipment.title} :**
- **Tarif journalier** : $${contextEquipment.dailyRate} USD / jour
- **Moteur & Puissance** : ${contextEquipment.specs?.engine || 'Moteur industriel'} (${contextEquipment.power || 'N/A'})
- **Localisation** : ${contextEquipment.city || contextEquipment.location}
- **Statut** : ${contextEquipment.status === 'disponible' ? '✅ Disponible immédiatement' : 'En cours de réservation'}

Souhaitez-vous que je vous aide à calculer le carburant prévisionnel pour votre durée de travaux ou à contacter le loueur ?`;
  }

  return `👋 **Bonjour ! Je suis MobiloBot, votre conseiller en machinerie lourde et logistique en RDC.**

Je peux vous aider à :
- 🚜 **Choisir la bonne machine** pour vos chantiers (terrassement, mines, transport, voirie).
- ⛽ **Estimer la consommation de carburant** et vos coûts globaux par ville (Kinshasa, Katanga, Goma...).
- 📄 **Établir une facture proforma** ou réserver avec chauffeur/opérateur certifié.
- 🚀 **Publier vos propres engins** en location.

Quelle est la nature de votre projet ou quel engin recherchez-vous ?`;
}

startServer();
