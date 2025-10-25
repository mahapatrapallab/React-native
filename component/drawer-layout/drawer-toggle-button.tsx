import { DrawerNavigationProp } from "@react-navigation/drawer";
import { ParamListBase } from "@react-navigation/native";
import { StyleSheet, TouchableHighlight } from "react-native";
import { HeaderBackButtonProps } from "@react-navigation/elements";
import Feather from '@expo/vector-icons/Feather';

type DrawerToggleButtonProps = HeaderBackButtonProps & {
    navigation:DrawerNavigationProp<ParamListBase, string, undefined>
}

export default function DrawerToggleButton({navigation,tintColor}:DrawerToggleButtonProps){
    return (
        <TouchableHighlight underlayColor='silver' style={styles.button} onPress={()=>navigation.openDrawer()}>
            <Feather name="menu" size={24} color={tintColor} />
        </TouchableHighlight>
    )
}

const styles=StyleSheet.create({
    button:{
        justifyContent:'center', alignItems:'center',
        height:63,width:55,
        paddingRight:2,
        borderRadius:10
    }
})