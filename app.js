/* =========================================================
   Go2Rent — Landing
   Terms + Privacy hardcoded in Spanish (from Supabase policies)
   ========================================================= */

const POLICIES = {
  tos: {
    title: "Términos de Servicio",
    lastUpdated: "Última actualización: 1 de junio de 2026",
    sections: [
      {
        title: "1. Introducción",
        body: "Bienvenido a Go2Rent. Estos Términos de Servicio (\"Términos\") regulan tu acceso y uso de la aplicación móvil Go2Rent (\"App\"), operada por Go2Rent (\"nosotros\", \"nos\" o \"la Empresa\"). Al crear una cuenta o usar la App, aceptas quedar vinculado por estos Términos en su totalidad. Si no estás de acuerdo, no debes usar la App.\n\nGo2Rent es una plataforma tecnológica que conecta a anfitriones de propiedades (\"Anfitriones\") con usuarios que buscan alojamiento temporal (\"Huéspedes\"). Actuamos únicamente como intermediario y no somos propietarios, operadores, administradores ni controlamos ninguna de las propiedades publicadas en la plataforma."
      },
      {
        title: "2. Rol de la Plataforma y Limitación de Responsabilidad",
        body: "Go2Rent actúa exclusivamente como un intermediario tecnológico que facilita la conexión entre Anfitriones y Huéspedes. NO somos una agencia inmobiliaria, administradora de propiedades, aseguradora, ni parte de ningún contrato de alquiler.\n\n• No somos propietarios, no controlamos, no inspeccionamos ni verificamos las propiedades publicadas en la plataforma.\n• No garantizamos la exactitud, legalidad, calidad, seguridad o idoneidad de ningún anuncio, fotografía, descripción o información proporcionada por los Anfitriones.\n• No realizamos verificación de identidad (KYC). NO solicitamos documentos oficiales, ni datos biométricos, ni validamos los antecedentes, intenciones o solvencia de ningún usuario (Anfitrión o Huésped). Los usuarios son los únicos responsables de la veracidad de la información que proporcionan.\n• NO procesamos pagos, NO custodiamos fondos y NO procesamos reembolsos. Cualquier transacción monetaria entre Anfitrión y Huésped ocurre fuera de la App, por los medios que las partes acuerden directamente.\n• No somos parte de ningún contrato entre Anfitrión y Huésped. Cualquier acuerdo es exclusivamente entre ellos.\n• No mediamos, arbitramos ni resolvemos disputas económicas entre Anfitriones y Huéspedes, aunque podemos ofrecer moderación a nuestra discreción a través del sistema de reportes.\n• No somos responsables de daños, pérdidas, lesiones, robos, fraudes o cualquier incidente que ocurra antes, durante o después de una estadía.\n\nLos usuarios reconocen y aceptan que usan la plataforma bajo su propio riesgo y que Go2Rent no asume responsabilidad por transacciones, interacciones o resultados derivados del uso de la App."
      },
      {
        title: "3. Cuentas de Usuario",
        body: "• Debes tener al menos 18 años para crear una cuenta.\n• Debes proporcionar información precisa, actual y completa durante el registro.\n• Eres el único responsable de mantener la seguridad de tus credenciales de acceso.\n• No puedes compartir tu cuenta ni permitir que terceros la utilicen.\n• Eres responsable de toda la actividad que ocurra bajo tu cuenta.\n• Nos reservamos el derecho de suspender o cancelar cuentas que violen estos Términos, contengan información falsa o participen en actividades sospechosas.\n• Cada persona solo puede mantener una cuenta activa."
      },
      {
        title: "4. Responsabilidades del Anfitrión",
        body: "Al publicar una propiedad en Go2Rent, los Anfitriones declaran y garantizan que:\n\n• Tienen el derecho legal de alquilar la propiedad (como propietario, inquilino autorizado o agente autorizado).\n• Toda la información del anuncio, incluyendo descripciones, fotografías, precios, comodidades, reglas y disponibilidad, es precisa, veraz y no engañosa.\n• La propiedad cumple con todas las leyes y regulaciones locales, regionales y nacionales aplicables, incluyendo zonificación, salud, seguridad y obligaciones fiscales.\n• Honrarán las reservas confirmadas a menos que la cancelación se realice de acuerdo con la política de cancelación establecida.\n• No realizarán prácticas engañosas, no publicarán anuncios falsos ni tergiversarán ningún aspecto de la propiedad.\n• Son los únicos responsables de establecer precios, condiciones, reglas de la casa y políticas de cancelación.\n• Responderán a las consultas de los Huéspedes de manera oportuna.\n\nGo2Rent NO verifica los anuncios. No somos responsables de información inexacta, engañosa o fraudulenta publicada por los Anfitriones."
      },
      {
        title: "5. Responsabilidades del Huésped",
        body: "Al realizar una reserva en Go2Rent, los Huéspedes aceptan que:\n\n• Usarán la propiedad de manera responsable, de acuerdo con las reglas del Anfitrión y la ley.\n• Tratarán la propiedad con cuidado y serán responsables de cualquier daño causado durante su estadía.\n• No usarán la propiedad para actividades ilegales, fiestas (a menos que esté permitido) u otros fines no comunicados al Anfitrión.\n• Proporcionarán información personal precisa y se comunicarán honestamente con los Anfitriones.\n• Verificarán los detalles de la propiedad antes de confirmar una reserva y realizarán su propia evaluación de idoneidad.\n• Aceptan que las fotografías y descripciones pueden no representar perfectamente la propiedad y que diferencias menores son normales.\n• Reportarán cualquier problema al Anfitrión de inmediato al llegar."
      },
      {
        title: "6. Reservas",
        body: "• Una reserva se confirma cuando el Huésped completa el proceso de reserva y el pago es procesado.\n• Las reservas están sujetas a la disponibilidad, reglas y política de cancelación del Anfitrión.\n• Go2Rent no garantiza que un anuncio esté disponible en el momento de la reserva.\n• Tanto Anfitriones como Huéspedes deben cumplir con los horarios de check-in y check-out acordados.\n• Go2Rent se reserva el derecho de cancelar reservas que violen estos Términos o parezcan fraudulentas.\n• Las modalidades de alquiler son dos: por hora (modo hostal, con tarifas escalonadas según la cantidad de horas) o por noche (una o varias noches), según lo especifique cada anuncio."
      },
      {
        title: "7. Pagos y Tarifas",
        body: "• Actualmente, Go2Rent es totalmente gratuito tanto para Anfitriones como para Huéspedes. La App no cobra comisiones, tarifas de servicio, ni cargos por reserva de ningún tipo.\n• Go2Rent NO procesa pagos entre Anfitriones y Huéspedes. Los pagos por estadías, depósitos o cargos adicionales se acuerdan y ejecutan directamente entre las partes, fuera de la App, por los medios que ellas elijan (efectivo, transferencia bancaria, plataformas de pago externas, etc.).\n• Go2Rent no es responsable de errores, retrasos, fraudes ni pérdidas relacionadas con pagos realizados fuera de la App.\n• Los Anfitriones son los únicos responsables de sus obligaciones fiscales y de emitir cualquier recibo, factura o comprobante a los Huéspedes.\n• A futuro, Go2Rent podrá introducir un modelo de cobro mediante suscripción mensual a Anfitriones u otras tarifas. Cualquier cambio se comunicará con anticipación dentro de la App o por correo electrónico, y los usuarios podrán aceptarlo o dejar de usar la App antes de su entrada en vigor.\n• Aunque la plataforma incluye preparación técnica para suscripciones (planes, periodos de prueba, registros de pago), ninguna de estas funciones genera cobros en este momento."
      },
      {
        title: "8. Cancelaciones y Reembolsos",
        body: "• Las políticas de cancelación se acuerdan directamente entre Anfitrión y Huésped, normalmente reflejadas en el anuncio o comunicadas por mensaje antes de confirmar la reserva.\n• Go2Rent NO procesa reembolsos, ya que NO custodia ni procesa pagos. Cualquier devolución de dinero corresponde exclusivamente al Anfitrión y al Huésped, según el acuerdo entre ellos.\n• Los Huéspedes deben revisar la política de cancelación del Anfitrión antes de confirmar una reserva.\n• En casos de incumplimiento, fraude o disputa, los usuarios pueden reportar el incidente a través del sistema de reportes de la App. Go2Rent podrá tomar medidas de moderación (advertencias, suspensiones, eliminación de cuentas), pero NO mediará la devolución ni la entrega de fondos.\n• Go2Rent no es una aseguradora, no garantiza reembolsos y no asume responsabilidad por pérdidas económicas derivadas de cancelaciones, fraudes o incumplimientos."
      },
      {
        title: "9. Conducta Prohibida",
        body: "Los usuarios tienen estrictamente prohibido:\n\n• Publicar anuncios o información falsa, engañosa o fraudulenta.\n• Subir contenido difamatorio, obsceno, de odio, discriminatorio o ilegal.\n• Intentar estafar, defraudar o engañar a otros usuarios.\n• Realizar transacciones fuera de la plataforma Go2Rent para evitar tarifas.\n• Usar la App para lavado de dinero, actividades ilegales o cualquier propósito ilícito.\n• Acosar, amenazar o abusar de otros usuarios a través de la plataforma.\n• Crear múltiples cuentas para evadir suspensiones o restricciones.\n• Extraer datos de la plataforma mediante scraping, copia o herramientas automatizadas.\n• Interferir con la operación, seguridad o infraestructura de la App.\n• Suplantar la identidad de otras personas o entidades.\n• Publicar anuncios de propiedades sobre las que no tienen derecho legal de alquilar."
      },
      {
        title: "10. Contenido Generado por Usuarios",
        body: "• Los usuarios conservan la propiedad del contenido que suben (fotos, descripciones, reseñas).\n• Al subir contenido, otorgas a Go2Rent una licencia no exclusiva, mundial y libre de regalías para usar, mostrar, reproducir y distribuir ese contenido dentro de la plataforma.\n• Go2Rent NO pre-examina ni verifica el contenido generado por usuarios. No somos responsables de su exactitud, legalidad o adecuación.\n• Nos reservamos el derecho de eliminar contenido que viole estos Términos, las leyes aplicables o los estándares de la comunidad, sin previo aviso.\n• Los usuarios pueden reportar contenido inapropiado a través del sistema de reportes de la App.\n• Las reseñas falsas, fotografías manipuladas o descripciones engañosas pueden resultar en la suspensión de la cuenta."
      },
      {
        title: "11. Descargo sobre Fraude y Estafas",
        body: "Go2Rent toma el fraude en serio, pero no puede garantizar la eliminación de toda actividad fraudulenta en la plataforma.\n\n• Go2Rent NO verifica la identidad, antecedentes o intenciones de los usuarios más allá de la información básica de registro.\n• NO somos responsables de estafas, fraudes, tergiversaciones o conductas engañosas de ningún usuario.\n• Los usuarios son los únicos responsables de ejercer la debida diligencia antes de reservar o publicar una propiedad.\n• Recomendamos a los Huéspedes verificar los anuncios de forma independiente, comunicarse a través de la plataforma y nunca enviar dinero fuera de la App.\n• Recomendamos a los Anfitriones verificar los perfiles de los Huéspedes y comunicar sus reglas con claridad.\n• Si sospechas de fraude, repórtalo inmediatamente a través de la App. Investigaremos y podremos tomar medidas, incluyendo la suspensión de cuentas, pero no podemos garantizar la recuperación de fondos ni la resolución de disputas.\n• Go2Rent no es una aseguradora y no proporciona seguros para propiedades, pertenencias o seguridad personal."
      },
      {
        title: "12. Limitación de Responsabilidad",
        body: "EN LA MÁXIMA MEDIDA PERMITIDA POR LA LEY APLICABLE:\n\n• Go2Rent se proporciona \"TAL CUAL\" y \"SEGÚN DISPONIBILIDAD\" sin garantías de ningún tipo, expresas o implícitas.\n• No garantizamos que la App será ininterrumpida ni libre de errores.\n• No somos responsables de daños indirectos, incidentales, especiales, consecuentes o punitivos.\n• Nuestra responsabilidad total por cualquier reclamación derivada del uso de la App no excederá las tarifas de servicio pagadas por ti a Go2Rent en los 12 meses anteriores a la reclamación.\n• No somos responsables de pérdidas resultantes de: anuncios inexactos, condiciones de la propiedad, lesiones personales, robos, daños a la propiedad, cancelaciones por Anfitriones o Huéspedes, problemas de procesamiento de pagos o cualquier interacción entre usuarios.\n• Los usuarios renuncian a cualquier reclamación contra Go2Rent derivada de las acciones u omisiones de otros usuarios."
      },
      {
        title: "13. Indemnización",
        body: "Aceptas indemnizar, defender y mantener indemne a Go2Rent, sus directivos, directores, empleados y agentes de cualquier reclamación, responsabilidad, daño, pérdida o gasto (incluyendo honorarios legales) derivados de:\n\n• Tu uso de la App.\n• Tu violación de estos Términos.\n• Tu violación de cualquier ley o regulación.\n• Contenido que subas o envíes.\n• Tu interacción con otros usuarios.\n• Cualquier disputa entre tú y otro usuario."
      },
      {
        title: "14. Propiedad Intelectual",
        body: "• El nombre Go2Rent, logotipo, diseño y todas las marcas asociadas son propiedad de Go2Rent.\n• El código fuente, diseño, características y funcionalidad de la App están protegidos por derechos de autor y otras leyes de propiedad intelectual.\n• Los usuarios no pueden copiar, modificar, distribuir, vender ni crear obras derivadas de la App sin autorización escrita.\n• El contenido generado por usuarios sigue siendo propiedad de los respectivos usuarios, sujeto a la licencia otorgada en la Sección 10."
      },
      {
        title: "15. Terminación de Cuenta",
        body: "• Puedes eliminar tu cuenta en cualquier momento desde la configuración de la App.\n• Podemos suspender o cancelar tu cuenta en cualquier momento, con o sin previo aviso, por violaciones de estos Términos o actividad sospechosa.\n• Al terminar tu cuenta, tu derecho a usar la App cesa inmediatamente.\n• Las reservas pendientes pueden cancelarse tras la terminación de la cuenta.\n• Las disposiciones que por su naturaleza deban sobrevivir a la terminación (limitaciones de responsabilidad, indemnización, resolución de disputas) permanecerán vigentes."
      },
      {
        title: "16. Resolución de Disputas",
        body: "• Las disputas entre usuarios (Anfitriones y Huéspedes) son responsabilidad exclusiva de las partes involucradas. Go2Rent no está obligado a mediar ni resolver dichas disputas.\n• Cualquier disputa entre tú y Go2Rent se intentará resolver primero mediante comunicación directa con nuestro equipo de soporte en support.go2rent@gmail.com.\n• Si no se puede alcanzar una resolución, la disputa se someterá a arbitraje vinculante bajo las leyes de la jurisdicción donde opera Go2Rent.\n• Las demandas colectivas y arbitrajes colectivos se renuncian en la medida permitida por la ley.\n• Estos Términos se rigen por las leyes aplicables de la jurisdicción donde Go2Rent está registrado."
      },
      {
        title: "17. Modificaciones de los Términos",
        body: "• Go2Rent se reserva el derecho de modificar estos Términos en cualquier momento.\n• Los cambios materiales se comunicarán a través de la App o por correo electrónico.\n• El uso continuado de la App después de los cambios constituye la aceptación de los Términos actualizados.\n• Si no estás de acuerdo con los cambios, debes dejar de usar la App y eliminar tu cuenta."
      },
      {
        title: "18. Contacto",
        body: "Para preguntas, inquietudes o consultas legales sobre estos Términos de Servicio, contáctanos en support.go2rent@gmail.com."
      }
    ]
  },

  pp: {
    title: "Política de Privacidad",
    lastUpdated: "Última actualización: 1 de junio de 2026",
    sections: [
      {
        title: "1. Introducción",
        body: "Go2Rent (\"nosotros\", \"nos\" o \"la Empresa\") se compromete a proteger la privacidad de nuestros usuarios. Esta Política de Privacidad explica cómo recopilamos, usamos, almacenamos, compartimos y protegemos tu información personal cuando usas la aplicación móvil Go2Rent (\"App\").\n\nAl usar la App, consientes las prácticas descritas en esta Política de Privacidad. Si no estás de acuerdo, por favor no uses la App."
      },
      {
        title: "2. Información que Recopilamos",
        body: "Recopilamos las siguientes categorías de información:\n\n• Información de cuenta: nombre completo, dirección de correo electrónico, número de teléfono, contraseña (almacenada de forma segura y nunca visible para nadie) y foto de perfil.\n• Datos de anuncios (Anfitriones): descripciones de propiedades, direcciones, fotografías, precios, comodidades, reglas y disponibilidad.\n• Datos de reservas: detalles de reservaciones, fechas, modalidad (por hora o por noche) e historial de reservas dentro de la App. NO recopilamos información de pago de reservas, ya que Go2Rent no procesa esos pagos.\n• Comunicaciones: mensajes e imágenes intercambiados entre usuarios a través del sistema de mensajería de la App.\n• Datos de ubicación: solicitamos permiso de ubicación únicamente para centrar el mapa de búsqueda en tu posición actual cuando abres el mapa y otorgas permiso. La ubicación NO se utiliza para mostrar anuncios cercanos ni para filtrar resultados, NO se obtiene cuando la App está cerrada o en segundo plano, y NO se almacena tu historial de ubicaciones en nuestros servidores. Puedes denegar o revocar este permiso en cualquier momento desde la configuración de tu dispositivo; la App seguirá funcionando con normalidad, solo perderás el centrado automático del mapa.\n• Datos de uso: páginas visitadas, funciones utilizadas, consultas de búsqueda e interacciones dentro de la App, recopilados de forma agregada para mejorar el producto.\n• Reportes automáticos de fallos: si la App se cierra inesperadamente, se envía un reporte con la información del error para ayudarnos a diagnosticar y corregir el problema. Estos reportes NO se utilizan para identificarte personalmente ni con fines publicitarios.\n• Información de pago (sólo a futuro): Go2Rent NO cobra actualmente. Si a futuro se activa un modelo de suscripción para Anfitriones, los detalles de pago serán procesados por un proveedor de pagos externo y nunca almacenaremos números completos de tarjetas.\n• Reseñas y calificaciones: contenido que envías en reseñas de anuncios o Anfitriones.\n\nGo2Rent NO realiza verificación de identidad, no solicita documentos oficiales ni datos biométricos. Los usuarios son los únicos responsables de la veracidad de la información que proporcionan."
      },
      {
        title: "3. Cómo Usamos tu Información",
        body: "Usamos la información recopilada para:\n\n• Crear y administrar tu cuenta.\n• Facilitar el contacto entre Anfitriones y Huéspedes para coordinar reservas dentro de la App.\n• Mostrar anuncios y resultados de búsqueda.\n• Centrar el mapa de búsqueda en tu posición cuando otorgas permiso de ubicación.\n• Habilitar la mensajería dentro de la App entre usuarios, incluyendo el envío de imágenes.\n• Enviar confirmaciones de reserva, recordatorios y actualizaciones operativas.\n• Enviar notificaciones (con tu consentimiento) sobre reservas, mensajes y actividad relevante.\n• Diagnosticar y corregir fallos de la App mediante los reportes automáticos cuando la App falla.\n• Mejorar la funcionalidad, rendimiento y experiencia de uso de la App.\n• Detectar, prevenir y abordar fraudes, brechas de seguridad y actividades prohibidas.\n• Hacer cumplir nuestros Términos de Servicio y directrices de la comunidad.\n• Cumplir con obligaciones legales.\n• Generar análisis anónimos y agregados para la mejora del producto.\n\nGo2Rent NO procesa pagos ni emite recibos por reservas. Cualquier transacción monetaria entre Anfitrión y Huésped ocurre fuera de la App."
      },
      {
        title: "4. Compartición de Información",
        body: "Compartimos tu información solo en las siguientes circunstancias:\n\n• Entre Usuarios: los Anfitriones ven nombres, datos de contacto e información de reserva de los Huéspedes con quienes interactúan. Los Huéspedes ven nombres de Anfitriones, detalles de propiedades y calificaciones. Esta compartición es necesaria para coordinar la reserva, dado que el pago y la coordinación ocurren fuera de la App.\n• Proveedores de servicios: utilizamos proveedores externos de confianza para alojar la información de la App, para entregar notificaciones a tu dispositivo y para recibir reportes automáticos cuando la App falla. Estos proveedores acceden a la información solo en la medida necesaria para prestar su servicio y están obligados a protegerla.\n• Equipo de moderación: personal autorizado de Go2Rent puede acceder a datos de contacto y a conversaciones reportadas, exclusivamente para investigar denuncias y aplicar medidas de moderación.\n• Requisitos legales: podemos divulgar información para cumplir con solicitudes de autoridades, órdenes judiciales, citaciones o leyes aplicables.\n• Transferencias comerciales: en caso de fusión, adquisición o venta de activos, los datos de usuarios pueden transferirse a la nueva entidad.\n• Con tu consentimiento: podemos compartir información para fines que autorices explícitamente.\n\nNO vendemos tu información personal a terceros con fines publicitarios o de marketing. Go2Rent NO procesa pagos, por lo que NO compartimos datos con procesadores de pago de reservas."
      },
      {
        title: "5. Cookies y Tecnologías de Seguimiento",
        body: "• La App te mantiene con la sesión iniciada de forma segura para que no tengas que ingresar tu usuario y contraseña cada vez que la abras. Las credenciales que permiten esto se guardan únicamente en tu dispositivo.\n• Cuando la App se cierra inesperadamente, se envía un reporte automático del error a un servicio externo de confianza, solo para ayudarnos a diagnosticar y corregir el problema. Estos reportes NO se utilizan para identificarte personalmente ni con fines publicitarios o de marketing.\n• Puedes gestionar las preferencias de notificaciones y los permisos de ubicación a través de la configuración de tu dispositivo en cualquier momento."
      },
      {
        title: "6. Seguridad de Datos",
        body: "Implementamos medidas de seguridad estándar de la industria para proteger tus datos:\n\n• Las contraseñas se cifran con hash; nunca las almacenamos en texto plano.\n• Los datos en tránsito están protegidos mediante cifrado TLS/SSL.\n• El acceso a la base de datos está controlado mediante políticas de Seguridad a Nivel de Fila (RLS).\n• Los tokens de autenticación se almacenan de forma segura en tu dispositivo.\n• Utilizamos proveedores de infraestructura seguros y de buena reputación (Supabase, Firebase).\n\nSin embargo, ningún sistema es 100% seguro. No podemos garantizar la seguridad absoluta de tus datos. Los usuarios son responsables de mantener sus credenciales seguras y reportar accesos no autorizados de inmediato."
      },
      {
        title: "7. Retención de Datos",
        body: "• Retenemos tus datos personales mientras tu cuenta esté activa o según sea necesario para proporcionar servicios.\n• Después de la eliminación de la cuenta, podemos retener ciertos datos durante un período razonable para cumplir con obligaciones legales, resolver disputas o hacer cumplir acuerdos.\n• Los registros de reservas y datos de transacciones pueden retenerse con fines fiscales y legales según lo requiera la ley.\n• Los datos anónimos y agregados pueden retenerse indefinidamente para análisis.\n• Puedes solicitar la eliminación de datos en cualquier momento (ver Sección 8)."
      },
      {
        title: "8. Tus Derechos",
        body: "Dependiendo de tu jurisdicción, puedes tener derecho a:\n\n• Acceso: Solicitar una copia de los datos personales que tenemos sobre ti.\n• Corrección: Solicitar la corrección de datos inexactos o incompletos.\n• Eliminación: Solicitar la eliminación de tus datos personales (\"derecho al olvido\").\n• Portabilidad: Solicitar tus datos en un formato portátil y legible por máquina.\n• Restricción: Solicitar la restricción del procesamiento de tus datos.\n• Oposición: Oponerte a ciertos tipos de procesamiento de datos.\n• Retirar consentimiento: Retirar el consentimiento previamente otorgado para el procesamiento de datos.\n\nPara ejercer cualquiera de estos derechos, contáctanos en support.go2rent@gmail.com. Responderemos en un plazo de 30 días.\n\nTambién puedes eliminar tu cuenta directamente desde la configuración de la App, lo que iniciará el proceso de eliminación de datos."
      },
      {
        title: "9. Privacidad de Menores",
        body: "Go2Rent no está destinado para uso de personas menores de 18 años. No recopilamos intencionalmente información personal de menores. Si nos enteramos de que un menor nos ha proporcionado datos personales, tomaremos medidas para eliminar esa información de inmediato. Si crees que un menor está usando la App, contáctanos en support.go2rent@gmail.com."
      },
      {
        title: "10. Transferencias Internacionales de Datos",
        body: "Tus datos pueden almacenarse y procesarse en servidores ubicados fuera de tu país de residencia. Al usar la App, consientes la transferencia de tus datos a países que pueden tener leyes de protección de datos diferentes. Nos aseguramos de que existan salvaguardas adecuadas para proteger tus datos de acuerdo con esta Política de Privacidad."
      },
      {
        title: "11. Servicios de Terceros",
        body: "La App se apoya en proveedores externos de confianza para:\n\n• Alojar la información de la App (cuentas, anuncios, mensajes, fotos).\n• Entregar notificaciones a tu dispositivo.\n• Recibir reportes automáticos cuando la App falla, para diagnóstico técnico.\n• Permitirte iniciar sesión con tu cuenta de Google.\n\nGo2Rent NO integra procesadores de pago en este momento, dado que la App no cobra y no procesa pagos de reservas.\n\nCada uno de estos proveedores externos tiene su propia política de privacidad y aplica sus propias medidas de protección. Te animamos a revisar las políticas de los servicios que utilizas. Go2Rent no es responsable de las prácticas de privacidad de proveedores externos."
      },
      {
        title: "12. Cambios en esta Política",
        body: "• Podemos actualizar esta Política de Privacidad periódicamente para reflejar cambios en nuestras prácticas o requisitos legales.\n• Los cambios materiales se comunicarán mediante notificaciones en la App o por correo electrónico.\n• El uso continuado de la App después de los cambios constituye la aceptación de la Política de Privacidad actualizada.\n• La fecha de \"Última actualización\" en la parte superior de esta política indica la revisión más reciente."
      },
      {
        title: "13. Contáctanos",
        body: "Para preguntas, inquietudes o solicitudes de datos relacionadas con la privacidad, contáctanos en support.go2rent@gmail.com."
      }
    ]
  }
};

/* =================== RENDER LEGAL =================== */
function renderLegal(key, targetId) {
  const target = document.getElementById(targetId);
  if (!target) return;
  const data = POLICIES[key];
  const frag = document.createDocumentFragment();
  data.sections.forEach((s, i) => {
    const det = document.createElement("details");
    if (i === 0) det.open = true;
    const sum = document.createElement("summary");
    sum.textContent = s.title;
    const body = document.createElement("div");
    body.className = "legal-content";
    body.textContent = s.body;
    det.append(sum, body);
    frag.append(det);
  });
  target.append(frag);
}
renderLegal("tos", "tos-body");
renderLegal("pp",  "pp-body");

/* =================== LEGAL TABS =================== */
const tabs = document.querySelectorAll(".legal-tab");
const panels = {
  tos: document.getElementById("tab-tos"),
  pp:  document.getElementById("tab-pp"),
};
tabs.forEach(tab => {
  tab.addEventListener("click", () => {
    const key = tab.dataset.tab;
    tabs.forEach(t => {
      const on = t === tab;
      t.classList.toggle("active", on);
      t.setAttribute("aria-selected", on ? "true" : "false");
    });
    Object.entries(panels).forEach(([k, panel]) => {
      const on = k === key;
      panel.classList.toggle("active", on);
      panel.hidden = !on;
    });
  });
});

/* =================== MOBILE NAV =================== */
const toggle = document.querySelector(".nav-toggle");
const menu = document.getElementById("mobile-menu");
if (toggle && menu) {
  toggle.addEventListener("click", () => {
    const open = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!open));
    menu.hidden = open;
  });
  menu.querySelectorAll("a").forEach(a => {
    a.addEventListener("click", () => {
      toggle.setAttribute("aria-expanded", "false");
      menu.hidden = true;
    });
  });
}

/* =================== REVEAL ON SCROLL =================== */
const revealTargets = document.querySelectorAll(
  ".section-head, .feat, .cap-card, .ben, .steps li, .faq details, .legal-panel"
);
revealTargets.forEach(el => el.classList.add("reveal"));

if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in");
        io.unobserve(entry.target);
      }
    });
  }, { rootMargin: "0px 0px -10% 0px", threshold: 0.05 });
  revealTargets.forEach(el => io.observe(el));
} else {
  revealTargets.forEach(el => el.classList.add("in"));
}

/* =================== NAV ELEVATION =================== */
const nav = document.getElementById("nav");
let lastY = 0;
window.addEventListener("scroll", () => {
  const y = window.scrollY;
  nav.style.boxShadow = y > 8
    ? "0 4px 20px rgba(45,24,16,0.08)"
    : "none";
  lastY = y;
}, { passive: true });
