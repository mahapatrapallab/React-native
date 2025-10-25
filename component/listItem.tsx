import { Href, useRouter } from "expo-router";
import { Image, ImageProps, StyleSheet, Text, TextProps, TouchableOpacity, TouchableOpacityProps, View } from "react-native";

type Item ={
    name:string,
    id:number
}
type ListItemProps = TouchableOpacityProps & {
    item:Item;
    hrefObject:Href;
    imageProps?:ImageProps;
    textProps?:TextProps
}

export default function Item({ hrefObject, item, imageProps, textProps, ...props }:ListItemProps) {
    const router = useRouter();

    return (
        <TouchableOpacity
        style={styles.touchable}
        key={item.id}
        onPress={() => router.navigate(hrefObject)}
        >
            <Image src="https://picsum.photos/50" style={[styles.image,imageProps?.style]} {...imageProps}></Image>
            <View style={{flex:1,alignContent:'stretch'}}>
                <View style={styles.titleContainer}>
                    <Text style={[styles.text,textProps?.style]} {...textProps}>{item.name}</Text>
                </View>
                <View style={styles.childrenContainer}>
                    {props.children}
                </View>
            </View>
        </TouchableOpacity>
    )
}

const styles = StyleSheet.create({
    touchable:{
        height:'auto',
        flexDirection:'row',
        marginBlock:10, padding:10,
        backgroundColor:'white',
        borderRadius:8, borderWidth:1, borderColor:'gold',
        elevation:10
    },
    titleContainer:{
        flex:2,
        flexDirection:"row",alignContent:'stretch',
        // backgroundColor:'lightgreen'
    },
    childrenContainer:{
        flex:1,
        flexDirection:"row",justifyContent:'flex-end', alignItems:'flex-end',
        // backgroundColor:'lightblue'
    },
    image:{
        width:80, height:80,
        marginRight:10
    },
    text:{
        maxWidth:'95%',
        lineHeight:24,
        // backgroundColor:'lightpink',
        // height:25,
        fontFamily:'CP-regular', fontSize:26,
        color:'goldenrod'
    }
})