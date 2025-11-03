# 📱 Mobile Shop - Aplicación de E-commerce

Aplicación web SPA (Single Page Application) para la compra de dispositivos móviles, desarrollada con React y Vite.

## 🚀 Características

- **Listado de Productos (PLP)**: Vista principal con grid responsive que muestra hasta 4 productos por fila
- **Búsqueda en Tiempo Real**: Filtrado instantáneo por marca y modelo
- **Detalles del Producto (PDP)**: Vista detallada con especificaciones completas
- **Selección de Opciones**: Elección de almacenamiento y color
- **Carrito Persistente**: Contador del carrito que persiste entre sesiones
- **Responsive Design**: Adaptado para móviles, tablets y desktop
- **Breadcrumbs**: Navegación clara entre vistas

## 🛠️ Tecnologías

- **React 18** - Biblioteca de UI
- **React Router DOM** - Enrutamiento SPA
- **Vite** - Build tool y dev server
- **Vitest** - Framework de testing
- **Testing Library** - Testing de componentes React
- **CSS Modules** - Estilos con scope local
- **ESLint** - Linting de código

## 📋 Requisitos Previos

- Node.js 16 o superior
- npm o yarn

## 🔧 Instalación

```bash
# Clonar el repositorio
git clone [URL_DEL_REPOSITORIO]
cd mobile-shop

# Instalar dependencias
npm install
```

## 🎯 Scripts Disponibles

### START - Modo Desarrollo

```bash
npm start
```

Inicia el servidor de desarrollo en `http://localhost:5173`

### BUILD - Compilación para Producción

```bash
npm run build
```

Genera los archivos optimizados en la carpeta `dist/`

### PREVIEW - Vista Previa de Producción

```bash
npm run preview
```

Sirve la build de producción localmente

### TEST - Lanzamiento de Tests

```bash
# Ejecutar todos los tests
npm test

# Tests en modo watch
npm test -- --watch

# Tests con cobertura
npm run test:coverage

# Tests con interfaz
npm run test:ui
```

### LINT - Comprobación de Código

```bash
# Revisar código
npm run lint

# Corregir automáticamente
npm run lint:fix
```

## 📁 Estructura del Proyecto

```
mobile-shop/
├── src/
│   ├── api/                    # Servicios de API
│   │   └── products.js
│   ├── components/             # Componentes reutilizables
│   │   ├── Header/
│   │   ├── Search/
│   │   ├── ProductItem/
│   │   ├── ProductImage/
│   │   ├── ProductDescription/
│   │   └── ProductActions/
│   ├── pages/                  # Vistas principales
│   │   ├── ProductListPage/
│   │   └── ProductDetailPage/
│   ├── hooks/                  # Custom hooks
│   │   ├── useCart.js
│   │   └── useProducts.js
│   ├── context/                # Context API
│   │   └── CartContext.jsx
│   ├── utils/                  # Utilidades
│   │   └── storage.js
│   ├── test/                   # Configuración de tests
│   │   └── setup.js
│   ├── App.jsx
│   ├── App.css
│   └── main.jsx
├── public/
├── .eslintrc.cjs
├── vite.config.js
├── package.json
└── README.md
```

## 🎨 Componentes Principales

### Header

- Logo clickeable que redirige a la página principal
- Breadcrumbs de navegación
- Contador del carrito persistente

### Search

- Input de búsqueda en tiempo real
- Filtrado por marca y modelo
- Botón de limpiar búsqueda

### ProductItem (Lista)

- Card con imagen del producto
- Información básica (marca, modelo, precio)
- Click para navegar a detalles

### ProductImage

- Imagen grande del producto
- Sticky en desktop para mejor UX

### ProductDescription

- Información detallada del producto
- Especificaciones técnicas completas

### ProductActions

- Selectores de almacenamiento
- Selector de colores visual
- Botón para añadir al carrito
- Mensajes de éxito/error

## 🔌 API

La aplicación consume la API de Inditex:

- Base URL: `https://itx-frontend-test.onrender.com/api`
- Endpoints:
  - `GET /product` - Listado de productos
  - `GET /product/:id` - Detalle de producto
  - `POST /cart` - Añadir al carrito

## 💾 Persistencia

El contador del carrito se guarda en `localStorage` para mantener el estado entre sesiones.

## 📱 Responsive

- **Desktop**: 4 productos por fila
- **Tablet**: 3 productos por fila
- **Mobile landscape**: 2 productos por fila
- **Mobile portrait**: 1 producto por fila

## 🧪 Testing

Los tests incluyen:

- Tests unitarios de componentes
- Tests de hooks personalizados
- Tests de contexto
- Tests de utilidades

## 🚀 Despliegue

```bash
# Build de producción
npm run build

# Los archivos estarán en /dist
# Servir con cualquier servidor estático
```

## 📝 Notas de Implementación

- **SPA**: Todo el enrutamiento se maneja en el cliente
- **Sin TypeScript**: Implementado en JavaScript vanilla como requerido
- **CSS Modules**: Estilos con scope local para evitar conflictos
- **Context API**: Gestión de estado global simple y efectiva
- **Custom Hooks**: Lógica reutilizable y separada de la UI
- **Lazy Loading**: Imágenes optimizadas con loading="lazy"

## 👥 Autor

[Tu Nombre]

## 📄 Licencia

Este proyecto es una prueba técnica para fines educativos.
