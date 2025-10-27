# Welcome to your Expo app 👋

This is an [Expo](https://expo.dev) project created with [`create-expo-app`](https://www.npmjs.com/package/create-expo-app).

## Get started

1. Install dependencies

   ```bash
   npm install
   ```

2. Start the app

   ```bash
   npx expo start
   ```

In the output, you'll find options to open the app in a

- [development build](https://docs.expo.dev/develop/development-builds/introduction/)
- [Android emulator](https://docs.expo.dev/workflow/android-studio-emulator/)
- [iOS simulator](https://docs.expo.dev/workflow/ios-simulator/)
- [Expo Go](https://expo.dev/go), a limited sandbox for trying out app development with Expo

You can start developing by editing the files inside the **app** directory. This project uses [file-based routing](https://docs.expo.dev/router/introduction).

## Get a fresh project

When you're ready, run:

```bash
npm run reset-project
```

This command will move the starter code to the **app-example** directory and create a blank **app** directory where you can start developing.

## Learn more

To learn more about developing your project with Expo, look at the following resources:

- [Expo documentation](https://docs.expo.dev/): Learn fundamentals, or go into advanced topics with our [guides](https://docs.expo.dev/guides).
- [Learn Expo tutorial](https://docs.expo.dev/tutorial/introduction/): Follow a step-by-step tutorial where you'll create a project that runs on Android, iOS, and the web.

## Join the community

Join our community of developers creating universal apps.

- [Expo on GitHub](https://github.com/expo/expo): View our open source platform and contribute.
- [Discord community](https://chat.expo.dev): Chat with Expo users and ask questions.
https://docs.expo.dev/develop/tools/
PS C:\Users\tinja\AndroidStudioProjects\react> cd .\my-app\
PS C:\Users\tinja\AndroidStudioProjects\react\my-app> npx expo start
npx expo start	Starts the development server (whether you are using a development build or Expo Go).
npx expo prebuild	Generates native Android and iOS directories using Prebuild.
npx expo run:android	Compiles native Android app locally.
npx expo run:ios	Compiles native iOS app locally.
npx expo install package-name	Used to install a new library or validate and update specific libraries in your project by adding --fix option to this command.
npx expo lint	Setup and configures ESLint. If ESLint is already configured, this command will lint your project files.
npx create-expo-app@latest


1. If you're starting a new project, you can clone our starter kit from GitHub using the terminal or VSCode.
git clone https://github.com/appwrite/starter-for-react-native
cd starter-for-react-native

2. Add your Appwrite credentials to 
.env.example then rename it to 
.env if needed.
EXPO_PUBLIC_APPWRITE_PROJECT_ID=68e95380003d61ce416c
EXPO_PUBLIC_APPWRITE_PROJECT_NAME="bookworm"
EXPO_PUBLIC_APPWRITE_ENDPOINT=https://nyc.cloud.appwrite.io/v1


const DATABASE_ID = "68f2fb54001205d593a0"
const COLLECTION_ID = "books"