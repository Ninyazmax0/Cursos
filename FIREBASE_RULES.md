# Reglas de Seguridad para Firebase - Status Code 418

## Firestore Rules

Ve a la consola de Firebase > Firestore > Reglas y pega:

```firestore
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId} {
      allow read: if true;
      allow create: if request.resource.data.id == userId;
      allow write: if request.resource.data.id == userId;
    }
    match /submissions/{docId} {
      allow read: if true;
      allow create: if request.resource.data.userId != null;
    }
    match /{document=**} {
      allow read, write: if false;
    }
  }
}
```

## Storage Rules

```firestore
service firebase.storage {
  match /b/{bucket}/o {
    match /{allPaths=**} {
      allow read: if true;
      allow write: if request.auth != null;
    }
  }
}
```

> **Nota**: El proyecto actualmente usa un sistema de autenticación casero (sin Firebase Auth). Para mayor seguridad, migrar a Firebase Auth con email/password.
