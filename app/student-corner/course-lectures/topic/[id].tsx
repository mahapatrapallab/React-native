import Item from "@/component/listItem";
import { useScreenParams } from "@/contexts/screenParams-context";
import { Courses } from "@/mock-data/coursesData";
import { useLocalSearchParams } from "expo-router/build/hooks";
import { ScrollView, Text } from "react-native";

export default function lectures() {
    const {routes}=useScreenParams()
    const courseId=routes[1].params?.id;
    let course=Courses.find((course)=>Number(courseId)===Number(course.id));
    let topic = course?.topics.find((topic)=>topic.id===Number(useLocalSearchParams().id));
    
    return (
        <ScrollView
            style={{
                flex: 1,
                backgroundColor:'transparent'
            }}
            contentContainerStyle={{
                justifyContent: 'flex-start',
                alignItems: 'stretch'
            }}
        >
            {topic?.lectures.map((lecture,index)=>
                <Item
                    key={lecture.id}
                    item={lecture}
                    hrefObject={{
                        pathname:'/student-corner/course-lectures/lecture/[id]',
                        params:{
                            id:lecture.id,
                            screenName:lecture.name
                        }
                    }}
                >
                    <Text style={{color:'gold',fontFamily:'U-regular',fontSize:14,lineHeight:16}}>
                        <Text style={{fontFamily:'U-bold'}}>Tags: </Text>{lecture.type.join(', ')}
                    </Text>
                </Item>
            )}
        </ScrollView>
    )
}

