import React from 'react';
import { View, Image as RNImage, ActivityIndicator } from 'react-native';
import { useState } from 'react';
import { useTailwind } from 'tailwind-rn';

type ImageProps = {
  source: string;
  alt: string;
  style?: object;
};

const Image: React.FC<ImageProps> = ({ source, alt, style }) => {
  const [loading, setLoading] = useState(true);
  const tailwind = useTailwind();

  return (
    <View style={tailwind('flex justify-center items-center')}>    
      {loading && <ActivityIndicator size="large" color="#0000ff" />}
      <RNImage
        source={{ uri: source }}
        alt={alt}
        style={[style, loading ? { display: 'none' } : {}]}
        onLoadEnd={() => setLoading(false)}
        accessibilityLabel={alt}
      />
    </View>
  );
};

export default Image;
