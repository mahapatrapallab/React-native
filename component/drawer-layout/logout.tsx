import { DrawerContentComponentProps, DrawerContentScrollView, DrawerItem, DrawerItemList } from "@react-navigation/drawer";
import { StyleSheet, Text } from "react-native";

export default function Logout(props:DrawerContentComponentProps){
    return (
        <DrawerContentScrollView {...props}>
            <DrawerItemList {...props} />
            <DrawerItem style={styles.drawerItem} labelStyle={styles.drawerLabel} label="Logout" onPress={()=>console.log('logout pressed')}></DrawerItem>
        </DrawerContentScrollView>
    )
}

const styles=StyleSheet.create({
    drawerItem:{
        borderRadius:5,
    },
    drawerLabel:{
        color:'goldenrod',
        fontFamily:'Urbanist-Medium',
        fontSize: 24,
        lineHeight:28
    }
})