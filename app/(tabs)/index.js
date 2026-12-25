import { useCallback,useState } from 'react';
import { View,Text,StyleSheet,Pressable,ScrollView } from 'react-native';
import { useFocusEffect } from 'expo-router';
import { useSQLiteContext } from 'expo-sqlite';
import { listTasks,setTaskCompleted } from '../../src/db/database';
import { theme } from '../../src/theme';
export default function TodayScreen(){
 const db=useSQLiteContext(); const [tasks,setTasks]=useState([]);
 const refresh=useCallback(async()=>setTasks(await listTasks(db)),[db]);
 useFocusEffect(useCallback(()=>{refresh();},[refresh]));
 async function toggle(task){await setTaskCompleted(db,task.id,!task.completed_at);refresh();}
 return <ScrollView style={s.page} contentContainerStyle={s.content}>
  <Text style={s.eyebrow}>RHYTHM · فضای شخصی تو</Text>
  <Text style={s.title}>امروز، یک قدم در هر بار.</Text>
  <Text style={s.subtitle}>قرار نیست همه‌چیز را یک‌جا انجام بدهی.</Text>
  <View style={s.summary}><View><Text style={s.summaryLabel}>کارهای باقی‌مانده</Text><Text style={s.number}>{tasks.length}</Text></View><Text style={s.dot}>●</Text></View>
  <Text style={s.section}>اولویت‌های تو</Text><Text style={s.hint}>برای شروع یکی را انتخاب کن</Text>
  {tasks.length===0?<View style={s.empty}><Text style={s.emptyTitle}>فعلاً کاری در فهرست نیست</Text><Text style={s.emptyText}>اگر چیزی ذهنت را مشغول کرده، آن را در بخش «کارها» ثبت کن.</Text></View>:tasks.slice(0,5).map(t=><Pressable key={t.id} onPress={()=>toggle(t)} style={s.task}><View style={s.circle}/><Text style={s.taskText}>{t.title}</Text></Pressable>)}
  <Text style={s.footer}>پیشرفت با قدم‌های کوچک ساخته می‌شود.</Text>
 </ScrollView>;
}
const s=StyleSheet.create({page:{flex:1,backgroundColor:theme.background},content:{padding:22,paddingTop:34,paddingBottom:36},eyebrow:{color:theme.primary,fontSize:11,fontWeight:'800',letterSpacing:1.4,marginBottom:14},title:{color:theme.text,fontSize:27,fontWeight:'800',textAlign:'right',lineHeight:38},subtitle:{color:theme.muted,fontSize:14,textAlign:'right',marginTop:7},summary:{backgroundColor:theme.primary,borderRadius:22,padding:22,marginTop:28,flexDirection:'row-reverse',justifyContent:'space-between',alignItems:'center'},summaryLabel:{color:'#E8E5FF',fontSize:13,textAlign:'right'},number:{color:'#FFFFFF',fontSize:42,fontWeight:'800',marginTop:5,textAlign:'right'},dot:{color:'#FFFFFF',fontSize:34},section:{color:theme.text,fontSize:18,fontWeight:'800',textAlign:'right',marginTop:30},hint:{color:theme.muted,fontSize:12,textAlign:'right',marginTop:4,marginBottom:13},empty:{backgroundColor:theme.surface,borderRadius:theme.radius,padding:22,borderWidth:1,borderColor:theme.border},emptyTitle:{color:theme.text,fontSize:15,fontWeight:'700',textAlign:'right'},emptyText:{color:theme.muted,fontSize:13,lineHeight:22,textAlign:'right',marginTop:8},task:{backgroundColor:theme.surface,borderRadius:15,padding:16,marginBottom:9,flexDirection:'row-reverse',alignItems:'center',borderWidth:1,borderColor:theme.border},circle:{width:20,height:20,borderRadius:10,borderWidth:1.5,borderColor:theme.primary,marginLeft:12},taskText:{color:theme.text,fontSize:14,flex:1,textAlign:'right'},footer:{color:theme.muted,fontSize:12,textAlign:'center',marginTop:30}});
