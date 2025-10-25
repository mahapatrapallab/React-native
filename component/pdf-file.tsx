import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import { DocumentPickerAsset } from "expo-document-picker";
import { StyleSheet, Text, TouchableWithoutFeedback, View } from "react-native";

type FileProps={
    doc:DocumentPickerAsset,
    index:number,
    removeFile:(index:number)=>void
}

export default function PdfFile({doc,index,removeFile}:FileProps){

    return (
        <View style={{ alignItems: 'center', marginRight: 10 }} key={index}>
            <TouchableWithoutFeedback
                onPress={() => removeFile(index)}
            >
                <MaterialCommunityIcons
                    style={styles.removeIcon}
                    name="close-circle"
                    size={22}
                    color="silver"
                />
            </TouchableWithoutFeedback>
            <MaterialCommunityIcons name="file-pdf-box" size={40} color="indianred" />
            <Text style={styles.fileName}>
                {doc.name.substring(0, 4) + '...'}
            </Text>
        </View>
    )
}

const styles=StyleSheet.create({
    removeIcon:{
        borderRadius:50,
        backgroundColor:'white',
        position:'absolute',top:-5,right:-5,
        zIndex:10
    },
    fileName:{
        fontFamily:'U-regular',fontSize:10,
        color:'darkgoldenrod'
    }
})