import Item from "@/component/listItem";
import { Courses as courses } from "@/mock-data/coursesData";
import { useRouter } from "expo-router";
import { ScrollView, Text } from "react-native";

export default function Courses() {
    const router = useRouter();

    return (
        <ScrollView
            showsVerticalScrollIndicator={false}
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{
                justifyContent: 'flex-start',
                alignItems: 'stretch'
            }}
        >
            {
                courses.map((course,index)=>
                <Item 
                    key={course.id}
                    hrefObject={{
                        pathname:"/student-corner/course-lectures/course/[id]",
                        params:{id:course.id,screenName:course.name}
                    }}
                    item={course}//,backgroundColor:'lightgrey'
                >
                    <Text style={{color:'gold',fontFamily:'U-regular',fontSize:14,lineHeight:16}}>
                        <Text style={{fontFamily:'U-bold'}}>Tags: </Text>{course.types.join(', ')}
                    </Text>
                </Item>)
            }
        </ScrollView>
    )
}

