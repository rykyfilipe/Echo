import { Client, Account, Databases, Storage, ID } from 'react-native-appwrite';

const projectId = process.env.EXPO_PUBLIC_APPWRITE_PROJECT_ID || 'YOUR_PROJECT_ID';

const client = new Client();


client
  .setEndpoint('https://cloud.appwrite.io/v1') 
  .setProject('YOUR_PROJECT_ID'); 

const account = new Account(client);
const databases = new Databases(client);
const storage = new Storage(client);

export { client, account, databases, storage, ID };
