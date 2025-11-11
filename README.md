# 🖼️ Picsum Gallery

Una aplicación móvil moderna y responsive para explorar, buscar y gestionar una galería de imágenes. Construida con **Expo**, **React Native** y **TypeScript**, permitiendo disfrutar de una experiencia fluida tanto en dispositivos iOS, Android como en web.

## 📋 Tabla de Contenidos

- [Características](#características)
- [Tecnologías](#tecnologías)
- [Estructura del Proyecto](#estructura-del-proyecto)
- [Instalación](#instalación)
- [Uso](#uso)
- [Configuración](#configuración)
- [Componentes Principales](#componentes-principales)
- [Servicios](#servicios)
- [Contextos](#contextos)
- [Scripts Disponibles](#scripts-disponibles)

## ✨ Características

- **Exploración de Galería**: Navega por una extensa colección de imágenes del servicio Picsum Photos
- **Sistema de Favoritos**: Marca tus imágenes favoritas y accede a ellas fácilmente
- **Carga Infinita**: La galería carga más imágenes a medida que desplazas hacia abajo
- **Modo Oscuro/Claro**: Soporte completo para ambos modos de tema (aclaración, no se encuentra disponible pero puede implementarse debido al buen orden de desarollo de manera fácil.)
- **Persistencia de Datos**: Los favoritos se guardan automáticamente en el dispositivo
- **Caché de Imágenes**: Optimización de rendimiento con caché inteligente
- **Diseño Responsivo**: Interfaz adaptada para todos los tamaños de pantalla

## 🛠️ Tecnologías

### Framework y Runtime
- **React 19.1.0** - Librería de UI
- **React Native 0.81.5** - Framework para aplicaciones móviles multiplataforma
- **Expo 54.0.23** - Plataforma de desarrollo para React Native
- **TypeScript 5.9.2** - Lenguaje tipado basado en JavaScript

### Navegación y Routing
- **Expo Router 6.0.14** - Enrutamiento basado en archivos
- **React Navigation 7.1.8** - Gestor de navegación
- **Bottom Tabs** - Navegación por pestañas inferiores

### Almacenamiento y Estado
- **AsyncStorage 2.2.0** - Almacenamiento persistente local
- **Context API** - Gesión de estado global

### UI y Componentes
- **Expo Vector Icons 15.0.3** - Íconos vectoriales
- **Expo Image 3.0.10** - Componente optimizado para imágenes
- **React Native Reanimated 4.1.1** - Animaciones de alto rendimiento

### Desarrollo
- **ESLint 9.25.0** - Linter de JavaScript
- **Expo Lint** - Linter especializado para proyectos Expo

## 📁 Estructura del Proyecto

```
picsum-gallery/
├── app/                           # Directorio principal de la aplicación
│   ├── _layout.tsx               # Layout raíz con proveedores
│   └── (tabs)/                   # Grupo de rutas con navegación de pestañas
│       ├── _layout.tsx           # Layout de pestañas
│       ├── index.tsx             # Pantalla de inicio (galería)
│       ├── favorites.tsx         # Pantalla de favoritos
│       └── search.tsx            # Pantalla de búsqueda
├── components/                    # Componentes reutilizables
│   ├── listItem/
│   │   ├── EmptyImageState.tsx   # Estado vacío para galería
│   │   ├── EmptyImageStateFav.tsx# Estado vacío para favoritos
│   │   └── ListItemImage.tsx     # Componente de item de imagen
│   └── navigation/
│       └── Header.tsx             # Componente de encabezado
├── context/                       # Contextos de React
│   ├── AppContext.tsx            # Contexto global de la aplicación
│   └── ThemeContext.tsx          # Contexto de temas (claro/oscuro)
├── services/                      # Servicios de API y lógica
│   └── ApiService.ts             # Servicio de API Picsum
├── managers/                      # Gestores de datos
│   └── StoreManager.ts           # Gestor de almacenamiento local
├── providers/                     # Proveedores de contexto
│   └── SafeAreaProvider.tsx      # Proveedor de área segura
├── constants/                     # Constantes y configuración
│   ├── Colors.ts                 # Esquema de colores
│   └── Config.ts                 # Configuración de la app
├── types/                         # Definiciones de tipos TypeScript
│   └── Images.ts                 # Tipos para imágenes
├── assets/                        # Recursos estáticos
│   └── images/                    # Iconos, imágenes y splash
├── app.json                       # Configuración de Expo
├── package.json                   # Dependencias del proyecto
├── tsconfig.json                  # Configuración de TypeScript
└── eslint.config.js              # Configuración de ESLint
```

## 🚀 Instalación

### Requisitos Previos
- **Node.js** (versión 18 o superior)
- **npm** o **yarn**
- **Expo CLI** (opcional, se instala automáticamente)

### Pasos de Instalación

1. **Clonar el repositorio**
   ```bash
   git clone https://github.com/tu-usuario/picsum-gallery.git
   cd picsum-gallery
   ```

2. **Instalar dependencias**
   ```bash
   npm install
   ```

3. **Iniciar la aplicación**
   ```bash
   npm start
   ```

## 💻 Uso

### Iniciar en Diferentes Plataformas

**iOS (Simulador)**
```bash
npm run ios
```

**Android (Emulador)**
```bash
npm run android
```

**Web**
```bash
npm run web
```

**Desarrollo**
```bash
npm start
```

### Características de la Aplicación

#### 1. **Pantalla de Inicio (Galería)**
- Visualiza imágenes en una cuadrícula de 3 columnas
- Desplázate infinitamente para cargar más imágenes
- Haz clic en el icono de corazón para marcar como favorito
- Desliza hacia abajo para refrescar la galería

#### 2. **Pantalla de Favoritos**
- Visualiza todas tus imágenes marcadas como favoritas
- Los favoritos se sincronizan automáticamente
- Toca una imagen para verla a tamaño completo
- Desmarca favoritos desde esta pantalla


## ⚙️ Configuración

### Archivo `constants/Config.ts`

Configura los parámetros principales de la aplicación:

```typescript
const Config = {
  API_URL_IMAGES: "https://picsum.photos", // URL base de la API
};
```

### Tema y Colores

Los colores de la aplicación se definen en `constants/Colors.ts`:

```typescript
export const Colors = {
  light: {
    background: "#FFFFFF",
    text: "#000000",
    primary: "#007AFF",
    // Más colores...
  },
  dark: {
    background: "#1A1A1A",
    text: "#FFFFFF",
    primary: "#0A84FF",
    // Más colores...
  },
};
```

## 🧩 Componentes Principales

### `ListItemImage.tsx`
Componente que representa una imagen individual en la galería.

**Props:**
- `item: Image` - Objeto de imagen
- `onToggleFavorite: (id: string) => void` - Callback para marcar/desmarcar favorito
- `isFavorite: boolean` - Indica si la imagen está marcada como favorita

### `EmptyImageState.tsx`
Pantalla de estado vacío cuando no hay imágenes en la galería.

### `EmptyImageStateFav.tsx`
Pantalla de estado vacío cuando no hay imágenes favoritas.

### `Header.tsx`
Componente de encabezado reutilizable para las pantallas.

## 🔧 Servicios

### `ApiService.ts` (PicsumAPI)

Servicio que gestiona todas las llamadas a la API de Picsum Photos:

```typescript
// Obtener imágenes
PicsumAPI.fetchImages(page, limit)

// Obtener URL de imagen
PicsumAPI.getImageUrl(id, width, height)

// Obtener URL de miniatura
PicsumAPI.getThumbnailUrl(id, width, height)
```

### `StoreManager.ts`

Gestor de almacenamiento local para persistencia de datos:

```typescript
// Cargar favoritos
StorageManager.loadFavorites()

// Guardar favoritos
StorageManager.saveFavorites()

// Alternar favorito
StorageManager.toggleFavorite(id)

// Obtener favoritos
StorageManager.getFavorites()

// Gestionar caché de imágenes
StorageManager.cacheImage(id, uri)
StorageManager.getCachedImage(id)
```

## 📦 Contextos

### `AppContext.tsx`

Contexto global de la aplicación que gestiona:
- Lista de imágenes
- Conjunto de favoritos
- Funciones para agregar/eliminar favoritos

### `ThemeContext.tsx`

Contexto de tema que proporciona:
- Tema actual (claro/oscuro)
- Paleta de colores
- Función para cambiar tema

## 📝 Scripts Disponibles

| Script | Descripción |
|--------|-------------|
| `npm start` | Inicia el servidor de desarrollo Expo |
| `npm run ios` | Abre la app en el simulador de iOS |
| `npm run android` | Abre la app en el emulador de Android |
| `npm run web` | Abre la app en un navegador web |
| `npm run lint` | Ejecuta ESLint para verificar código |
| `npm run reset-project` | Resetea el proyecto a su estado inicial |

## 🎨 Personalización

### Cambiar la API
Modifica `constants/Config.ts` para usar una API diferente.

### Personalizar Colores
Edita `constants/Colors.ts` para cambiar la paleta de colores.

### Agregar Nuevas Pantallas
1. Crea un nuevo archivo en `app/(tabs)/`
2. Añade la ruta en `app/(tabs)/_layout.tsx`
3. Importa el componente y configura el navegador


## 🔒 Seguridad

- Las imágenes se cachean localmente para mejorar el rendimiento
- Los datos sensibles se persisten de forma encriptada en AsyncStorage

## 🐛 Solución de Problemas

### La app no inicia
```bash
# Limpia la caché y reinstala dependencias
rm -rf node_modules
npm install
npm start
```

### Las imágenes no cargan
- Verifica la conexión a internet
- Comprueba la URL de la API en `Config.ts`
- Revisa la consola para mensajes de error

### Problema con AsyncStorage
```bash
npm install @react-native-async-storage/async-storage
```

## 🤝 Contribuciones

Las contribuciones son bienvenidas. Por favor:

1. Fork el repositorio
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request


## 👨‍💻 Autor

Desarrollado con ❤️ como una aplicación de galería moderna. Por @chr1spolo

---

