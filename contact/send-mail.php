<?php
if ($_SERVER["REQUEST_METHOD"] == "POST") {

    // Your receiving email
    $to = "majidkhan9695@gmail.com";

    // Get form data safely
    $name    = htmlspecialchars(strip_tags($_POST["name"]));
    $email   = htmlspecialchars(strip_tags($_POST["email"]));
    $message = htmlspecialchars(strip_tags($_POST["message"]));

    // Email subject
    $subject = "New Contact Form Message from $name";

    // Email body
    $body = "You have received a new message from your website contact form.\n\n";
    $body .= "Name: $name\n";
    $body .= "Email: $email\n\n";
    $body .= "Message:\n$message\n";

    // Headers
    $headers = "From: $name <$email>\r\n";
    $headers .= "Reply-To: $email\r\n";
    $headers .= "Content-Type: text/plain; charset=UTF-8";

    // Send email
    if (mail($to, $subject, $body, $headers)) {
        echo "<script>alert('Message sent successfully!'); window.history.back();</script>";
    } else {
        echo "<script>alert('Message sending failed. Please try again.'); window.history.back();</script>";
    }
} else {
    echo "Invalid request.";
}
?>
