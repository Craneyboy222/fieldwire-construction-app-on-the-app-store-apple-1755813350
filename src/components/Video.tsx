import React from 'react';
import { View, Text } from 'react-native';
import VideoPlayer from 'react-native-video';
import { useState } from 'react';
import { useTailwind } from 'tailwind-rn';

interface VideoProps {
  source: string;
  poster?: string;
  controls?: boolean;
}

const Video: React.FC<VideoProps> = ({ source, poster, controls = true }) => {
  const [loading, setLoading] = useState(true);
  const tailwind = useTailwind();

  return (
    <View style={tailwind('flex justify-center items-center')}>    
      {loading && <Text>Loading video...</Text>}
      <VideoPlayer
        source={{ uri: source }}
        poster={poster}
        controls={controls}
        onLoad={() => setLoading(false)}
        style={tailwind('w-full h-64')}
      />
    </View>
  );
};

export default Video;
