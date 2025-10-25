import CustomTabButton from "@/component/tab-layout/custom-tab-button";
import CustomTabLabel from "@/component/tab-layout/custom-tab-label";
import ScreenWrapper from "@/component/tab-layout/screen-wrapper";
import FontAwesome5 from '@expo/vector-icons/FontAwesome5';
import Ionicons from '@expo/vector-icons/Ionicons';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { Tabs } from "expo-router";
import { StyleSheet } from "react-native";

export default function SCLayout(){
    return (
        <Tabs
        screenLayout={({children})=><ScreenWrapper children={children} />}
        screenOptions={{
            tabBarStyle:styles.tabBar,
            headerShown:false,
            tabBarActiveBackgroundColor:'silver',
            tabBarInactiveTintColor:'silver',
            tabBarActiveTintColor:'darkgoldenrod',
        }}
        >
            <Tabs.Screen
                name="course-lectures" 
                options={{
                    title:'Course Lectures',
                    tabBarLabel:(props)=><CustomTabLabel {...props} />,
                    tabBarIcon:({color})=><FontAwesome5 name="chalkboard-teacher" size={24} color={color} />,
                    tabBarButton:(props)=><CustomTabButton {...props} />
                }} 
            />
            <Tabs.Screen 
                name="question-bank" 
                options={{
                    title:'Practice Questions',
                    tabBarLabel:(props)=><CustomTabLabel {...props} />,
                    tabBarIcon:({color})=><MaterialCommunityIcons name="file-document-edit-outline" size={24} color={color} />,
                    tabBarButton:(props)=><CustomTabButton {...props} />
                }} 
            />
            <Tabs.Screen
                name="study-material" 
                options={{
                    title:'Study\nMaterial',
                    tabBarLabel:(props)=><CustomTabLabel {...props} />,
                    tabBarIcon:({color})=><Ionicons name="file-tray-full" size={24} color={color} />,
                    tabBarButton:(props)=><CustomTabButton {...props} />
                }}
            />
            <Tabs.Screen 
                name="syllabus" 
                options={{
                    title:'Syllabus\n ',
                    tabBarLabel:(props)=><CustomTabLabel {...props} />,
                    tabBarIcon:({color})=><MaterialIcons name="format-list-numbered" size={24} color={color} />,
                    tabBarButton:(props)=><CustomTabButton {...props} />
                }} 
            />
        </Tabs>
    )
}

const styles=StyleSheet.create({
    tabBar:{
        alignSelf:'center',
        width:'98%',height:73,
        marginTop:-10,
        marginBottom:20,
        paddingBottom:0,
        borderRadius:20, borderWidth:1, borderColor:'goldenrod'
    }
});