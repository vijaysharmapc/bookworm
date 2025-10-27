//EXPO_PUBLIC_APPWRITE_PROJECT_ID=68e95380003d61ce416c
//EXPO_PUBLIC_APPWRITE_PROJECT_NAME="bookworm"
//EXPO_PUBLIC_APPWRITE_ENDPOINT=https://nyc.cloud.appwrite.io/v1
import { Client, Account, Avatars,Databases } from "react-native-appwrite"

export const client = new Client()

client
  .setProject('68e95380003d61ce416c')
  .setPlatform('dev.sharma.bookworm')
  .setEndpoint('https://nyc.cloud.appwrite.io/v1')

export const account = new Account(client)
export const avatars = new Avatars(client)
export const databases = new Databases(client)