# FileTrackingRMU Frontend Application

## Overview

FileTrackingRMU Frontend is a sophisticated cross-platform file tracking and management system built for government Records Management Units (RMU) or similar institutional file handling operations. The application provides comprehensive digital tracking capabilities for physical file management, supporting multiple service types including Amnesty (AMN), Nationality (NAT), and Residence (RES) permit applications.

## Technical Architecture

### Core Technologies

* **Framework**: Vue 3 with Composition API and `<script setup>` syntax
* **Language**: TypeScript for type-safe development
* **Build Tool**: Vite for fast development and optimized builds
* **Mobile Framework**: Capacitor 8.x for cross-platform mobile deployment
* **Styling**: Tailwind CSS 4.x with custom component library
* **State Management**: Pinia for reactive state management
* **Form Validation**: VeeValidate with Zod schemas
* **UI Components**: Custom component library built on reka-ui foundation

### Platform Support

* **Web Application**: Progressive Web App (PWA) capabilities
* **Android**: Native Android app via Capacitor
* **iOS**: Native iOS app via Capacitor
* **Development**: Cross-platform development with platform-specific optimizations

## Application Structure

### Core Views and Functionality

#### 1. Home View (`HomeView.vue`)

* **Primary Interface**: Central hub for file operations
* **File Search**: Advanced search functionality with multiple criteria:
  * File number search
  * Service type filtering (AMN/NAT/RES)
  * Full-text search capabilities
  * Debounced search inputs for performance
* **Service Type Support**:
  * **AMN (Amnesty)**: Amnesty application services
  * **NAT (Nationality)**: Nationality application services  
  * **RES (Residence)**: Residence permit services
* **Quick Actions**: Direct access to scanning and file management

#### 2. QR Code Scanner (`Home-QRScan.vue`)

* **Advanced Barcode Scanning**: Integrated Capacitor Barcode Scanner plugin
* **Multi-format Support**: QR codes, barcodes, and other scanning formats
* **Camera Integration**: Direct device camera access with permissions handling
* **Scan Results Processing**: Immediate parsing and routing based on scan results
* **Error Handling**: Comprehensive error management for scanning failures

#### 3. File Details View (`FileView.vue`)

* **Comprehensive File Information**: Complete file metadata display
* **Dynamic Service Mapping**: Contextual service type information
* **Availability Status**: Real-time file availability tracking
* **File Actions**: Request file, track status, and manage file operations
* **Responsive Design**: Optimized for both mobile and desktop viewing

#### 4. Package Tracking (`TrackPackage.vue`)

* **Status Tracking**: Multi-step status progression visualization
* **Stepper Component**: Visual progress indicator with status descriptions
* **Timeline View**: Chronological tracking history
* **Status Mapping**: Comprehensive status code interpretations
* **Interactive Elements**: Expandable notes and detailed status information

#### 5. My Files (`MyFiles.vue`)

* **Personal File Management**: User's file portfolio dashboard
* **Advanced Filtering**: Multi-criteria file filtering system:
  * Status-based filtering (Pending, Approved, Completed, Issues)
  * Search functionality across file attributes
  * Dynamic filter application
* **File List Management**: Organized file display with metadata
* **Quick Navigation**: Direct access to file details and tracking

#### 6. Confirmation Forms (`ConfirmationForm.vue`)

* **File Delivery Confirmation**: Structured delivery verification process
* **Return File Processing**: File return workflow management
* **Form Validation**: Comprehensive input validation with error handling
* **Status Updates**: Real-time status change confirmation

### Backend Integration

#### API Architecture (`src/lib/be/index.ts`)

The application features a robust API client with comprehensive backend integration:

**Core API Features:**

* **Authentication**: Token-based authentication system with dummy login support
* **File Operations**:
  * `SearchFiles()`: Advanced file search with multiple criteria
  * `GetFileDetails()`: Complete file metadata retrieval
  * `CreateRequest()`: New file request creation
  * `ReturnFile()`: File return processing
* **Tracking Operations**:
  * `GetRequestHistory()`: User's complete file request history
  * `GetRequestTrackingHistory()`: Detailed tracking timeline
  * `UpdateCurrentTrackingStatus()`: Real-time status updates
* **Delivery Management**:
  * `DeliverFile()`: File delivery confirmation
  * `GetAllRecipients()`: Recipient management system

**Type Safety:**

* Comprehensive TypeScript interfaces for all API operations
* Request/Response type definitions for all endpoints
* Generic response handling with proper error management

### Mobile Integration

#### Capacitor Configuration (`capacitor.config.ts`)

* **App ID**: `com.moi.internal.filetrackingrmu`
* **Bundle Configuration**: Optimized for government/internal deployment
* **Plugin Integration**:
  * **Camera Access**: Full camera permissions for QR scanning
  * **Barcode Scanner**: Specialized barcode scanning capabilities
  * **Splash Screen**: Professional app launch experience
  * **HTTP Client**: Secure API communication
  * **Status Bar**: Platform-native status bar management

#### Platform-Specific Features

* **Android Build**: Gradle-based build system with ProGuard optimization
* **iOS Build**: Xcode project with Swift integration
* **Progressive Web App**: Web-based deployment option
* **Native Performance**: Platform-optimized rendering and interactions

### UI/UX Design System

#### Component Architecture

The application implements a sophisticated design system built on modern UI principles:

**Core Components:**

* **Typography System**: Hierarchical heading and subtitle components
* **Form Controls**: Advanced input, select, textarea, and validation components
* **Navigation**: Tab-based navigation with route synchronization
* **Data Display**: Item lists, badges, status indicators, and progress steppers
* **Feedback**: Toast notifications, loading spinners, and error states
* **Modals**: Dialog system for confirmations and detailed interactions

**Styling Framework:**

* **Tailwind CSS 4.x**: Utility-first CSS framework
* **Class Variance Authority**: Dynamic component styling
* **Responsive Design**: Mobile-first responsive layouts
* **Dark/Light Mode**: System-aware theme management
* **Custom Components**: Branded government-appropriate styling

### Development Infrastructure

#### Build and Development

* **Package Manager**: NPM with optimized dependency management
* **Development Server**: Vite dev server with hot module replacement
* **Code Quality**:
  * **ESLint**: Comprehensive code linting with custom rules
  * **Prettier**: Consistent code formatting
  * **TypeScript**: Strict type checking and IDE integration
  * **Vue TSC**: Vue-specific TypeScript compilation

#### Mobile Development Workflow

* **Capacitor Sync**: Automated platform synchronization
* **Live Reload**: Real-time development on devices
* **Platform Building**:
  * `build-capacitor-android`: Android-specific build pipeline
  * `build-capacitor-ios`: iOS-specific build pipeline
* **Development Tools**: Integrated device debugging and testing

## Key Features

### 1. Advanced File Tracking

* **Multi-Status Tracking**: Comprehensive status progression system
* **Real-time Updates**: Live status synchronization across platforms
* **History Management**: Complete audit trail for all file operations
* **Status Visualization**: Interactive progress indicators and timelines

### 2. QR Code Integration

* **Native Scanning**: Device camera integration for barcode scanning
* **Multi-format Support**: QR codes, traditional barcodes, and custom formats
* **Instant Processing**: Immediate scan result processing and routing
* **Error Recovery**: Robust error handling for scanning failures

### 3. Cross-Platform Compatibility

* **Universal Deployment**: Single codebase for web, iOS, and Android
* **Native Performance**: Platform-optimized rendering and interactions
* **Responsive Design**: Adaptive layouts for all screen sizes
* **Progressive Enhancement**: Graceful degradation for different capabilities

### 4. Government-Grade Security

* **Token Authentication**: Secure API communication with token management
* **Permission Management**: Granular camera and system permissions
* **Data Validation**: Comprehensive input validation and sanitization
* **Audit Logging**: Complete operation tracking for compliance

### 5. User Experience Excellence

* **Intuitive Navigation**: Tab-based navigation with clear routing
* **Search Optimization**: Advanced search with debouncing and filtering
* **Loading States**: Comprehensive loading indicators and skeleton screens
* **Error Handling**: Graceful error recovery with user-friendly messages

## Service Type Management

### Amnesty (AMN) Services

* Complete amnesty application processing workflow
* Specialized status tracking for amnesty cases
* Custom validation rules for amnesty documentation

### Nationality (NAT) Services

* Nationality application management system
* Citizenship documentation tracking
* Specialized forms for nationality processes

### Residence (RES) Services

* Residence permit application processing
* Immigration status tracking
* Permit renewal and extension workflows

## Technical Configuration

### Environment Setup

* **Node.js Environment**: Modern JavaScript runtime
* **TypeScript Configuration**: Strict type checking with Vue support
* **Vite Configuration**: Optimized bundling and development server
* **Capacitor Integration**: Native platform bridge configuration

### API Integration

* **Base URL Configuration**: Environment-aware API endpoints
* **Authentication Flow**: Secure login and token management
* **Request/Response Handling**: Type-safe API communication
* **Error Management**: Comprehensive error handling and user feedback

### Performance Optimizations

* **Lazy Loading**: Route-based component lazy loading
* **Bundle Splitting**: Optimized code splitting for faster loading
* **Image Optimization**: Responsive image loading and caching
* **API Caching**: Strategic API response caching for performance

## Deployment Architecture

### Web Deployment

* **Static Site Generation**: Optimized static assets for CDN deployment
* **Progressive Web App**: Offline capabilities and app-like experience
* **Service Worker**: Background sync and caching strategies

### Mobile App Deployment

* **Android APK/AAB**: Google Play Store or enterprise distribution
* **iOS IPA**: App Store or enterprise deployment
* **Code Signing**: Proper certificates for production deployment
* **Update Mechanisms**: Over-the-air updates and version management

## Development Workflow

### Code Organization

* **Component-Based Architecture**: Modular, reusable component design
* **Type-Safe Development**: Comprehensive TypeScript integration
* **Modern Vue Patterns**: Composition API and script setup syntax
* **Clean Code Principles**: Consistent naming and organization standards

### Quality Assurance

* **Automated Linting**: ESLint and Prettier integration
* **Type Checking**: Strict TypeScript validation
* **Component Testing**: Unit and integration test frameworks
* **Cross-Platform Testing**: Device and browser compatibility testing
