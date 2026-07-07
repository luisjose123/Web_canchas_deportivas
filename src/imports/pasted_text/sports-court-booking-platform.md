Quiero que generes un prototipo completamente funcional de una plataforma web para reserva de canchas deportivas.

IMPORTANTE:

- No debe tener errores de interacción.
- Todos los inputs deben funcionar correctamente.
- Los campos de texto NO deben perder el foco al escribir.
- Debe permitir escribir normalmente sin que solo deje ingresar una letra.
- No reinicies el estado de los formularios en cada render.
- No utilices keys dinámicas en los inputs.
- Mantén el estado mediante useState correctamente.
- Evita renderizados innecesarios.
- No recargues la página al enviar formularios.
- Usa preventDefault() cuando corresponda.
- El código debe ser limpio, modular y reutilizable.
- Todos los botones deben funcionar.
- Todas las páginas deben navegar correctamente.
- El proyecto debe estar libre de errores de compilación.
- El diseño debe ser responsive.
- No utilices datos incompletos ni componentes rotos.

========================

GENERAL

Crear una plataforma moderna para reserva de canchas deportivas similar a una aplicación profesional.

Diseño moderno.

Colores:

- Blanco
- Verde
- Gris claro

Estilo limpio.

Tarjetas con sombras.

Animaciones suaves.

Iconos.

Responsive.

========================

MONEDA

Toda la aplicación debe utilizar moneda peruana.

Mostrar:

S/ 45.00

S/ 60.00

S/ 90.00

Nunca usar dólares.

La moneda será PEN (Soles Peruanos).

========================

RF01
Registro y autenticación

Crear:

Login

Registro

Campos:

Nombre

Correo

Teléfono

Contraseña

Confirmar contraseña

Validaciones:

Correo obligatorio.

Correo único.

Contraseña mínima 8 caracteres.

Mostrar errores debajo de cada campo.

Botón Ingresar.

Botón Registrarse.

Roles:

Cliente

Administrador.

========================

RF02
Catálogo de canchas

Mostrar todas las canchas disponibles.

Cada tarjeta debe incluir:

Galería de imágenes

Nombre

Descripción

Tipo de cancha

Dimensiones

Techada o abierta

Ubicación

Dirección

Precio en Soles

Precio regular

Precio festivo

Botón Ver disponibilidad

Botón Reservar

========================

RF03
Consulta por fecha

Agregar un calendario.

El usuario selecciona una fecha.

Mostrar horarios.

Ejemplo:

08:00 Disponible

09:00 Ocupado

10:00 Disponible

11:00 Mantenimiento

Usar colores:

Verde

Rojo

Amarillo

========================

RF04
Disponibilidad en tiempo real

Simular actualización automática.

Cuando un usuario selecciona un horario:

Cambiar estado a

Pre-reservado

Iniciar contador de 5 minutos.

Si termina el tiempo:

Liberar automáticamente.

No permitir doble reserva.

========================

RF05
Motor de búsqueda

Agregar barra de búsqueda.

Agregar filtros:

Disciplina

Precio mínimo

Precio máximo

Tipo de superficie

Disponibilidad

Distrito

Ubicación

Botón Limpiar filtros.

========================

RF06
Reservas

Flujo:

Elegir cancha.

Elegir fecha.

Elegir horario.

Elegir método de pago.

Métodos:

Pago online

Pago en establecimiento

Generar automáticamente:

RES-000001

Estado:

Pendiente

o

Confirmada

Actualizar disponibilidad inmediatamente.

========================

RF07
Cancelaciones

Permitir cancelar reservas.

Validación:

Solo si faltan más de 24 horas.

Al cancelar:

Cambiar estado a Cancelada.

Liberar horario.

Mostrar notificación.

========================

RF08
Dashboard del cliente

Mostrar:

Reservas próximas

Historial

Cada reserva debe mostrar:

Estado

Fecha

Hora

Cancha

Monto

Botones:

Ver detalles

Cancelar

Descargar comprobante

Repetir reserva

========================

RF09
Panel Administrador

CRUD completo.

Crear cancha.

Editar cancha.

Eliminar lógicamente.

Subir imágenes.

Modificar precios.

Modificar horarios.

Bloquear cancha.

Desbloquear cancha.

Activar o desactivar.

========================

RF10
Notificaciones

Implementar Toasts.

Verde:

Operación exitosa.

Rojo:

Error.

Amarillo:

Advertencia.

Azul:

Información.

Las notificaciones deben desaparecer automáticamente.

========================

PÁGINAS

- Inicio
- Login
- Registro
- Catálogo
- Detalle de cancha
- Disponibilidad
- Reserva
- Confirmación
- Dashboard Cliente
- Historial
- Perfil
- Panel Administrador
- Gestión de Canchas
- Gestión de Reservas
- Configuración

========================

DATOS

Crear al menos 8 canchas de ejemplo.

Con imágenes.

Direcciones en Lima.

Ejemplo:

San Miguel

Los Olivos

San Martín de Porres

Miraflores

Surco

Precios entre:

S/40 y S/150.

========================

CALIDAD DEL CÓDIGO

El código debe ser profesional.

Componentes reutilizables.

Sin errores.

Sin warnings.

Sin estados que reinicien inputs.

Sin pérdida de foco.

Sin renderizados infinitos.

Sin variables innecesarias.

Sin código duplicado.

Sin errores de navegación.

Todos los formularios completamente funcionales.

Todos los botones funcionando.

Toda la aplicación debe comportarse como un prototipo profesional listo para una demostración.