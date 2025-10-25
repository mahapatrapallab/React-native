import { RouteContext, useScreenParams } from "@/contexts/screenParams-context";
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { NativeStackHeaderProps } from "@react-navigation/native-stack";
import { useEffect } from "react";
import { StyleSheet, TouchableWithoutFeedback, View } from "react-native";
import UrbanistText from "../urbanist-text";

type RouteParams = {
        screenName:string;
        id:number;
    } | undefined;
export default function StepperHeader({...props}:NativeStackHeaderProps){

    const {routes,addRoutes,removeRoutes}=useScreenParams();

    addRoutes(props.route.name,props.route.params as RouteParams);
    useEffect(()=>{
        // console.log("stepper route ->",props.route.name);
        // console.log("stepper params ->",props.route.params);
        props.navigation.addListener('beforeRemove',()=>{removeRoutes(props.route.name)});
    },[props.route.name]);

    return (
        <View style={styles.container}>
            {
                routes.map((route,index)=>{
                    return (
                        <TouchableWithoutFeedback 
                            key={index} 
                            onPress={()=>{props.navigation.popTo(route.routeName,route.params)}}
                        >
                            <View style={styles.wrapper}>
                                {
                                    (index!==0)?
                                        <FontAwesome name="chevron-right" size={12} color="silver" />
                                    :
                                        null
                                }
                                <UrbanistText style={[
                                    styles.text,
                                    {color:setColor(
                                        route.routeName,
                                        props.route.name
                                    )}
                                    ]}>
                                    {
                                        (index!==0)?
                                            ' '+ optimizeScreenName(route) +' '
                                        :
                                            optimizeScreenName(route)+' '
                                    }
                                </UrbanistText>
                            </View>
                        </TouchableWithoutFeedback>
                    )
                })
            }
        </View>
    )
}

const styles=StyleSheet.create({
    container:{
        flexDirection:'row',
        justifyContent:'flex-start',
        flexWrap:'wrap',
        paddingHorizontal:5,
        // backgroundColor:'lightgoldenrodyellow'
    },
    wrapper:{
        flexDirection:'row', 
        alignItems:'baseline'
    },
    text:{
        fontSize:18,
        fontFamily:'U-regular'
    }
});

function setColor(routeName:string,name:string){
    return (routeName===name)?'darkgoldenrod':'goldenrod';
}

function optimizeScreenName(route:RouteContext){
    
    if(route.params)
        return route.params.screenName;
    else
        return route.routeName[0].toUpperCase()+route.routeName.substring(1)
}
