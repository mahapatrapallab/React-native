import StepperHeader from "@/component/stack-layout/stepper-header";
import { ScreenParamsProvider } from '@/contexts/screenParams-context';
import { Stack } from "expo-router";
import { View } from "react-native";

export default function CourseLecturesLayout(){
    
    return (
        <ScreenParamsProvider>
            <Stack
                initialRouteName='courses'
                screenLayout={({children})=><View style={{height:'100%',padding:15}}>{children}</View>}//,backgroundColor:'grey'
                screenOptions={{
                    header:({...props})=><StepperHeader {...props} />,
                    animation:"none",
                }}
            />
        </ScreenParamsProvider>
    )
}