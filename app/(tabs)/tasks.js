import { useCallback,useState } from 'react';
import { View,Text,TextInput,Pressable,FlatList,StyleSheet,Alert } from 'react-native';
import { useFocusEffect } from 'expo-router';
import { useSQLiteContext } from 'expo-sqlite';
import { createTask,deleteTask,listTasks,setTaskCompleted } from '../../src/db/database';
import { theme } from '../../src/theme';
export default function TasksScreen(){
 const db=useSQLiteContext();const [title,setTitle]=useState('');const [tasks,setTasks]=useState([]);const [showCompleted,setShowCompleted]=useState(false);
 const refresh=useCallback(async()=>setTasks(await listTasks(db,showCompleted)),[db,showCompleted]);
 useFocusEffect(useCallback(()=>{refresh();},[refresh]));
 async function add(){try{await createTask(db,title);setTitle('');await refresh();}catch(e){Alert.alert('ثبت کار',e.message||'ثبت کار انجام نشد.');}}
 async function toggle(task){await setTaskCompleted(db,task.id,!task.completed_at);refresh();}
 function remove(task){Alert.alert('حذف کار','این کار حذف شود؟',[{text:'لغو',style:'cancel'},{text:'حذف',style:'destructive',onPress:async()=>{await deleteTask(db,task.id);refresh();}}]);}
 return <View style={s.page}><Text style={s.title}>کارها</Text><Text style={s.subtitle}>ذهن‌ات را سبک کن؛ کارها را اینجا نگه دار.</Text>
 <View style={s.capture}><TextInput value={title} onChangeText={setTitle} placeholder="یک کار کوچک بنویس..." placeholderTextColor="#9B98A4" style={s.input} textAlign="right" returnKeyType="done" onSubmitEditing={add}/><Pressable onPress={add} style={s.add}><Text style={s.addText}>+</Text></Pressable></View>
 <Pressable onPress={()=>setShowCompleted(v=>!v)} style={s.filter}><Text style={s.filterText}>{showCompleted?'نمایش کارهای باز':'نمایش کارهای تکمیل‌شده'}</Text></Pressable>
 <FlatList data={tasks} keyExtractor={x=>String(x.id)} contentContainerStyle={s.list} ListEmptyComponent={<Text style={s.empty}>هنوز کاری در این فهرست نیست.</Text>} renderItem={({item})=><View style={s.task}><Pressable onPress={()=>toggle(item)} style={[s.check,item.completed_at&&s.checked]}>{item.completed_at?<Text style={s.checkMark}>✓</Text>:null}</Pressable><Text style={[s.taskText,item.completed_at&&s.done]}>{item.title}</Text><Pressable onPress={()=>remove(item)} hitSlop={10}><Text style={s.delete}>×</Text></Pressable></View>}/>
 </View>;
}
const s=StyleSheet.create({page:{flex:1,backgroundColor:theme.background,padding:22,paddingTop:36},title:{color:theme.text,fontSize:28,fontWeight:'800',textAlign:'right'},subtitle:{color:theme.muted,fontSize:13,textAlign:'right',marginTop:7},capture:{flexDirection:'row',marginTop:24,backgroundColor:theme.surface,borderRadius:16,borderWidth:1,borderColor:theme.border,padding:7,alignItems:'center'},input:{flex:1,paddingHorizontal:12,paddingVertical:11,color:theme.text,fontSize:14},add:{width:42,height:42,borderRadius:13,backgroundColor:theme.primary,alignItems:'center',justifyContent:'center'},addText:{color:'#FFFFFF',fontSize:26,lineHeight:29},filter:{alignSelf:'flex-end',paddingVertical:14},filterText:{color:theme.primary,fontSize:12,fontWeight:'700'},list:{paddingBottom:24,flexGrow:1},empty:{color:theme.muted,textAlign:'center',marginTop:42,fontSize:13},task:{flexDirection:'row-reverse',alignItems:'center',backgroundColor:theme.surface,borderRadius:15,padding:15,marginBottom:9,borderWidth:1,borderColor:theme.border},check:{width:22,height:22,borderRadius:7,borderWidth:1.5,borderColor:theme.primary,marginLeft:12,alignItems:'center',justifyContent:'center'},checked:{backgroundColor:theme.primary,borderColor:theme.primary},checkMark:{color:'#FFFFFF',fontWeight:'800'},taskText:{flex:1,color:theme.text,fontSize:14,textAlign:'right'},done:{color:theme.muted,textDecorationLine:'line-through'},delete:{color:theme.danger,fontSize:23,paddingHorizontal:5}});
