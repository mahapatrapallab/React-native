import { useScreenParams } from "@/contexts/screenParams-context";
import { useLocalSearchParams } from "expo-router";
import { useVideoPlayer, VideoView } from "expo-video";
import { ScrollView, StyleSheet, Text, View } from "react-native";

//"https://storage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4"
export default function lecture() {
    const {routes}=useScreenParams();
    const {id, screenName}=useLocalSearchParams();

    const player = useVideoPlayer(
        "https://storage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4",
        (player) => {
            player.loop;
            player.play();
        }
    );
    // const {isPlaying}=useEvent(player,'playingChange',{isPlaying:player.playing});
    // similar code for error detection from player.status to be written
    
    return (
        <ScrollView 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.container}
        >
            <View style={styles.textSpace}>
                <Text>space for LECTURE OVERVIEW.</Text>
            </View>

            <VideoView 
            style={styles.videoView} 
            player={player} 
            nativeControls={true} 
            contentFit='fill' 
            allowsPictureInPicture 
            allowsFullscreen
            />

            <View style={styles.textSpace}>
                <Text>space for LECTURE SUMMARY.</Text>
            </View>
            <View style={styles.textSpace}>
                <Text>space for LINKS</Text>
            </View>
        </ScrollView>
    )
}

const styles = StyleSheet.create({
    container:{
        justifyContent: 'flex-start',
        alignItems: 'center'
    },
    videoView:{
        width:'100%',
        height:215
    },
    textSpace:{
        width:'100%',height:100,
        justifyContent:'center',alignContent:'center',alignItems:'center',
        backgroundColor:'white',
        margin:10}
})