import Player from "@/components/player";
import styles from "@/styles/theme";
import { useVideoPlayer, VideoView } from 'expo-video';
import { useState } from "react";
import { View } from "react-native";

const videoSource = require('../assets/video/video.mp4');

export default function Audio() {

    const [duration, setDuration] = useState(0)
    const [position, setPosition] = useState(0)
  

    const player = useVideoPlayer(videoSource);
    player.timeUpdateEventInterval = 1

    const actions = {
        play: () => player.play(),
        pause: () => player.pause(), 
        stop: () => {
            player.pause();
            return player.seekBy(0);
        }
    }
    

    player.addListener("timeUpdate", () => {
        setPosition( player.currentTime)
        setDuration( player.duration)
    })

    return (
        <View>
          <Player title="Página de video" actions={actions} position={position} duration={duration} 
              video={<VideoView style={styles.video} player={player}/>} />
        </View>
    );
}