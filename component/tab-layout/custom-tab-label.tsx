import UrbanistText from "@/component/urbanist-text";
import { StyleSheet, View } from "react-native";

export default function CustomTabLabel({...props}){
    return(
        <View>
            <UrbanistText style={[{color:props.color},styles.labelStyle]}>
                {props.children}
            </UrbanistText>
        </View>
    );
}

const styles=StyleSheet.create({
    labelStyle:{
        textAlign:'center',
        fontSize:12,
        fontFamily:'U-regular',
        lineHeight:16,
    }
});