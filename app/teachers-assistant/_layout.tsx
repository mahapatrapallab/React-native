import CustomTabButton from "@/component/tab-layout/custom-tab-button";
import CustomTabLabel from "@/component/tab-layout/custom-tab-label";
import ScreenWrapper from "@/component/tab-layout/screen-wrapper";
import FontAwesome from '@expo/vector-icons/FontAwesome';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { Tabs } from "expo-router";
import { useEffect, useState } from "react";
import { Keyboard, StyleSheet } from "react-native";

export default function TabLayout(){
    const [keyboardVisible, setKeyboardVisible]=useState(false);
    
    useEffect(()=>{
        const show=Keyboard.addListener('keyboardDidShow',()=>setKeyboardVisible(true));
        const hide=Keyboard.addListener('keyboardDidHide',()=>setKeyboardVisible(false));

        return ()=>{
            show.remove();
            hide.remove();
        }
    })
    return (
        <Tabs
            screenLayout={({children})=><ScreenWrapper children={children} />}
            screenOptions={{
                tabBarStyle: [styles.tabBar,{margin:(keyboardVisible)?0:20}],
                headerShown: false,
                tabBarActiveBackgroundColor: 'silver',
                tabBarInactiveTintColor: 'silver',
                tabBarActiveTintColor: 'darkgoldenrod',
                tabBarHideOnKeyboard:true
            }}
        >
            <Tabs.Screen
                name="monitor-performance"
                options={{
                    title: 'Students\' Performance',
                    tabBarLabel: (props) => <CustomTabLabel {...props} />,
                    tabBarIcon: ({ color }) => <FontAwesome name="line-chart" size={24} color={color} />,
                    tabBarButton: (props) => <CustomTabButton {...props} />
                }}
            />
            <Tabs.Screen
                name="go-live"
                options={{
                    
                    title: 'Go Live',
                    tabBarLabel: (props) => <CustomTabLabel {...props} />,
                    tabBarIcon: ({ color }) => <MaterialIcons name="live-tv" size={24} color={color} />,
                    tabBarButton: (props) => <CustomTabButton {...props} />
                }}
            />
            <Tabs.Screen
                name="manage-records"
                options={{
                    title: 'Students\' Records',
                    tabBarLabel: (props) => <CustomTabLabel {...props} />,
                    tabBarIcon: ({ color }) => <MaterialCommunityIcons name="book-edit" size={24} color={color} />,
                    tabBarButton: (props) => <CustomTabButton {...props} />
                }}
            />
            <Tabs.Screen
                name="upload-material"
                options={{
                    title: 'Upload Material',
                    tabBarLabel: (props) => <CustomTabLabel {...props} />,
                    tabBarIcon: ({ color }) => <MaterialCommunityIcons name="folder-upload" size={24} color={color} />,
                    tabBarButton: (props) => <CustomTabButton {...props} />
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
        paddingBottom:0,
        borderRadius:20, borderWidth:1, borderColor:'goldenrod'
    }
});