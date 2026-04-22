// Configuración de EmailJS
// Reemplaza estos valores con los de tu cuenta en https://www.emailjs.com/
const EMAILJS_PUBLIC_KEY = "kSZcewJQOopIOWIvD";
const EMAILJS_SERVICE_ID = "service_zq7bjum";
const EMAILJS_TEMPLATE_ID = "template_xuzqjrs";

// Inicializar EmailJS una vez cargado el script
window.addEventListener("DOMContentLoaded", () => {
  if (typeof emailjs !== "undefined") {
    emailjs.init(EMAILJS_PUBLIC_KEY);
  } else {
    console.warn("Advertencia: El script de EmailJS no se cargó correctamente.");
  }
});

/**
 * Función global para manejar el envío del formulario con EmailJS.
 * Se llama desde el script principal del componente Contact.astro.
 */
window.enviarCorreoEmailJS = async function (formElement) {
  if (typeof emailjs === "undefined") {
    console.error("EmailJS SDK no está disponible.");
    return Promise.reject("EmailJS no cargado");
  }

  try {
    const result = await emailjs.sendForm(
      EMAILJS_SERVICE_ID,
      EMAILJS_TEMPLATE_ID,
      formElement
    );
    return result;
  } catch (error) {
    console.error("Error al enviar el correo vía EmailJS:", error);
    throw error;
  }
};
