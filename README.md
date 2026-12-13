# Brick Store

Brick Store es un proyecto académico de e-commerce
dedicado a la venta de sets LEGO y coleccionables,
desarrollado con React y Firebase.

## Demo en producción

La aplicación se encuentra desplegada en Vercel
y conectada a Firebase.

[Acceder a Brick Store](https://brick-store-eight.vercel.app)

## Tecnologías utilizadas

- React 19
- JavaScript
- Vite
- React Router DOM
- Context API
- Firebase Authentication
- Cloud Firestore
- LocalStorage
- CSS
- Git y GitHub
- Vercel

## Funcionalidades

### Catálogo de productos

- Catálogo de 15 productos almacenados en Cloud Firestore.
- Navegación entre cinco categorías.
- Filtrado de productos mediante query y where.
- Consulta individual de productos mediante doc y getDoc.
- Visualización de precios, imágenes, descripciones y stock.
- Indicadores de carga y manejo de errores.

### Carrito de compras

- Estado global mediante Context API.
- Selector de cantidades.
- Control de stock acumulado.
- Eliminación individual de productos.
- Vaciado del carrito.
- Cálculo automático de subtotales y totales.
- Persistencia mediante LocalStorage.

### Autenticación

- Registro mediante correo electrónico y contraseña.
- Inicio y cierre de sesión con Firebase Authentication.
- Estado global mediante AuthContext.
- Persistencia de sesión mediante onAuthStateChanged.
- Visualización del usuario autenticado en el Navbar.
- Validación de credenciales y manejo de errores.

### Checkout y órdenes

- Checkout protegido para usuarios autenticados.
- Conservación del carrito durante la autenticación.
- Formulario de datos de entrega.
- Validación de campos obligatorios.
- Verificación de precios y stock antes de comprar.
- Generación de órdenes mediante addDoc.
- Fecha de creación mediante serverTimestamp.
- Confirmación de compra con identificador de Firebase.
- Vaciado del carrito únicamente después de una compra exitosa.
- Conservación del carrito ante errores.

### Diseño

- Diseño responsive.
- Identidad visual propia.
- Layout compartido.
- Navegación mediante React Router.
- Página de error 404.

## Instalación

Clonar el repositorio:

```bash
git clone https://github.com/brunoagratti-afk/brick-store.git
```

Ingresar a la carpeta del proyecto:

```bash
cd brick-store
```

Instalar las dependencias:

```bash
npm install
```

## Variables de entorno

Crear un archivo .env en la raíz del proyecto,
utilizando .env.example como referencia.

Las variables necesarias son:

```env
VITE_FIREBASE_API_KEY=
VITE_FIREBASE_AUTH_DOMAIN=
VITE_FIREBASE_PROJECT_ID=
VITE_FIREBASE_STORAGE_BUCKET=
VITE_FIREBASE_MESSAGING_SENDER_ID=
VITE_FIREBASE_APP_ID=
```

El archivo .env no se incluye en el repositorio.

## Ejecución

Iniciar el servidor de desarrollo:

```bash
npm run dev
```

Generar la compilación de producción:

```bash
npm run build
```

Verificar la calidad del código:

```bash
npm run lint
```

## Base de datos

La aplicación utiliza Cloud Firestore como sistema
de almacenamiento persistente.

### Colección products

Contiene los productos disponibles en el catálogo.
El ID de cada documento corresponde al número
de set LEGO.

Ejemplo de documento con ID 75375:

```json
{
  "name": "Millennium Falcon",
  "category": "star-wars",
  "price": 5990,
  "stock": 8,
  "img": "/images/75375.jpg",
  "description": "Modelo LEGO de colección."
}
```

### Colección orders

Almacena las órdenes generadas por los usuarios
autenticados al finalizar una compra.

Ejemplo de estructura:

```json
{
  "userId": "firebase-user-id",
  "userEmail": "cliente@example.com",
  "buyer": {
    "firstName": "Juan",
    "lastName": "Perez",
    "email": "cliente@example.com",
    "phone": "099123456",
    "address": "Direccion de ejemplo",
    "city": "Montevideo",
    "notes": ""
  },
  "items": [
    {
      "id": "75375",
      "name": "Millennium Falcon",
      "price": 5990,
      "quantity": 2,
      "subtotal": 11980
    }
  ],
  "total": 11980,
  "currency": "UYU",
  "status": "pending",
  "createdAt": "Firestore Timestamp"
}
```

El campo createdAt se genera mediante serverTimestamp()
y se almacena como Timestamp de Firestore.

## Seguridad

Las reglas de seguridad de Firestore permiten:

- Lectura pública del catálogo.
- Creación de órdenes por usuarios autenticados.
- Lectura de órdenes exclusivamente por sus propietarios.

Los clientes no pueden modificar ni eliminar productos,
ni modificar o eliminar las órdenes registradas.

## Alcance del proyecto

Brick Store es una aplicación académica.

Las órdenes se almacenan en Firebase, pero no se
procesan pagos reales ni se realizan envíos.

El stock se verifica antes de registrar una orden,
pero no se descuenta automáticamente del inventario.

Los precios se expresan en pesos uruguayos.

## Autor

Bruno Agratti

Proyecto académico - Curso de React - Coderhouse.