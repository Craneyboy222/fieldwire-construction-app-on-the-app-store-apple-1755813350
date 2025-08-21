import React from 'react';
import { View } from 'react-native';
import MapView, { Marker, PROVIDER_GOOGLE } from 'react-native-maps';
import { useTailwind } from 'tailwind-rn';

interface MapProps {
  latitude: number;
  longitude: number;
  title: string;
}

const Map: React.FC<MapProps> = ({ latitude, longitude, title }) => {
  const tailwind = useTailwind();

  return (
    <View style={tailwind('flex-1')}>    
      <MapView
        provider={PROVIDER_GOOGLE}
        style={tailwind('w-full h-64')}
        initialRegion={{
          latitude,
          longitude,
          latitudeDelta: 0.0922,
          longitudeDelta: 0.0421,
        }}
      >
        <Marker
          coordinate={{ latitude, longitude }}
          title={title}
        />
      </MapView>
    </View>
  );
};

export default Map;
