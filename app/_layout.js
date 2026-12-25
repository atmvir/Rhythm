import 'react-native-gesture-handler';
import { Stack } from 'expo-router';
import { SQLiteProvider } from 'expo-sqlite';
import { StatusBar } from 'expo-status-bar';
import { initializeDatabase } from '../src/db/database';
export default function RootLayout(){return <SQLiteProvider databaseName="rhythm.db" onInit={initializeDatabase}><StatusBar style="auto"/><Stack screenOptions={{headerShown:false}}/></SQLiteProvider>;}
