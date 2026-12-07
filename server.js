
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { Resend } from "resend"; // Importe la classe Resend

dotenv.config();

const app = express();

app.use(cors({
    origin: "http://localhost:5173"
}));

app.use(express.json());

// Initialise Resend avec la clé API stockée dans le fichier .env
const resend = new Resend(process.env.RESEND_API_KEY);

app.post("/send-email", async (req, res) => {
    try {
        // Récupère les différents éléments contenus dans le corps de la requête envoyée par React
        const { email, subject, message } = req.body;

        // Vérifie si les informations sont remplies.
        // Si un champ est manquant, renvoie une erreur avec le statut HTTP 400.
        if (!email || !subject || !message) {
            return res.status(400).json({
                error: "Tous les champs sont obligatoires"
            });
        }

        // Attend la réponse de Resend avant de poursuivre l'exécution
        const { data, error } = await resend.emails.send({
            from: "Mon Projet <onboarding@resend.dev>",
            to: ["destinataire@example.com"],
            replyTo: email,
            subject: subject,
            text: message
        });

        // Vérifie si Resend a rencontré une erreur lors de l'envoi
        if (error) {
            return res.status(400).json({ error });
        }

        // Si l'envoi réussit, renvoie une réponse positive au frontend
        res.json({
            success: true,
            data
        });

    // Capture les erreurs inattendues survenues pendant l'exécution
    } catch (error) {
        res.status(500).json({
            error: "Erreur lors de l'envoi"
        });
    }
});

// Démarre le serveur sur le port 3000
app.listen(3000, () => {
    console.log("Serveur lancé sur http://localhost:3000");
});
