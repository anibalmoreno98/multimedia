import Player from "@/components/player";
import { useAudioPlayer } from 'expo-audio';
import { useState } from "react";
import { View } from "react-native";

const audioSource = require('../assets/audio/audio.mp3');

export default function Audio() {

    const [duration, setDuration] = useState(0)
    const [position, setPosition] = useState(0)

    const player = useAudioPlayer(audioSource);

    const actions = {
        play: () => player.play(),
        pause: () => player.pause(), 
        stop: () => {
            player.pause();
            return player.seekTo(0);
        }
    }
    

    player.addListener("playbackStatusUpdate", () => {
        setPosition( player.currentTime)
        setDuration( player.duration)
    })

    return (
        <View>
            <Player title="Página de audio" actions={actions} position={position} duration={duration} />
        </View>
    );
}