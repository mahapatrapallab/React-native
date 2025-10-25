import { View } from "react-native";

export default function ScreenWrapper({...props}){//, backgroundColor: 'slateblue'
    return (
        <View style={{height:'100%', paddingBlock: 20}}>
            {props.children}
        </View>
    )
}