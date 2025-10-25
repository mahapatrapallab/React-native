import { Autocomplete, AutocompleteInterface } from "@/component/autocomplete";
import PdfFile from "@/component/pdf-file";
import { Courses } from "@/mock-data/coursesData";
import { useBottomTabBarHeight } from "@react-navigation/bottom-tabs";
import { useHeaderHeight } from "@react-navigation/elements";
import { DocumentPickerAsset, getDocumentAsync, } from "expo-document-picker";
import { useEffect, useRef, useState } from "react";
import { Alert, Keyboard, StyleSheet, Text, TextInput, TouchableHighlight, useWindowDimensions, View } from "react-native";
import { Gesture, GestureDetector } from "react-native-gesture-handler";

export default function UploadMaterial() {
    const dismissalTaps=Gesture.Tap().runOnJS(true);
    const notesRef=useRef<TextInput>(null), autocompleteRef=useRef<AutocompleteInterface>(null);

    const [deactivateTopics, setdeactivateTopics]=useState(true), 
    [topics, setTopics]=useState<{id:number,name:string}[]>([]), 
    [allowUploads, setAllowUploads]=useState(false),
    [docs,setDocs]=useState<DocumentPickerAsset[]>([]),
    [notes,setNotes]=useState('');

    const [keyboardVisible, setKeyboardVisible]=useState(false);
        
        useEffect(()=>{
            const show=Keyboard.addListener('keyboardDidShow',()=>setKeyboardVisible(true));
            const hide=Keyboard.addListener('keyboardDidHide',()=>setKeyboardVisible(false));
    
            return ()=>{
                show.remove();
                hide.remove();
            }
        })

    const {height} = useWindowDimensions();
    const headerHeight=useHeaderHeight(), tabBarHeight=useBottomTabBarHeight();
    const keyboardActiveHeight=height - headerHeight - tabBarHeight - 103;// -230;

    dismissalTaps.onStart(()=>{notesRef.current?.blur()});

    const generateTopics=(courseId:number|undefined)=>{
        if (courseId===undefined){
            setTopics([]);
            setdeactivateTopics(true);
            setDocs([]);
            setNotes('');
        }
        else{
            setTopics(Courses.find((course)=>Number(courseId)===Number(course.id))?.topics!);
            setdeactivateTopics(false);
        }
    }

    const topicSelected=(topicId:number|undefined)=>{
        if(topicId===undefined){
            setAllowUploads(false);
            setDocs([]);
            setNotes('');
        }
        else
            setAllowUploads(true);
    }

    const pickFile=async ()=>{
        let result= await getDocumentAsync({
            type:'application/pdf',
            multiple:true,
        });


        if(!result.canceled){
            setDocs((prev)=>{
                prev.push(...result.assets);
                return Array.of(...prev);
            });
        }
    }

    const removeFile=(index:number)=>{
        setDocs((prev)=>{
            prev.splice(index,1);
            return Array.of(...prev);
        })
    }

    const submit=()=>{
        Alert.alert(
            'Confirm',
            'Confirm to submit or Cancel to go back.',
            [
                {
                    text:'Confirm',
                    onPress:()=>{autocompleteRef.current?.clearAndReset()}
                },
                {
                    text:'Cancel',
                    onPress:()=>{},
                    style:'cancel'
                }
            ],
            {cancelable:true});
    }

    return (//combination of scrollview and keyboardshouldpersisttaps, or, react-native-keyboard-aware-scroll-view also works
            // <KeyboardAwareScrollView style={{flex:1}} contentContainerStyle={{flex:1}} keyboardShouldPersistTaps={true}>
            <GestureDetector 
            gesture={dismissalTaps}//could also be done with touchablewithoutfeedback->onpress->Keyboard.dismiss
            >
            {/* <KeyboardAvoidingView
            behavior='height'
            style={{height:(keyboardVisible)?keyboardActiveHeight:'100%'}}
            contentContainerStyle={{flex:1}}
            > */}
            
                <View 
                style={[
                    styles.wrapperContainer,
                    {
                        height:keyboardActiveHeight,//(keyboardVisible)?keyboardActiveHeight:'100%',
                        bottom:(allowUploads && keyboardVisible)?220:0
                    }
                ]}
                >

                    <View style={styles.sectionWrapper}>
                        <Text style={styles.label}>Course :</Text>
                        <Autocomplete
                        placeholder="Select Course"
                        returnable={generateTopics}
                        ref={autocompleteRef}
                        items={Courses}
                        handleTap={dismissalTaps}
                        />
                    </View>
                    <View style={styles.sectionWrapper}>
                        <Text style={styles.label}>Topic :</Text>
                        <Autocomplete
                        placeholder="Select Topic"
                        returnable={topicSelected}
                        items={topics}
                        handleTap={dismissalTaps}
                        deactivateInput={deactivateTopics}
                        />
                    </View>

                    <View
                    style={[
                        styles.sectionWrapper,
                        styles.uploadSection, 
                        { backgroundColor: allowUploads ? 'white' : 'silver' }
                    ]}
                    >
                        <TouchableHighlight
                        disabled={!allowUploads}
                        style={[styles.button, { backgroundColor: allowUploads ? 'white' : 'silver' }]}
                        underlayColor='silver'
                        onPress={() => pickFile()}
                        >
                            <Text style={[styles.label, { marginBottom: 0 }]}>Upload files</Text>
                        </TouchableHighlight>
                        <View style={{ flexDirection: 'row', flexWrap: 'wrap', marginTop: -5, marginBottom: 15 }}>
                            {
                                docs.length > 0 &&
                                docs.map((doc, index) =>
                                    <PdfFile key={index} doc={doc} index={index} removeFile={removeFile}>
                                    </PdfFile>
                                )
                            }
                        </View>

                        <Text style={styles.label}>Notes :</Text>
                        <TextInput
                        spellCheck={true}
                        ref={notesRef}
                        editable={allowUploads}
                        placeholder="Enter Text...."
                        placeholderTextColor='grey'
                        value={notes}
                        onChangeText={setNotes}
                        multiline={true}
                        style={styles.input}
                        />
                    </View>
                    <View style={[styles.sectionWrapper, { marginBottom: 10 }]}>
                        <TouchableHighlight
                        disabled={!notes && !docs.length}
                        style={[styles.button,
                        {
                            marginBottom: 0, alignSelf: 'flex-end',
                            backgroundColor: !notes && !docs.length ? 'silver' : 'lightgoldenrodyellow'
                        }
                        ]}
                        underlayColor='silver'
                        onPress={() => { submit() }}
                        >
                            <Text style={[styles.label, { marginBottom: 0, fontSize: 20, lineHeight: 22 }]}>Submit</Text>
                        </TouchableHighlight>
                    </View>
                </View>
            
            {/* </KeyboardAvoidingView> */}
            </GestureDetector>
            // </KeyboardAwareScrollView>
            
    )
}

const styles=StyleSheet.create({
    wrapperContainer: {
        // flex: 1,
        justifyContent: 'flex-start',
        alignItems: 'center',//backgroundColor:'lightgreen'
    },
    sectionWrapper:{
        width:'80%',
        marginBottom:30,
        borderRadius:8,
        alignItems:'flex-start',
    },
    uploadSection:{
        flex:1,
        marginTop:10,marginBottom:10,
        padding:5
    },
    label:{
        fontFamily:'U-regular',fontSize:18,color:'darkgoldenrod',
        lineHeight:20,
        marginBottom:10,
    },
    button:{
        padding:5,marginBottom:15,
        borderWidth:1,borderRadius:8,borderColor:'gold'
    },
    input:{
        flex:1,
        textAlignVertical:'top',
        width:'100%',
        padding:5,
        borderWidth:1,borderRadius:5,borderColor:'darkgoldenrod',
        lineHeight:22,fontSize:20,fontFamily:'CP-regular',
        color:'black'
    }
})