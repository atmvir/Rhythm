import { View,Text,StyleSheet,ScrollView } from 'react-native';
import { theme } from '../../src/theme';
export default function SettingsScreen(){return <ScrollView style={s.page} contentContainerStyle={s.content}><Text style={s.title}>تنظیمات</Text><Text style={s.subtitle}>تنظیمات پایه Rhythm</Text>
 <View style={s.card}><Text style={s.cardTitle}>زبان برنامه</Text><Text style={s.cardText}>فارسی · راست‌چین</Text></View>
 <View style={s.card}><Text style={s.cardTitle}>ذخیره‌سازی</Text><Text style={s.cardText}>کارها و وضعیت زمان‌سنج به‌صورت محلی در پایگاه داده SQLite دستگاه ذخیره می‌شوند.</Text></View>
 <View style={s.card}><Text style={s.cardTitle}>نسخه</Text><Text style={s.cardText}>0.1.0 · نسخه اولیه توسعه</Text></View>
 <Text style={s.disclaimer}>تقویم، مطالعه، عادت‌ها، ورود فایل، اعلان‌های زمان‌بندی‌شده، آمار و پشتیبان‌گیری هنوز پیاده‌سازی نشده‌اند.</Text></ScrollView>;}
const s=StyleSheet.create({page:{flex:1,backgroundColor:theme.background},content:{padding:22,paddingTop:36,paddingBottom:40},title:{color:theme.text,fontSize:28,fontWeight:'800',textAlign:'right'},subtitle:{color:theme.muted,fontSize:13,textAlign:'right',marginTop:7,marginBottom:24},card:{backgroundColor:theme.surface,borderWidth:1,borderColor:theme.border,borderRadius:16,padding:18,marginBottom:11},cardTitle:{color:theme.text,fontWeight:'800',fontSize:14,textAlign:'right'},cardText:{color:theme.muted,fontSize:13,textAlign:'right',lineHeight:22,marginTop:7},disclaimer:{color:theme.muted,fontSize:12,lineHeight:21,textAlign:'right',marginTop:12}});
