// Configuración del sitio. NO poner credenciales aquí (el sitio es público).
// Las URLs de Google Forms no son secretas, pero solo reciben respuestas.
window.INBIOTECH_CONFIG = {
  // Cambiar a true SOLO cuando DIGEMID entregue la autorización sanitaria (BPA) y cada producto tenga
  // registro sanitario vigente: muestra las secciones "Catálogo" y "Cotiza" (marcadas con data-operativa)
  // y retira el aviso de proceso de autorización (marcado con data-pendiente). Ver docs/web-formularios-y-publicacion.md
  OPERATIVA: false,
  VERSION_CONSENTIMIENTO: "consentimiento-v2026-12-09b",
  // Formulario de contacto -> hoja "Leads" del CRM (ver docs/web-formularios-y-publicacion.md)
  // Formato: https://docs.google.com/forms/d/e/<ID_DEL_FORMULARIO>/formResponse
  CONTACTO_URL: "",
  CONTACTO_CAMPOS: {            // pregunta del formulario de Google -> "entry.NNNNNNNN"
    nombre: "", cargo: "", establecimiento: "", tipo: "", whatsapp: "", correo: "", mensaje: "",
    consentimientoWhatsapp: "", consentimientoCorreo: "", textoConsentimiento: "",
    pieza: "", canal: ""
  },
  // Libro de reclamaciones virtual -> hoja "Reclamaciones"
  RECLAMOS_URL: "",
  RECLAMOS_CAMPOS: {
    nombre: "", tipoDoc: "", numDoc: "", domicilio: "", menor: "", telefono: "", correo: "",
    tipo: "", bien: "", monto: "", detalle: "", pedido: "", fecha: ""
  }
};
