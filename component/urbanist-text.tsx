import { UFonts } from "@/assets/fonts/Urbanist/urbanist";
import { useFonts } from "expo-font";
import { Text } from "react-native";

// type UrbanistTextProps = {
//     fontFamily: keyof typeof Fonts,
// } & TextProps

export default function UrbanistText({...props}){//:UrbanistTextProps
    const [loaded,error]=useFonts(UFonts);

    if(!loaded)
        return null;

    return (
        <Text style={props.style}>{props.children}</Text>//,{fontFamily:props.fontFamily}]
    )
}
