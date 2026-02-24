<?php
/**
 * Script de Devis - Entreprise SOLA
 * Optimisé pour l'hébergement LWS
 */

// Désactiver l'affichage des erreurs pour ne pas casser le format JSON
error_reporting(0);
ini_set('display_errors', 0);

header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Origin: *");

$to = "devis@entreprisesolacouverture.fr";
$from = "devis@entreprisesolacouverture.fr";

// Récupération des données
$name = isset($_POST['fullName']) ? strip_tags($_POST['fullName']) : 'Inconnu';
$phone = isset($_POST['phone']) ? strip_tags($_POST['phone']) : 'Non fourni';
$email = !empty($_POST['email']) ? strip_tags($_POST['email']) : 'Non fourni';
$desc = isset($_POST['projectDescription']) ? strip_tags($_POST['projectDescription']) : 'Aucune description';

$subject = "🏠 Nouveau Devis : " . $name;
$boundary = md5(time());

// En-têtes optimisés
$headers = "From: Entreprise SOLA <$from>\r\n";
$headers .= "Reply-To: $email\r\n";
$headers .= "MIME-Version: 1.0\r\n";
$headers .= "Content-Type: multipart/mixed; boundary=\"$boundary\"\r\n";

// Corps du message
$message = "--$boundary\r\n";
$message .= "Content-Type: text/html; charset=\"UTF-8\"\r\n";
$message .= "Content-Transfer-Encoding: 8bit\r\n\r\n";

$message .= "
<div style='font-family: Arial, sans-serif; color: #333; max-width: 600px;'>
    <h2 style='color: #0f172a;'>Nouvelle demande de devis</h2>
    <p><strong>Nom :</strong> $name</p>
    <p><strong>Téléphone :</strong> $phone</p>
    <p><strong>Email :</strong> $email</p>
    <div style='background: #f1f5f9; padding: 15px; border-radius: 5px;'>
        <p><strong>Projet :</strong></p>
        <p style='white-space: pre-wrap;'>$desc</p>
    </div>
</div>\r\n";

// Gestion des images
if (!empty($_FILES)) {
    foreach ($_FILES as $file) {
        if ($file['error'] === UPLOAD_ERR_OK) {
            $filename = $file['name'];
            $content = chunk_split(base64_encode(file_get_contents($file['tmp_name'])));
            $type = $file['type'];
            
            $message .= "--$boundary\r\n";
            $message .= "Content-Type: $type; name=\"$filename\"\r\n";
            $message .= "Content-Transfer-Encoding: base64\r\n";
            $message .= "Content-Disposition: attachment; filename=\"$filename\"\r\n\r\n";
            $message .= $content . "\r\n";
        }
    }
}

$message .= "--$boundary--";

// Envoi avec le paramètre -f pour l'authentification (critique sur LWS)
$success = mail($to, $subject, $message, $headers, "-f$from");

if ($success) {
    echo json_encode(["success" => true, "message" => "Devis envoyé avec succès !"]);
} else {
    echo json_encode(["success" => false, "error" => "Le serveur n'a pas pu envoyer l'email. Vérifiez que devis@entreprisesolacouverture.fr est bien configuré."]);
}
?>
