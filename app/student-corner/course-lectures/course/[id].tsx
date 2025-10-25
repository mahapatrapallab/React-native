import Item from "@/component/listItem";
import { Courses } from "@/mock-data/coursesData";
import { useLocalSearchParams, useRouter } from "expo-router";
import { ScrollView, Text } from "react-native";

export default function Topics() {
    const router=useRouter();
    let course=Courses.find((course)=>course.id===Number(useLocalSearchParams().id));
    
    return (
        <ScrollView
            showsVerticalScrollIndicator={false}
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{
                justifyContent: 'flex-start',
                alignItems: 'stretch'
            }}
        >
            {course?.topics.map((topic,index)=>
                <Item
                    key={topic.id}
                    item={topic}
                    hrefObject={{
                        pathname:"/student-corner/course-lectures/topic/[id]",
                        params:{
                            id:topic.id,
                            screenName:topic.name
                        }
                    }}//,backgroundColor:'lightgrey'
                >
                    <Text style={{color:'gold',fontFamily:'U-regular',fontSize:18}}>{'- '+topic.presenter}</Text>
                </Item>
            )}
        </ScrollView>
    )
}