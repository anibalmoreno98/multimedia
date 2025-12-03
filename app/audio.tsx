import Player from "@/components/player";
import { useAudioPlayer } from 'expo-audio';
import { useState } from "react";
import { View } from "react-native";

const audioSource = require('../assets/audio/audio.mp3');

export default function Audio() {

    const player = useAudioPlayer(audioSource);
    player.volume = 1;

    const [duration, setDuration] = useState(0)
    const [position, setPosition] = useState(0)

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
            <Player actions={actions} position={position} duration={duration} />
        </View>
    );
}