import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { forwardRef, Ref, useEffect, useImperativeHandle, useRef, useState } from "react";
import { Keyboard, StyleSheet, Text, TextInput, TouchableHighlight, TouchableWithoutFeedback, View } from "react-native";
import { TapGesture } from 'react-native-gesture-handler';

export interface AutocompleteInterface { clearAndReset:()=>void}

type AutocompleteProps={
    items:{id:number,name:string}[],
    placeholder:string
    handleTap?:TapGesture,
    deactivateInput?:boolean,
    returnable:(id:number|undefined)=>void
}

export const Autocomplete=forwardRef(
    ({items,placeholder,handleTap,deactivateInput,returnable}:AutocompleteProps,ref?:Ref<AutocompleteInterface>,)=>{
    const [text, setText]=useState(''), 
    [showMenu, setShowMenu]=useState(false), 
    [editable,setEditable]=useState(false),
    inputRef=useRef<TextInput>(null);

    handleTap?.onEnd(()=>Keyboard.dismiss());

    useImperativeHandle(ref,()=>({
        clearAndReset:clearAndReset
    }));

    useEffect(()=>{
        setEditable(!deactivateInput);
        if(items.length===0){
            returnable(undefined);
            setText('');
        }
    },[deactivateInput]);
    
    const curatedNames=(items:{id:number,name:string}[])=>{
        let newItems:{id:number,name:string}[]=[];
        items.forEach((item)=>item.name.toLowerCase().includes(text.toLowerCase()) && newItems.push(item));
        return newItems;
    }

    const clearAndReset=()=>{
        setText(''); setEditable(true);
        returnable(undefined);
        setTimeout(() => inputRef.current?.focus(), 300)
    }

    return(
        <View style={styles.container}>
            <TextInput
            ref={inputRef}
            placeholder={placeholder}
            placeholderTextColor='grey'
            style={[styles.input,{backgroundColor:editable?'white':'silver'}]}
            editable={editable}
            value={text} 
            onChangeText={(txt)=>{
                
                let item=items.find((item)=>item.name.toLowerCase()===txt.toLowerCase());
                if(item){
                    setText(item.name); setEditable(false); setShowMenu(false); 
                    returnable(item.id);
                }
                else
                    setText(txt);
            }} 
            onFocus={()=>setShowMenu(true)} 
            onBlur={(event)=>{setShowMenu(false)}}
            />
            <MaterialCommunityIcons 
            style={{position:'absolute',top:8,right:5}} 
            name="menu-down" 
            size={24} 
            color="darkgoldenrod" 
            />

            {
            items.some((item)=>item.name===text) && 
                <TouchableWithoutFeedback
                onPress={clearAndReset}
                >
                    <MaterialCommunityIcons
                    style={{ position: 'absolute', top: 8, right: 28 }}
                    name="close-circle-outline"
                    size={24}
                    color="indianred"
                    />
                </TouchableWithoutFeedback>
            }

            {
            showMenu && 
                <View style={[styles.menuContainer]}>
                    {/* <ScrollView keyboardShouldPersistTaps='handled'> */}
                    {
                        (curatedNames(items).length>0)?   
                        curatedNames(items).map((item) =>
                            <TouchableHighlight
                            key={item.id}
                            underlayColor='silver'
                            style={styles.menuItem}
                            onPress={() => { 
                                setText(item.name); setEditable(false); //setShowMenu(false); 
                                returnable && returnable(item.id);
                            }}
                            >
                                <Text 
                                style={styles.itemText}//backgroundColor:'lightblue',
                                >
                                    {item.name}
                                </Text>
                            </TouchableHighlight>
                        ):
                        <View style={styles.menuItem}>
                            <Text style={styles.itemText}>
                                No match found.
                            </Text>
                        </View>
                        
                    }
                    {/* </ScrollView> */}
                </View>
            }
        </View>
    )
})

const styles=StyleSheet.create({
    container:{
        height:40,width:'100%',
        // marginBottom:30,
        alignItems:'center',
        borderWidth:1,borderColor:'goldenrod',borderRadius:8
    },
    input:{
        height:38,width:'100%',
        marginBottom:4,
        paddingBottom:5,paddingTop:5,paddingRight:30,paddingLeft:10,
        borderRadius:8,
        fontSize:20,fontFamily:'CP-regular'
    },
    menuContainer:{
        alignContent:'stretch',
        minWidth:'85%',zIndex:10,
        padding:5,
        backgroundColor:'white',
        borderWidth:1,borderRadius:5,borderColor:'gold',
        elevation:10
    },
    menuItem:{
        flexDirection:'row',alignContent:'center',alignItems:'center',
        height:32,
        padding:5,
        borderRadius:5,
        // backgroundColor:'lightpink',
    },
    itemText:{ 
        color: 'darkgoldenrod',
        lineHeight:22,
        fontSize: 20,fontFamily:'CP-regular'
    }
})